alter table public.rooms add column if not exists rounds integer not null default 0;

create or replace function public.set_rounds(r uuid, n integer)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
 if n not in (0,3,5,10) then return; end if;
 update rooms set rounds=n, version=version+1 where id=r and host=auth.uid() and status='lobby';
end$$;

create or replace function public._next(r uuid)
returns void language plpgsql as $$
declare w uuid; lim int;
begin
 update players set is_out=true where room_id=r and letters>=4;
 select rounds into lim from rooms where id=r;
 if (select count(*) from players where room_id=r and not is_out)<2
    or (lim>0 and (select round from game_states where room_id=r)>=lim) then
  select user_id into w from players where room_id=r and not is_out order by letters, score desc, seat limit 1;
  update players set score=score+30 where room_id=r and user_id=w;
  update game_states set phase='ended', missed=null where room_id=r;
  update game_sessions set ended_at=now(), winner=w where id=(select session_id from game_states where room_id=r);
 else
  update game_states set round=round+1 where room_id=r; perform _deal(r);
 end if;
end$$;

do $do$
declare d text;
begin
 d:=pg_get_functiondef('public.get_state(uuid)'::regprocedure);
 if position('x.rounds' in d)=0 then
  execute replace(d, '''theme'',x.theme,', '''theme'',x.theme,''rounds'',x.rounds,');
 end if;
end$do$;
