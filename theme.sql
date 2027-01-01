do $$
declare c text;
begin
 for c in select conname from pg_constraint where conrelid='public.rooms'::regclass and contype='c' and pg_get_constraintdef(oid) ilike '%theme%' loop
  execute format('alter table public.rooms drop constraint %I',c);
 end loop;
end$$;

create or replace function public.set_theme(r uuid, t text)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
 if t is null or t not in ('classic','cafe','night','liquid') then return; end if;
 update rooms set theme=t, version=version+1 where id=r and host=auth.uid() and status='lobby';
end$$;

grant execute on function public.set_theme(uuid,text) to authenticated;
