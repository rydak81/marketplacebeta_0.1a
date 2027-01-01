-- Link a graded forecast to the resolution row that actually produced its grade.
-- Idempotent: safe to re-run.
--
-- 018 snapshots the published probability so a later edit cannot move a past
-- Brier score, and readers found that snapshot by taking the newest resolution
-- row for the forecast. Newest-wins is wrong, because a resolution row is
-- appended BEFORE the guarded ledger update that applies it, and that update
-- can legitimately fail: a human grading the forecast while the resolver waits
-- on its AI response leaves an appended row whose grade was never applied. The
-- newest row is then the rejected attempt, and the scorecard scores the human's
-- outcome against the rejected attempt's stale probability.
--
-- The rows cannot be cleaned up after the fact either: the table is
-- append-only by trigger, so a failed attempt is permanent. The fix is
-- therefore to record which resolution won, rather than to infer it. A row no
-- forecast points at can never govern a published score.
alter table intel_forecasts
  add column if not exists resolution_id bigint references intel_forecast_resolutions(id);

comment on column intel_forecasts.resolution_id is
  'The resolution row whose grade is the one published here. Set in the same guarded update that writes the outcome, so an appended-but-unapplied attempt never governs scoring.';

create index if not exists idx_forecasts_resolution on intel_forecasts(resolution_id);
