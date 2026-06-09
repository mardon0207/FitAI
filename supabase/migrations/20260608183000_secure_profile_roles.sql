-- FitAI Supabase hardening: profile roles must not be client-editable.
-- Applied to project vuxpysphjpqpnutpfbux on 2026-06-08.

begin;

alter table public.profiles
  add column if not exists photo_url text;

alter table public.profiles
  alter column role set default 'user';

create or replace function public.prevent_profile_role_self_change()
returns trigger
language plpgsql
set search_path = public
as $$
begin
  if current_user in ('anon', 'authenticated') then
    if tg_op = 'INSERT' then
      new.role := 'user';
    elsif new.role is distinct from old.role then
      raise exception 'profile role cannot be changed from the client'
        using errcode = '42501';
    end if;
  end if;

  return new;
end;
$$;

drop trigger if exists prevent_profile_role_self_change on public.profiles;
create trigger prevent_profile_role_self_change
before insert or update on public.profiles
for each row execute function public.prevent_profile_role_self_change();

revoke delete, truncate, trigger on public.profiles from anon, authenticated;
revoke insert, update on public.profiles from anon, authenticated;

grant insert (id, full_name, gender, birth_date, height, weight, goal, activity_level, photo_url, updated_at)
  on public.profiles to authenticated;

grant update (full_name, gender, birth_date, height, weight, goal, activity_level, photo_url, updated_at)
  on public.profiles to authenticated;

commit;
