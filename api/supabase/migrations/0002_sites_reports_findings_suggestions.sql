-- Sites: a tracked URL belongs to a user.
create table public.sites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  url text not null,
  label text,
  created_at timestamptz not null default now()
);
create index sites_user_id_idx on public.sites(user_id);

alter table public.sites enable row level security;

create policy "sites_all_own" on public.sites
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Reports: one analysis run against a site's URL.
create type public.report_status as enum ('queued','running','completed','failed');

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  site_id uuid not null references public.sites(id) on delete cascade,
  url text not null,
  status public.report_status not null default 'queued',

  performance_score smallint,
  seo_score smallint,
  accessibility_score smallint,
  best_practices_score smallint,
  security_score smallint,

  lcp_ms numeric,
  tbt_ms numeric,
  cls numeric,
  fcp_ms numeric,
  speed_index_ms numeric,

  psi_raw jsonb,
  security_raw jsonb,

  error_message text,
  requested_at timestamptz not null default now(),
  completed_at timestamptz
);
create index reports_user_id_idx on public.reports(user_id);
create index reports_site_id_requested_idx on public.reports(site_id, requested_at desc);

alter table public.reports enable row level security;

create policy "reports_all_own" on public.reports
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Report findings: one row per failing audit/check, normalized so the UI can
-- filter/sort by severity independent of the parent report's jsonb blob.
create table public.report_findings (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  category text not null check (category in ('performance','seo','accessibility','best-practices','security')),
  audit_id text not null,
  title text not null,
  description text,
  severity text not null check (severity in ('critical','high','medium','low','info')),
  details jsonb,
  created_at timestamptz not null default now()
);
create index report_findings_report_id_idx on public.report_findings(report_id);

alter table public.report_findings enable row level security;

create policy "findings_select_own" on public.report_findings
  for select using (
    exists (select 1 from public.reports r where r.id = report_findings.report_id and r.user_id = auth.uid())
  );
-- No insert/update/delete policy for authenticated/anon — only the Express
-- backend (service-role key) writes findings.

-- Report suggestions: Claude's fix suggestions, 1:1 per finding.
create table public.report_suggestions (
  id uuid primary key default gen_random_uuid(),
  report_id uuid not null references public.reports(id) on delete cascade,
  finding_id uuid references public.report_findings(id) on delete cascade,
  priority smallint not null,
  plain_english text not null,
  suggested_fix text not null,
  estimated_effort text check (estimated_effort in ('low','medium','high')),
  created_at timestamptz not null default now()
);
create index report_suggestions_report_id_idx on public.report_suggestions(report_id);

alter table public.report_suggestions enable row level security;

create policy "suggestions_select_own" on public.report_suggestions
  for select using (
    exists (select 1 from public.reports r where r.id = report_suggestions.report_id and r.user_id = auth.uid())
  );
