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

do $do$
declare d text;
begin
 d:=pg_get_functiondef('public.get_state(uuid)'::regprocedure);
 if position('''av''' in d)=0 then
  execute replace(d,'''sq'',sticker_seq','''sq'',sticker_seq,''av'',left(md5(coalesce(avatar,'''')),8)');
 end if;
end$do$;
