alter table public.game_states
 add column if not exists passes int not null default 0,
 add column if not exists bqueue uuid[] not null default '{}',
 add column if not exists bholder uuid, add column if not exists buntil timestamptz,
 add column if not exists bait uuid, add column if not exists bait_until timestamptz,
 add column if not exists fooled uuid[] not null default '{}';

create or replace function public._pass(r uuid, c text)
returns void language plpgsql set search_path to 'public' as $$
declare g game_states;p players;n int;
begin
 select * into g from game_states where room_id=r;
 select * into p from players where room_id=r and seat=g.turn_seat;
 update player_cards set cards=array_remove(cards,c) where room_id=r and user_id=p.user_id;
 n:=_nextseat(r,g.turn_seat);
 update game_states set turn_seat=n,pending=case when n>g.turn_seat then c end,passes=passes+1 where room_id=r;
 if g.passes+1>=5*(select count(*) from players where room_id=r and not is_out) then
  update game_states set passes=0,bqueue=array(select user_id from players where room_id=r and not is_out and random()<0.5 order by seat) where room_id=r;
 end if;
 perform _log(r,p.user_id,p.name||' کارت را رد کرد.');
 perform _turn(r);
end$$;

create or replace function public._bluff_tick(r uuid)
returns void language plpgsql set search_path to 'public' as $$
declare g game_states;
begin
 select * into g from game_states where room_id=r;
 if not found then return; end if;
 if g.phase<>'turn' then
  if g.bholder is not null or g.bait is not null then
   update game_states set bholder=null,bait=null where room_id=r; perform _bump(r);
  end if;
  return;
 end if;
 if g.bait is not null then
  if g.bait_until>now() then return; end if;
  update game_states set bait=null where room_id=r;
  if cardinality(g.fooled)=0 then perform _log(r,g.bait,'کسی گول بلوف نخورد 😅'); end if;
 elsif g.bholder is not null then
  if g.buntil>now() then return; end if;
  update game_states set bholder=null where room_id=r;
 elsif cardinality(g.bqueue)>0 then
  update game_states set bholder=bqueue[1],bqueue=bqueue[2:],buntil=now()+interval '4 seconds' where room_id=r;
 else return;
 end if;
 perform _bump(r);
end$$;

create or replace function public._bluff_view(r uuid)
returns jsonb language sql set search_path to 'public' as $$
 select jsonb_build_object(
  'can', coalesce(bholder=auth.uid() and buntil>now(),false),
  'bait', coalesce(bait<>auth.uid() and bait_until>now() and not auth.uid()=any(fooled),false))
 from game_states where room_id=r
$$;

create or replace function public.bluff(r uuid)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
 perform 1 from rooms where id=r for update;
 update game_states set bholder=null,bait=auth.uid(),bait_until=now()+interval '3 seconds',fooled='{}'
  where room_id=r and phase='turn' and bholder=auth.uid() and buntil>now();
 if found then perform _bump(r); end if;
end$$;

create or replace function public.fall(r uuid)
returns void language plpgsql security definer set search_path to 'public' as $$
declare g game_states;p players;
begin
 perform 1 from rooms where id=r for update;
 select * into g from game_states where room_id=r;
 select * into p from players where room_id=r and user_id=auth.uid() and not is_out;
 if p.user_id is null or g.bait is null or g.bait=p.user_id or p.user_id=any(g.fooled)
    or g.bait_until<now()-interval '1 second' then return; end if;
 update game_states set fooled=fooled||p.user_id where room_id=r;
 update players set score=score-10 where room_id=r and user_id=p.user_id;
 perform _log(r,p.user_id,p.name||' گول بلوف خورد؛ ۱۰ امتیاز منفی!');
 perform _bump(r);
end$$;

do $do$
declare d text;
begin
 d:=pg_get_functiondef('public.get_state(uuid)'::regprocedure);
 if position('_bluff_tick' in d)=0 then
  d:=replace(d,'perform _advance(r);','perform _advance(r); perform _bluff_tick(r);');
  d:=replace(d,'''log'',','''bluff'',_bluff_view(r),''log'',');
  execute d;
 end if;
end$do$;
