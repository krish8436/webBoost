-- Reports so far only ran PageSpeed Insights with strategy=mobile. Add a
-- parallel set of desktop columns so a single report can show both, the way
-- PageSpeed Insights itself does. Existing columns keep their meaning (mobile).
alter table public.reports
  add column performance_score_desktop smallint,
  add column seo_score_desktop smallint,
  add column accessibility_score_desktop smallint,
  add column best_practices_score_desktop smallint,
  add column lcp_ms_desktop numeric,
  add column tbt_ms_desktop numeric,
  add column cls_desktop numeric,
  add column fcp_ms_desktop numeric,
  add column speed_index_ms_desktop numeric,
  add column psi_raw_desktop jsonb;

-- Findings sourced from PageSpeed audits are now tagged with which strategy
-- surfaced them; security findings (device-independent) leave this null.
alter table public.report_findings
  add column strategy text check (strategy in ('mobile', 'desktop'));
