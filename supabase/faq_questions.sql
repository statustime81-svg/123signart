-- 123SIGNART: public FAQ question submissions + admin-only inbox
-- Run this once in Supabase Dashboard > SQL Editor.

create table if not exists public.faq_questions (
  id uuid primary key default gen_random_uuid(),
  question text not null
    check (char_length(trim(question)) between 5 and 1000),
  answer text,
  status text not null default 'new'
    check (status in ('new', 'in_progress', 'answered')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  answered_at timestamptz
);

create index if not exists faq_questions_created_at_idx
  on public.faq_questions (created_at desc);

create index if not exists faq_questions_status_idx
  on public.faq_questions (status);

alter table public.faq_questions enable row level security;

-- Public visitors can submit a question, but cannot read the inbox.
drop policy if exists "Public can submit FAQ questions" on public.faq_questions;
create policy "Public can submit FAQ questions"
  on public.faq_questions
  for insert
  to anon, authenticated
  with check (
    char_length(trim(question)) between 5 and 1000
    and status = 'new'
    and answer is null
  );

-- Only users approved by the existing is_admin() function can view questions.
drop policy if exists "Admins can read FAQ questions" on public.faq_questions;
create policy "Admins can read FAQ questions"
  on public.faq_questions
  for select
  to authenticated
  using (public.is_admin());

-- Only authorised admins can manage status and response notes.
drop policy if exists "Admins can update FAQ questions" on public.faq_questions;
create policy "Admins can update FAQ questions"
  on public.faq_questions
  for update
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

grant insert on public.faq_questions to anon, authenticated;
grant select, update on public.faq_questions to authenticated;
