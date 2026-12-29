do $do$
declare d text;
begin
 d:=pg_get_functiondef('public.leave_room(uuid)'::regprocedure);
 execute replace(d,'then perform _next(r);end if;',
  'then if (select count(*) from players where room_id=r and not is_out)<2 then perform _next(r); elsif (select phase from game_states where room_id=r)<>''roundEnd'' then perform _deal(r); end if;end if;');
end$do$;

create or replace function public._cleanup()
returns trigger language plpgsql set search_path to 'public' as $$
declare old uuid[];
begin
 begin
  select array_agg(id) into old from rooms r where r.created_at<now()-interval '1 day'
   and not exists(select 1 from players p where p.room_id=r.id and p.last_seen>now()-interval '1 day');
  delete from game_moves where room_id=any(old);
  delete from player_cards where room_id=any(old);
  delete from game_states where room_id=any(old);
  delete from game_sessions where room_id=any(old);
  delete from players where room_id=any(old);
  delete from rooms where id=any(old);
 exception when others then raise warning 'cleanup: %', sqlerrm;
 end;
 return null;
end$$;

drop trigger if exists cleanup_rooms on public.rooms;
create trigger cleanup_rooms after insert on public.rooms
 for each statement execute function public._cleanup();

do $do$
declare f regprocedure;
begin
 for f in select p.oid from pg_proc p where p.pronamespace='public'::regnamespace and left(p.proname,1)='_' loop
  execute format('alter function %s set search_path to public', f);
 end loop;
end$do$;
