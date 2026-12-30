-- CineCam install answers and optional bug reports. Run this in a dedicated CineCam Supabase project.
-- Fresh databases only. For an existing database use upgrade_v3.sql instead.
-- The public website, the installer, and the mod never talk to this database.
-- Bug reports are stored only after a player submits one. Admin reads go through the share API after a Supabase Auth session is verified.

create table if not exists public.install_answers (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  version text not null,
  lang text not null,
  input text not null default '',
  cars text not null default '',
  preset text not null default '',
  kept_settings boolean not null default false,
  answered_setup boolean not null default false,
  setup jsonb,
  constraint install_answers_setup check (setup is null or (
    setup @> '{"schema":3,"sources":{},"choices":{}}'::jsonb
    and setup ? 'mode' and setup->>'mode' in ('fresh', 'upgrade', 'keep', 'quiet_fresh', 'quiet_keep')
    and answered_setup = (setup->'choices' <> '{}'::jsonb)
  ) is true),
  constraint install_answers_version_len check (char_length(version) between 1 and 32),
  constraint install_answers_lang check (lang in (
    'en', 'es', 'ru', 'uk', 'fr', 'de', 'pt', 'he', 'ar', 'fa', 'ur', 'ja', 'ko', 'zh'
  )),
  constraint install_answers_input check (input in ('', 'controller', 'mkb')),
  constraint install_answers_cars check (cars in ('', 'auto', 'hotkey')),
  constraint install_answers_preset check (
    preset in (
      '',
      'b:cinematic',
      'b:street_chase',
      'b:low_tight',
      'b:coil_v15',
      'b:rider_close',
      'b:rider_far',
      'b:scooter',
      'b:fly_drone',
      'b:fly_drone_dyn',
      'b:chopper_chase',
      'b:vanilla_close',
      'b:vanilla_normal',
      'b:vanilla_far',
      'custom'
    )
  )
);

create table if not exists public.share_tokens (
  token_hash text primary key,
  expires_at timestamptz not null,
  used_at timestamptz
);

create table if not exists public.bug_reports (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  version text not null,
  lang text not null default '',
  input text not null default '',
  preset text not null default '',
  session_seconds integer not null default 0,
  error_count integer not null default 0,
  payload jsonb not null,
  constraint bug_reports_version_len check (char_length(version) between 1 and 32),
  constraint bug_reports_lang check (lang in (
    '', 'en', 'es', 'ru', 'uk', 'fr', 'de', 'pt', 'he', 'ar', 'fa', 'ur', 'ja', 'ko', 'zh'
  )),
  constraint bug_reports_payload_size check (pg_column_size(payload) <= 65536)
);

alter table public.install_answers enable row level security;
alter table public.share_tokens enable row level security;
alter table public.bug_reports enable row level security;

drop policy if exists "anon can insert install answers" on public.install_answers;
drop policy if exists "signed in admin can read install answers" on public.install_answers;
drop policy if exists "anon can insert bug reports" on public.bug_reports;
drop policy if exists "signed in admin can read bug reports" on public.bug_reports;

revoke all on public.install_answers from anon, authenticated, public;
revoke all on public.share_tokens from anon, authenticated, public;
revoke all on public.bug_reports from anon, authenticated, public;

grant all on public.install_answers to service_role;
grant all on public.share_tokens to service_role;
grant all on public.bug_reports to service_role;

drop table if exists public.share_sessions;
