-- Forecast resolution: how a forecast gets graded, and the record that it was.
-- Idempotent: safe to re-run.
--
-- Grading runs automatically (app/api/intel/resolve) once a forecast passes its
-- resolve_by date. An agent that grades its own public track record can quietly
-- soften an awkward miss, so the grade is not the only artefact kept:
-- intel_forecast_resolutions appends one immutable row per resolution, carrying
-- the evidence cited and a snapshot of the probability claimed at the time.
-- Editing intel_forecasts later cannot rewrite that history.

-- Who graded it, and on what evidence. resolved_by distinguishes an automatic
-- grade from a hand correction, so the ledger can show which is which.
alter table intel_forecasts
  add column if not exists resolved_by text check (resolved_by in ('agent', 'human')),
  add column if not exists resolution_evidence jsonb;

-- Append-only resolution history. probability is snapshotted because calibration
-- is scored against the probability that was actually published: if a forecast's
-- probability is ever edited, the score of a past resolution must not move with it.
create table if not exists intel_forecast_resolutions (
  id bigint generated always as identity primary key,
  forecast_id bigint not null references intel_forecasts(id),
  resolved_on date not null,
  outcome text not null check (outcome in ('correct', 'partially_correct', 'incorrect', 'unresolvable')),
  outcome_notes text not null,
  evidence jsonb,
  probability numeric,
  resolved_by text not null check (resolved_by in ('agent', 'human')),
  run_id uuid,
  provider text,
  model text,
  created_at timestamptz not null default now()
);

create index if not exists idx_forecast_resolutions_forecast on intel_forecast_resolutions(forecast_id);
create index if not exists idx_forecast_resolutions_created on intel_forecast_resolutions(created_at desc);

-- Server-only, like the rest of the intel tables: RLS on, no policies, service role.
alter table intel_forecast_resolutions enable row level security;

-- Append-only in the database itself, not by convention. Without this a later run
-- (or a careless query) could revise the very record that makes auto-grading
-- auditable. Corrections are appended as a new row with resolved_by = 'human'.
-- SECURITY INVOKER with an empty search_path, matching 011: the body resolves
-- no unqualified identifiers, so it cannot be redirected by a caller's
-- search_path.
create or replace function intel_forecast_resolutions_append_only()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
  raise exception 'intel_forecast_resolutions is append-only: append a correcting row instead of %', tg_op;
end;
$$;

drop trigger if exists intel_forecast_resolutions_immutable on intel_forecast_resolutions;
create trigger intel_forecast_resolutions_immutable
  before update or delete on intel_forecast_resolutions
  for each row execute function intel_forecast_resolutions_append_only();
