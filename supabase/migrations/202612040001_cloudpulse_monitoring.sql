-- CloudPulse real monitoring additions. Run once in Supabase SQL editor.
-- This migration only adds monitoring support and missing optional columns.

alter table public.metrics
  add column if not exists server_id uuid,
  add column if not exists submission_id text,
  add column if not exists disk_percent numeric,
  add column if not exists network_bytes_sent bigint,
  add column if not exists network_bytes_received bigint,
  add column if not exists uptime_seconds numeric,
  add column if not exists hostname text,
  add column if not exists os_info text;

create unique index if not exists metrics_submission_unique
  on public.metrics(submission_id)
  where submission_id is not null;

alter table public.containers
  add column if not exists server_id uuid,
  add column if not exists docker_id text,
  add column if not exists cpu_percent numeric,
  add column if not exists memory_bytes bigint,
  add column if not exists updated_at timestamptz default now();

create unique index if not exists containers_user_docker_unique
  on public.containers(user_id, docker_id)
  where docker_id is not null;

alter table public.servers
  add column if not exists last_seen_at timestamptz,
  add column if not exists agent_installed boolean not null default false;

create table if not exists public.monitoring_agents (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  server_id uuid not null references public.servers(id) on delete cascade,
  token_hash text not null,
  revoked_at timestamptz,
  last_seen_at timestamptz,
  created_at timestamptz not null default now(),
  unique(server_id)
);

create table if not exists public.metric_submissions (
  submission_id text primary key,
  agent_id uuid not null references public.monitoring_agents(id) on delete cascade,
  server_id uuid not null references public.servers(id) on delete cascade,
  received_at timestamptz not null default now()
);

alter table public.monitoring_agents enable row level security;
alter table public.metric_submissions enable row level security;

create policy "Users can view own monitoring agents"
  on public.monitoring_agents for select
  using (auth.uid() = user_id);

create policy "Users can view own metric submissions"
  on public.metric_submissions for select
  using (exists (
    select 1 from public.servers s
    where s.id = metric_submissions.server_id and s.user_id = auth.uid()
 ));

drop index if exists public.metrics_user_server_created_idx;

create index if not exists metrics_user_server_recorded_idx
  on public.metrics(user_id, server_id, recorded_at desc);

create index if not exists containers_server_updated_idx
  on public.containers(server_id, updated_at desc);
