-- Only the Stripe webhook (service role) may grant or remove Pro.
-- Before this, the "Users can update own profile" policy let any signed-in user
-- set is_pro = true on their own row from the browser.

-- 1. Users may update only their own name. Pro fields are not writable by them.
drop policy if exists "Users can update own profile" on public.profiles;
drop policy if exists "Users can update own name" on public.profiles;
create policy "Users can update own name"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

revoke insert, update, delete on public.profiles from anon, authenticated;
grant update (full_name) on public.profiles to authenticated;

-- 2. End of a 7-day pass. Null means no end date (a subscription, or no Pro).
alter table public.profiles add column if not exists pro_until timestamptz;

-- 3. Purchases made with an email that has no account yet.
--    The webhook stores them here; the account gets Pro when it is created.
create table if not exists public.pro_grants (
  email text primary key,
  stripe_customer_id text,
  pro_until timestamptz,
  created_at timestamptz default now()
);
alter table public.pro_grants add column if not exists pro_until timestamptz;
alter table public.pro_grants enable row level security;
revoke all on public.pro_grants from anon, authenticated;

-- 4. New accounts pick up a pending purchase for their email.
create or replace function public.handle_new_user()
returns trigger as $$
declare
  grant_row public.pro_grants%rowtype;
begin
  select * into grant_row from public.pro_grants where email = lower(new.email);

  insert into public.profiles (id, email, full_name, is_pro, stripe_customer_id, pro_activated_at, pro_until)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name', ''),
    grant_row.email is not null and (grant_row.pro_until is null or grant_row.pro_until > now()),
    grant_row.stripe_customer_id,
    case when grant_row.email is not null then now() end,
    grant_row.pro_until
  );

  if grant_row.email is not null then
    delete from public.pro_grants where email = grant_row.email;
  end if;
  return new;
end;
$$ language plpgsql security definer set search_path = public;
