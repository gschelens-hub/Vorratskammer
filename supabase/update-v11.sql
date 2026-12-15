-- 552 – Update v11: "Nerven"-Button (einmal pro Person alle 24 Stunden). Kann gefahrlos mehrfach laufen.
create table if not exists z552_nerve (
  member_id   text primary key references z552_members(id) on delete cascade,
  room_id     text not null references z552_rooms(code) on delete cascade,
  last_at     timestamptz not null default now()
);
alter table z552_nerve enable row level security;
drop policy if exists "anon_all" on z552_nerve;
create policy "anon_all" on z552_nerve for all to anon, authenticated using (true) with check (true);
