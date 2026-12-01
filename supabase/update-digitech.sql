-- Run this once in Supabase > SQL Editor if you already ran schema.sql before the AVYU Digitech redesign.
-- It adds star ratings to reviews and skill chips to team members, and fills in the two founder cards.
-- Safe to run more than once.

alter table public.testimonials add column if not exists rating int not null default 5;
alter table public.team_members add column if not exists skills text[] not null default '{}';

-- Replace the old {{Founder name}} placeholders with the new founder cards (edit them later in /admin > Team)
update public.team_members
set name = 'Aditya Varma', role = 'Co-founder · Technology',
    bio = 'I turn your idea into a fast, secure website that just works.',
    skills = '{Websites,Online stores,Web apps,Next.js · Angular}'
where name = '{{Founder name}}';

update public.team_members
set name = 'Rohan Reddy', role = 'Co-founder · Business and Growth',
    bio = 'I make sure the right customers find you, and keep coming back.',
    skills = '{Lead generation,Meta and Google Ads,Strategy,Client success}'
where name = '{{Cofounder name}}';
