-- 552 – Update v10: Status "Urlaub" (vacation) mit Motiv (Strand, Ski, Wandern, Städtetrip). Kann gefahrlos mehrfach laufen.
alter table z552_overrides drop constraint if exists z552_overrides_status_check;
alter table z552_overrides add constraint z552_overrides_status_check
  check (status in ('office', 'mobile', 'away', 'kreditnext', 'training', 'vacation'));
alter table z552_overrides drop constraint if exists z552_overrides_status_pm_check;
alter table z552_overrides add constraint z552_overrides_status_pm_check
  check (status_pm in ('office', 'mobile', 'away', 'kreditnext', 'training', 'vacation'));
alter table z552_plans drop constraint if exists z552_plans_status_check;
alter table z552_plans add constraint z552_plans_status_check
  check (status in ('office', 'mobile', 'away', 'kreditnext', 'training', 'vacation'));

-- Urlaubsmotiv: leer = Standard, sonst beach / ski / hike / city
alter table z552_overrides add column if not exists motif text;
alter table z552_overrides drop constraint if exists z552_overrides_motif_check;
alter table z552_overrides add constraint z552_overrides_motif_check check (motif in ('beach', 'ski', 'hike', 'city'));
alter table z552_plans add column if not exists motif text;
alter table z552_plans drop constraint if exists z552_plans_motif_check;
alter table z552_plans add constraint z552_plans_motif_check check (motif in ('beach', 'ski', 'hike', 'city'));
