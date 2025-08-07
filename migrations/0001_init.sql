create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  name text,
  locale text,
  timezone text
);

create table if not exists trail_content (
  id uuid primary key default gen_random_uuid(),
  sf_content_id text unique not null,
  type text not null,
  title text not null,
  est_minutes int,
  topic_tags text[]
);

create table if not exists trailmix_items (
  id uuid primary key default gen_random_uuid(),
  sf_trailmix_id text not null,
  item_order int,
  content_id uuid references trail_content(id)
);

create table if not exists completions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  content_id uuid references trail_content(id),
  completed_at timestamptz not null,
  source text default 'trailhead'
);

create table if not exists knowledge_checks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  topic text,
  related_content_id uuid references trail_content(id),
  difficulty text,
  active boolean default true
);

create table if not exists kc_questions (
  id uuid primary key default gen_random_uuid(),
  knowledge_check_id uuid references knowledge_checks(id),
  stem text not null,
  options text[] not null,
  correct_index int not null,
  explanation text,
  tags text[]
);

create table if not exists attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  question_id uuid references kc_questions(id),
  selected_index int,
  is_correct boolean,
  attempted_at timestamptz default now()
);

create table if not exists practice_tests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  mode text,
  score int,
  started_at timestamptz default now(),
  completed_at timestamptz
);

create table if not exists career_tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  category text,
  status text,
  due_date date,
  resource_url text,
  notes text
);

create table if not exists cadence (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  interval text,
  next_nudge_at timestamptz,
  active boolean default true
);

create table if not exists email_events (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id),
  template_key text,
  sent_at timestamptz,
  provider_message_id text,
  opens int default 0,
  clicks int default 0
);
