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
  add column if not exists target_unit text,
  add column if not exists target_window_start date,
  add column if not exists target_window_end date;

comment on column intel_forecasts.target_value is
  'The threshold, always a positive number. Direction lives in target_comparator so progress arithmetic has one form.';
comment on column intel_forecasts.target_window_start is
  'Start of the period the metric measures, which is NOT the date the forecast was published. F4 measures calendar 2026 but was logged in October 2026: pacing it from the publication date would call $10B of a $20B full-year target "on track" in November, when 84% of the measured year is already gone. Null falls back to made_on, which is correct only where the metric accrues from publication (F7 counts deals signed after the call).';
comment on column intel_forecasts.target_window_end is
  'End of the period the metric measures, which is NOT the resolve-by date. Resolution waits for the measuring source to publish; measurement itself stops earlier. Null falls back to resolve_by.';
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
  target_unit = v.unit,
  target_window_start = v.window_start::date,
  target_window_end = v.window_end::date
from (values
  -- The window is the period the metric measures, not the forecast's own dates.
  -- Null where those coincide: F7 counts deals signed after the call, F8 and F12
  -- run to their stated dates, F6 tracks prints across its whole horizon.
  (1,  'US online holiday sales growth, YoY',                        6,   'gte', 'rate',       'percent',           '2026-11-01', '2026-12-31'),
  (2,  'Effective Q4 residential parcel cost inflation for DTC',     8,   'gte', 'rate',       'percent',           '2026-10-01', '2026-12-31'),
  -- Cyber Week 2026 is Thanksgiving (Nov 26) through Cyber Monday (Nov 30), as
  -- Adobe defines it and as our own Q4 forecast article publishes it. A wider
  -- window would put the structured data at odds with the published copy and
  -- invite a reading taken over the wrong number of days.
  (3,  'AI-referred retail traffic, YoY multiple during Cyber Week', 2,   'gte', 'rate',       'x',                 '2026-11-26', '2026-11-30'),
  (4,  'TikTok Shop US full-year 2026 GMV',                          20,  'gte', 'cumulative', 'USD billions',      '2026-01-01', '2026-12-31'),
  (6,  'Walmart marketplace growth, YoY',                            40,  'gte', 'rate',       'percent',           null,         null),
  (7,  'Additional top-10 US marketplaces with agent-access deals',  1,   'gte', 'cumulative', 'marketplaces',      null,         null),
  (8,  'Absolute move in US average effective tariff rate',          2,   'gte', 'rate',       'percentage points', null,         null),
  (12, 'Agentic commerce share of US ecommerce sessions',            2,   'gte', 'rate',       'percent',           null,         null)
) as v(id, metric_label, target_value, comparator, kind, unit, window_start, window_end)
where intel_forecasts.id = v.id
  and intel_forecasts.dossier_edition = '2026-10 Edition 1';
