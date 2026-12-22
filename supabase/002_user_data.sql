-- 기존 '내 골프' 기록(찜·평점·메모·라운드)을 계정별 한 묶음으로 저장
drop table if exists public.visits;
drop table if exists public.favorites;
create table if not exists public.user_data (
user_id uuid primary key references auth.users on delete cascade,
data jsonb not null default '{}'::jsonb check (pg_column_size(data) < 1000000),
updated_at timestamptz not null default now()
);
alter table public.user_data enable row level security;
create policy "own data" on public.user_data for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update, delete on public.user_data to authenticated;
