alter table public.players add column if not exists avatar text;

create or replace function public.set_avatar(r uuid, a text)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
 if length(a)>9000 then return; end if;
 update players set avatar=a where room_id=r and user_id=auth.uid();
 if found then update rooms set version=version+1 where id=r; end if;
end$$;

create or replace function public.get_avatars(r uuid)
returns jsonb language plpgsql security definer set search_path to 'public' as $$
begin
 if not is_member(r) then return '[]'; end if;
 return (select coalesce(jsonb_agg(avatar order by seat),'[]') from players where room_id=r);
end$$;

create or replace function public.set_rounds(r uuid, n integer)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
 if n is null or n<0 or n>999 then return; end if;
 update rooms set rounds=n, version=version+1 where id=r and host=auth.uid() and status='lobby';
end$$;

grant execute on function public.set_avatar(uuid,text), public.get_avatars(uuid), public.set_rounds(uuid,integer) to authenticated;
