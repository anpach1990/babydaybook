create table if not exists babies (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  name text not null,
  birth_date date not null,
  sex text not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists feeding_logs (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  baby_id uuid not null references babies(id) on delete cascade,
  type text not null,
  amount_ml int,
  side text,
  duration_min int,
  notes text,
  logged_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists sleep_logs (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  baby_id uuid not null references babies(id) on delete cascade,
  start_at timestamptz not null,
  end_at timestamptz not null,
  quality text not null,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists diaper_logs (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  baby_id uuid not null references babies(id) on delete cascade,
  kind text not null,
  notes text,
  logged_at timestamptz not null,
  created_at timestamptz not null default now()
);

create table if not exists growth_entries (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  baby_id uuid not null references babies(id) on delete cascade,
  measured_at date not null,
  weight_kg numeric(5,2) not null,
  height_cm numeric(5,2) not null,
  head_cm numeric(5,2) not null,
  created_at timestamptz not null default now()
);

create table if not exists reminders (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid not null,
  baby_id uuid not null references babies(id) on delete cascade,
  title text not null,
  category text not null,
  due_at timestamptz not null,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

-- TODO(real-auth): every query must be filtered by the authenticated session user id.
-- Never trust a user id sent from the client. Use auth.uid() / the server session user id instead.
-- Deny access whenever owner_user_id does not match the signed-in user.
-- Partner or caregiver sharing must use explicit invitations, accepted access, roles, and revocable permissions.
-- Photo storage should use private buckets or signed URLs, with storage paths namespaced by owner_user_id.
