-- Forecast pulse: a monthly reading of where an open forecast's metric stands.
-- Idempotent: safe to re-run.
--
-- A forecast published in October and graded in April says nothing in between.
-- These two pieces make the gap legible: structured targets, so "how far along
-- is it" is a question the data can answer at all, and a monthly series, so the
-- answer has a history instead of being overwritten.
--
-- Note the difference from intel_forecast_resolutions, which is append-only and
-- immutable by trigger. A resolution is final, so revising one would rewrite the
-- record that makes auto-grading auditable. A pulse reading is this month's best
-- read of an unfinished story, and a re-run within the same month should correct
-- it rather than stack a second row for the same period -- hence the unique
-- (forecast_id, period) and no immutability trigger. Past months are still never
-- rewritten, because a run only ever touches its own period.

-- What the forecast measures, so progress is computable rather than prose.
-- Left null for forecasts that are genuinely qualitative ("de minimis is not
-- restored", "consolidated stack becomes the default"): those carry no pulse,
-- and a fabricated number for them would be worse than the silence.
alter table intel_forecasts
  add column if not exists metric_label text,
  add column if not exists target_value numeric,
  add column if not exists target_comparator text check (target_comparator in ('gte', 'lte')),
  add column if not exists target_kind text check (target_kind in ('cumulative', 'rate')),
  add column if not exists target_unit text;

comment on column intel_forecasts.target_value is
  'The threshold, always a positive number. Direction lives in target_comparator so progress arithmetic has one form.';
comment on column intel_forecasts.target_kind is
  'cumulative accrues over the window (full-year GMV), so elapsed time is evidence of pace. rate is measured over the window as a whole (YoY growth, share of sessions), where partial-period pace arithmetic would be meaningless.';

create table if not exists intel_forecast_pulse (
  id bigint generated always as identity primary key,
  forecast_id bigint not null references intel_forecasts(id),
  -- First of the month the reading belongs to.
  period date not null,
  observed_value numeric not null,
  observed_unit text,
  -- Snapshotted, like the resolution probability: if a target is ever revised,
  -- the progress a past month reported must not silently move with it.
  target_value numeric,
  progress_pct numeric,
  trajectory text not null check (trajectory in ('on_track', 'at_risk', 'off_track', 'too_early')),
  note text not null,
  evidence jsonb,
  provider text,
  model text,
  created_at timestamptz not null default now(),
  unique (forecast_id, period)
);

create index if not exists idx_forecast_pulse_forecast on intel_forecast_pulse(forecast_id, period desc);

-- Server-only, like the rest of the intel tables: RLS on, no policies, service role.
alter table intel_forecast_pulse enable row level security;

-- Targets for the Edition 1 forecasts that are numerically measurable.
-- The four left out are not oversights: F5 (fee restructure with no headline
-- increase), F10 (de minimis not restored), F11 (consolidated stack becomes
-- default) and F9 (one growth rate outpacing another) have no single threshold
-- a month's reading could be measured against.
update intel_forecasts set
  metric_label = v.metric_label,
  target_value = v.target_value,
  target_comparator = v.comparator,
  target_kind = v.kind,
  target_unit = v.unit
from (values
  (1,  'US online holiday sales growth, YoY',                        6,   'gte', 'rate',       'percent'),
  (2,  'Effective Q4 residential parcel cost inflation for DTC',     8,   'gte', 'rate',       'percent'),
  (3,  'AI-referred retail traffic, YoY multiple during Cyber Week', 2,   'gte', 'rate',       'x'),
  (4,  'TikTok Shop US full-year 2026 GMV',                          20,  'gte', 'cumulative', 'USD billions'),
  (6,  'Walmart marketplace growth, YoY',                            40,  'gte', 'rate',       'percent'),
  (7,  'Additional top-10 US marketplaces with agent-access deals',  1,   'gte', 'cumulative', 'marketplaces'),
  (8,  'Absolute move in US average effective tariff rate',          2,   'gte', 'rate',       'percentage points'),
  (12, 'Agentic commerce share of US ecommerce sessions',            2,   'gte', 'rate',       'percent')
) as v(id, metric_label, target_value, comparator, kind, unit)
where intel_forecasts.id = v.id
  and intel_forecasts.dossier_edition = '2026-10 Edition 1';
