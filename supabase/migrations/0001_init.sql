-- Profiles: role(student/viewer) + Cards
-- 실행 위치: Supabase SQL Editor 또는 Supabase CLI migration

create extension if not exists "pgcrypto";

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text,
  role text not null check (role in ('student', 'viewer')),
  created_at timestamptz not null default now()
);

create table if not exists public.cards (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  service_url text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists cards_owner_id_idx on public.cards(owner_id);

-- updated_at 자동 갱신
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists set_cards_updated_at on public.cards;
create trigger set_cards_updated_at
before update on public.cards
for each row execute function public.set_updated_at();

-- 가입 시 profiles 자동 생성 (이메일 도메인으로 student/viewer 분류)
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  -- 학교 도메인(충남대학교): 'cnu.ac.kr'
  --       동적으로 관리하려면 별도 settings 테이블/함수로 분리하는 방식을 추천합니다.
  school_domain text := 'cnu.ac.kr';
  user_domain text := lower(split_part(new.email, '@', 2));
  computed_role text := 'viewer';
begin
  if school_domain is not null and user_domain = lower(school_domain) then
    computed_role := 'student';
  end if;

  insert into public.profiles(user_id, email, role)
  values (new.id, new.email, computed_role)
  on conflict (user_id) do update set email = excluded.email;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- RLS
alter table public.profiles enable row level security;
alter table public.cards enable row level security;

-- profiles: 본인만 조회 가능
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
on public.profiles
for select
to authenticated
using (user_id = auth.uid());

-- cards: 로그인한 사용자는 전체 조회 가능(외부도 로그인 후 열람)
drop policy if exists "cards_select_all_authenticated" on public.cards;
create policy "cards_select_all_authenticated"
on public.cards
for select
to authenticated
using (true);

-- cards: student만 생성 가능
drop policy if exists "cards_insert_student_only" on public.cards;
create policy "cards_insert_student_only"
on public.cards
for insert
to authenticated
with check (
  owner_id = auth.uid()
  and exists (
    select 1 from public.profiles p
    where p.user_id = auth.uid() and p.role = 'student'
  )
);

-- cards: 본인 카드만 + student만 수정/삭제 가능
drop policy if exists "cards_update_own_student_only" on public.cards;
create policy "cards_update_own_student_only"
on public.cards
for update
to authenticated
using (
  owner_id = auth.uid()
  and exists (
    select 1 from public.profiles p
    where p.user_id = auth.uid() and p.role = 'student'
  )
)
with check (
  owner_id = auth.uid()
  and exists (
    select 1 from public.profiles p
    where p.user_id = auth.uid() and p.role = 'student'
  )
);

drop policy if exists "cards_delete_own_student_only" on public.cards;
create policy "cards_delete_own_student_only"
on public.cards
for delete
to authenticated
using (
  owner_id = auth.uid()
  and exists (
    select 1 from public.profiles p
    where p.user_id = auth.uid() and p.role = 'student'
  )
);
