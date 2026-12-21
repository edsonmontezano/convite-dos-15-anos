create type public.app_role as enum ('admin', 'moderator', 'user');

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "Users can read own roles" on public.user_roles
  for select to authenticated using (user_id = (select auth.uid()));

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.user_roles where user_id = _user_id and role = _role
  )
$$;
revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;

create table public.rsvps (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  attending boolean not null,
  companions_count integer not null default 0,
  companion_names text not null default '',
  message text not null default '',
  created_at timestamptz not null default now()
);
create index rsvps_created_at_idx on public.rsvps (created_at desc, id);
grant select, delete on public.rsvps to authenticated;
grant all on public.rsvps to service_role;
alter table public.rsvps enable row level security;
create policy "Admins can read rsvps" on public.rsvps
  for select to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));
create policy "Admins can delete rsvps" on public.rsvps
  for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin')));

insert into public.user_roles (user_id, role)
values ('7c7b0456-1ab9-4f6e-b1ba-5b7b2f6c6eb0', 'admin')
on conflict (user_id, role) do nothing;