-- 티업메이트 마이페이지: 프로필, 다녀온 골프장, 찜
create table if not exists public.profiles (
id uuid primary key references auth.users on delete cascade,
nickname text check (char_length(nickname) <= 20),
handicap numeric(4,1) check (handicap between -10 and 54),
home_region text,
updated_at timestamptz not null default now()
);
create table if not exists public.visits (
user_id uuid not null references auth.users on delete cascade,
course_id text not null,
visited_on date,
created_at timestamptz not null default now(),
primary key (user_id, course_id)
);
create table if not exists public.favorites (
user_id uuid not null references auth.users on delete cascade,
course_id text not null,
created_at timestamptz not null default now(),
primary key (user_id, course_id)
);
alter table public.profiles enable row level security;
alter table public.visits enable row level security;
alter table public.favorites enable row level security;
create policy "own profile" on public.profiles for all to authenticated using (auth.uid() = id) with check (auth.uid() = id);
create policy "own visits" on public.visits for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own favorites" on public.favorites for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.profiles, public.visits, public.favorites to authenticated;
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
insert into public.profiles (id) values (new.id) on conflict do nothing;
return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();
