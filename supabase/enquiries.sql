-- ------------------------------------------------------------------
--  Project enquiries from the contact page.
--  Anyone can send one; only studio admins can read or change them.
--  Run this once in Supabase: SQL Editor, paste, Run.
-- ------------------------------------------------------------------
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(btrim(name)) between 1 and 80),
  contact text not null check (char_length(btrim(contact)) between 3 and 120),
  business text check (business is null or char_length(business) <= 120),
  needs text[] not null default '{}',
  timeline text check (timeline is null or char_length(timeline) <= 40),
  message text not null check (char_length(btrim(message)) between 1 and 2000),
  status text not null default 'New' check (status in ('New', 'Replied', 'Won', 'Closed'))
);
create index if not exists enquiries_created_idx on public.enquiries (created_at desc);
alter table public.enquiries enable row level security;

drop policy if exists "anyone can enquire" on public.enquiries;
create policy "anyone can enquire" on public.enquiries for insert to anon, authenticated with check (status = 'New');

drop policy if exists "admins read enquiries" on public.enquiries;
create policy "admins read enquiries" on public.enquiries for select to authenticated using (public.is_open_call_admin());

drop policy if exists "admins update enquiries" on public.enquiries;
create policy "admins update enquiries" on public.enquiries for update to authenticated using (public.is_open_call_admin()) with check (public.is_open_call_admin());

drop policy if exists "admins delete enquiries" on public.enquiries;
create policy "admins delete enquiries" on public.enquiries for delete to authenticated using (public.is_open_call_admin());

grant insert on public.enquiries to anon, authenticated;
grant select, update, delete on public.enquiries to authenticated;

-- Anti-spam: at most 20 enquiries in any hour, site-wide. Server sets the time.
create or replace function public.enquiries_limit()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  new.created_at := now();
  new.status := 'New';
  if (select count(*) from public.enquiries where created_at > now() - interval '1 hour') >= 20 then
    raise exception 'Too many enquiries right now. Please try again later or use WhatsApp.';
  end if;
  return new;
end $$;
drop trigger if exists enquiries_limit on public.enquiries;
create trigger enquiries_limit before insert on public.enquiries for each row execute function public.enquiries_limit();
