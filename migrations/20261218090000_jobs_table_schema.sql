-- OfferTrail: the jobs table.
-- Each signed-in user can read and write only their own jobs (row level security).

create table public.jobs (
  id           bigint generated always as identity primary key,
  owner_id     text not null default auth.uid(),
  company      text not null check (char_length(company) between 1 and 200),
  role         text not null check (char_length(role) between 1 and 200),
  link         text,
  status       text not null default 'applied'
               check (status in ('applied', 'interview', 'offer', 'rejected')),
  date_applied date not null default current_date,
  notes        text,
  created_at   timestamptz not null default now()
);

create index jobs_owner_idx on public.jobs (owner_id);

alter table public.jobs enable row level security;

create policy "jobs_select_own" on public.jobs for select
  to authenticated using ((select auth.uid()) = owner_id);
create policy "jobs_insert_own" on public.jobs for insert
  to authenticated with check ((select auth.uid()) = owner_id);
create policy "jobs_update_own" on public.jobs for update
  to authenticated using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);
create policy "jobs_delete_own" on public.jobs for delete
  to authenticated using ((select auth.uid()) = owner_id);

grant select, insert, update, delete on public.jobs to authenticated;
