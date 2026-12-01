-- AVYU website schema. Run once in Supabase: SQL Editor > New query > paste > Run.

create extension if not exists pgcrypto;

-- Admins: only users listed here can change content
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- Projects
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  client text,
  category text not null default 'business' check (category in ('business', 'ecommerce', 'custom')),
  summary text,
  description text,
  technologies text[] not null default '{}',
  services text[] not null default '{}',
  service_slugs text[] not null default '{}',
  cover_url text,
  gallery text[] not null default '{}',
  live_url text,
  featured boolean not null default false,
  published boolean not null default true,
  sort_order int not null default 10,
  created_at timestamptz not null default now()
);

-- Testimonials
create table if not exists public.testimonials (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text,
  company text,
  quote text not null,
  photo_url text,
  rating int not null default 5 check (rating between 1 and 5),
  published boolean not null default true,
  sort_order int not null default 10,
  created_at timestamptz not null default now()
);

-- Team
create table if not exists public.team_members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  role text not null,
  bio text,
  photo_url text,
  linkedin_url text,
  skills text[] not null default '{}',
  sort_order int not null default 10,
  created_at timestamptz not null default now()
);

-- Contact details (single row)
create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  email text,
  phone text,
  whatsapp text,
  instagram text,
  linkedin text,
  location text,
  updated_at timestamptz not null default now()
);

-- Enquiries from the contact form
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) <= 120),
  phone text not null check (char_length(phone) <= 20),
  email text check (char_length(email) <= 200),
  business text check (char_length(business) <= 200),
  service text check (char_length(service) <= 120),
  message text not null check (char_length(message) <= 4000),
  status text not null default 'new',
  created_at timestamptz not null default now()
);

-- Table access for the API roles. Row level security below still decides which rows each role can see or change.
grant usage on schema public to anon, authenticated;
grant select on public.projects, public.testimonials, public.team_members, public.site_settings to anon, authenticated;
grant insert, update, delete on public.projects, public.testimonials, public.team_members, public.site_settings to authenticated;
grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;
grant select on public.admins to authenticated;
grant execute on function public.is_admin() to anon, authenticated;

-- Row level security
alter table public.admins enable row level security;
alter table public.projects enable row level security;
alter table public.testimonials enable row level security;
alter table public.team_members enable row level security;
alter table public.site_settings enable row level security;
alter table public.enquiries enable row level security;

create policy "admins read own row" on public.admins for select using (user_id = auth.uid());

create policy "public reads published projects" on public.projects for select using (published or public.is_admin());
create policy "admins manage projects" on public.projects for all using (public.is_admin()) with check (public.is_admin());

create policy "public reads published testimonials" on public.testimonials for select using (published or public.is_admin());
create policy "admins manage testimonials" on public.testimonials for all using (public.is_admin()) with check (public.is_admin());

create policy "public reads team" on public.team_members for select using (true);
create policy "admins manage team" on public.team_members for all using (public.is_admin()) with check (public.is_admin());

create policy "public reads settings" on public.site_settings for select using (true);
create policy "admins manage settings" on public.site_settings for all using (public.is_admin()) with check (public.is_admin());

create policy "anyone can send an enquiry" on public.enquiries for insert with check (status = 'new');
create policy "admins read enquiries" on public.enquiries for select using (public.is_admin());
create policy "admins update enquiries" on public.enquiries for update using (public.is_admin());
create policy "admins delete enquiries" on public.enquiries for delete using (public.is_admin());

-- Image storage
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy "public reads media" on storage.objects for select using (bucket_id = 'media');
create policy "admins upload media" on storage.objects for insert with check (bucket_id = 'media' and public.is_admin());
create policy "admins update media" on storage.objects for update using (bucket_id = 'media' and public.is_admin());
create policy "admins delete media" on storage.objects for delete using (bucket_id = 'media' and public.is_admin());

-- Starting content (edit everything from /admin afterwards)
insert into public.site_settings (id, email, phone, whatsapp, instagram, linkedin, location)
values (1, '{{email}}', '{{phone}}', '{{whatsapp}}', '{{instagram}}', '{{linkedin}}', '{{location}}')
on conflict (id) do nothing;

insert into public.team_members (name, role, bio, skills, sort_order) values
  ('Aditya Varma', 'Co-founder · Technology', 'I turn your idea into a fast, secure website that just works.', '{Websites,Online stores,Web apps,Next.js · Angular}', 1),
  ('Rohan Reddy', 'Co-founder · Business and Growth', 'I make sure the right customers find you, and keep coming back.', '{Lead generation,Meta and Google Ads,Strategy,Client success}', 2);

insert into public.projects (slug, name, client, category, summary, description, technologies, services, service_slugs, featured, sort_order) values
  ('sandhya-matching-collections', 'Sandhya Matching Collections', 'Sandhya Matching Collections', 'ecommerce',
   'An online store for a ladies matching centre, with catalogue, cart and online payments.',
   'An ecommerce store that lets customers browse the collection, add items to the cart and pay online. The shop manages products and orders from its own admin panel.',
   '{Next.js,Supabase,Razorpay}', '{Ecommerce store,Payment gateway integration}', '{ecommerce,maintenance}', true, 1),
  ('ayyappa-car-travels', 'Ayyappa Car Travels', 'Ayyappa Car Travels', 'business',
   'A website for a car rental and cab service in Kukatpally, Hyderabad, built to bring in booking enquiries.',
   'A business website that presents the fleet and services clearly and makes it easy for customers to call or send a booking enquiry from their phone.',
   '{}', '{Business website}', '{business-websites,local-seo}', true, 2)
on conflict (slug) do nothing;

-- Finally, make yourself an admin. Create a user first in Authentication > Users, then:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@yourdomain.com';
