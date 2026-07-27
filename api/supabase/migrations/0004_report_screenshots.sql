-- Final-page screenshots from Lighthouse's `final-screenshot` audit, one per
-- strategy, so the report page can show the rendered page next to its score
-- the way PageSpeed Insights does. Stored as data URIs (small, base64 JPEG).
alter table public.reports
  add column screenshot_data_url text,
  add column screenshot_data_url_desktop text;
