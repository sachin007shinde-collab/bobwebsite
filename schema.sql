create table enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 100),
  phone text not null check (char_length(phone) <= 20),
  service text check (char_length(service) <= 50),
  message text check (char_length(message) <= 2000),
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table enquiries enable row level security;
grant insert on enquiries to anon;
create policy "public can send enquiry" on enquiries
  for insert to anon with check (status = 'new');
