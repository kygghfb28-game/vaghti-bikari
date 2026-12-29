do $do$
declare f regprocedure; d text;
begin
 for f in select p.oid from pg_proc p where p.pronamespace='public'::regnamespace
   and p.proname in ('grab_spoon','_advance','_next','fall') loop
  d:=pg_get_functiondef(f);
  d:=replace(replace(replace(replace(d,'score+10','score+1'),'score-10','score-1'),'score+30','score+3'),'۱۰ امتیاز','۱ امتیاز');
  execute d;
 end loop;
end$do$;
