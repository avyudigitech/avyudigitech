-- Run this once in Supabase > SQL Editor.
-- Adds service tags to projects, so the Work page can filter by the 16 services
-- and the admin dashboard can tick services for each project.
-- Safe to run more than once.

alter table public.projects add column if not exists service_slugs text[] not null default '{}';

-- Give existing projects a starting service from their old category (edit them later in /admin)
update public.projects set service_slugs = '{ecommerce}'          where service_slugs = '{}' and category = 'ecommerce';
update public.projects set service_slugs = '{business-websites}'  where service_slugs = '{}' and category = 'business';
update public.projects set service_slugs = '{web-applications}'   where service_slugs = '{}' and category = 'custom';
