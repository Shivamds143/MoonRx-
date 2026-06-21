create extension if not exists "uuid-ossp";

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  program text default 'M.Pharm',
  created_at timestamptz default now()
);

create table public.subject_progress (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  subject_code text not null,
  subject_name text not null,
  chapter_title text not null,
  topic_title text not null,
  completed boolean default false,
  updated_at timestamptz default now()
);

create table public.notes (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  subject_code text not null,
  file_type text check (file_type in ('PDF', 'DOCX')) not null,
  file_url text,
  bookmarked boolean default false,
  created_at timestamptz default now()
);

create table public.flashcards (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  subject_code text not null,
  front text not null,
  back text not null,
  confidence text check (confidence in ('New', 'Learning', 'Mastered')) default 'New',
  due_at timestamptz default now(),
  created_at timestamptz default now()
);

create table public.research_papers (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  title text not null,
  link text not null,
  status text check (status in ('To Read', 'Reading', 'Completed')) default 'To Read',
  notes text,
  created_at timestamptz default now()
);

create table public.exams (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  subject_code text not null,
  exam_date date not null,
  focus text,
  created_at timestamptz default now()
);

create table public.journal_entries (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references auth.users(id) on delete cascade not null,
  mood text,
  studied text,
  next_task text,
  entry_date date default current_date,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.subject_progress enable row level security;
alter table public.notes enable row level security;
alter table public.flashcards enable row level security;
alter table public.research_papers enable row level security;
alter table public.exams enable row level security;
alter table public.journal_entries enable row level security;

create policy "Users can manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users can manage own subject progress" on public.subject_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own notes" on public.notes
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own flashcards" on public.flashcards
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own papers" on public.research_papers
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own exams" on public.exams
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users can manage own journal" on public.journal_entries
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

insert into storage.buckets (id, name, public)
values ('notes', 'notes', false)
on conflict (id) do nothing;
