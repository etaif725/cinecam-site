-- Run before updating the receiver on an existing CineCam database.
-- Old installs retain NULL setup. Reports already keep the entire payload as JSONB.
-- Replace only the named checks. No rows, grants, policies or tokens change.
begin;
alter table public.install_answers
  add column if not exists setup jsonb,
  drop constraint if exists install_answers_setup,
  drop constraint if exists install_answers_lang,
  drop constraint if exists install_answers_preset,
  add constraint install_answers_setup check (setup is null or (
    setup @> '{"schema":3,"sources":{},"choices":{}}'::jsonb
    and setup ? 'mode' and setup->>'mode' in ('fresh', 'upgrade', 'keep', 'quiet_fresh', 'quiet_keep')
    and answered_setup = (setup->'choices' <> '{}'::jsonb)
  ) is true) not valid,
  add constraint install_answers_lang check (lang in (
    'en', 'es', 'ru', 'uk', 'fr', 'de', 'pt', 'he', 'ar', 'fa', 'ur', 'ja', 'ko', 'zh'
  )) not valid,
  add constraint install_answers_preset check (preset in (
    '', 'b:cinematic', 'b:street_chase', 'b:low_tight', 'b:coil_v15', 'b:rider_close',
    'b:rider_far', 'b:scooter', 'b:fly_drone', 'b:fly_drone_dyn', 'b:chopper_chase',
    'b:vanilla_close', 'b:vanilla_normal', 'b:vanilla_far', 'custom'
  )) not valid;

alter table public.bug_reports
  drop constraint if exists bug_reports_lang,
  add constraint bug_reports_lang check (lang in (
    '', 'en', 'es', 'ru', 'uk', 'fr', 'de', 'pt', 'he', 'ar', 'fa', 'ur', 'ja', 'ko', 'zh'
  )) not valid;
commit;

-- Scan existing data after releasing the exclusive DDL locks.
alter table public.install_answers
  validate constraint install_answers_setup,
  validate constraint install_answers_lang,
  validate constraint install_answers_preset;
alter table public.bug_reports validate constraint bug_reports_lang;
