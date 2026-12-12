-- One migration for a dedicated WordRise project. Keep tables outside the exposed schema.
begin;
create schema if not exists wordrise_private;
revoke all on schema wordrise_private from public, anon, authenticated;
create table if not exists wordrise_private.settings (
 id boolean primary key default true check(id), open_play boolean not null default false
);
insert into wordrise_private.settings default values on conflict do nothing;
create table if not exists wordrise_private.testers (email text primary key);
create table if not exists wordrise_private.puzzles (
 id integer primary key, start_word text not null, targets jsonb not null, moves jsonb not null
);
create table if not exists wordrise_private.daily (
 player uuid references auth.users(id) on delete cascade,
 day integer not null, alias text not null, turns jsonb not null,
 moves integer not null, hints integer not null, listed boolean not null default false,
 primary key(player,day)
);
create index if not exists day_ranks on wordrise_private.daily(day,listed,moves,hints);
alter table wordrise_private.settings enable row level security;
alter table wordrise_private.testers enable row level security;
alter table wordrise_private.puzzles enable row level security;
alter table wordrise_private.daily enable row level security;
revoke all on all tables in schema wordrise_private from anon, authenticated, public;

create or replace function public.wordrise(p_day integer, p_action text default 'read',
 p_turns jsonb default null, p_hints integer default null)
returns jsonb language plpgsql security definer set search_path = '' as $fn$
declare
 uid uuid := auth.uid();
 opened boolean;
 nickname text;
 digest text;
 d integer := (now() at time zone 'UTC')::date - date '2026-12-11' + 1;
 epoch timestamptz;
 puzzle wordrise_private.puzzles;
 win wordrise_private.daily;
 turn jsonb;
 depth integer;
 lift text[];
 solved text[] := '{}';
 answer text;
 board jsonb;
 history jsonb;
begin
 select open_play into opened from wordrise_private.settings;
 if opened is not true and not exists(
   select 1 from auth.users u join wordrise_private.testers t on lower(t.email)=lower(u.email)
   where u.id=uid and u.email_confirmed_at is not null
 ) then
   if uid is null and p_action='read' then return jsonb_build_object('rows','[]'::jsonb,'private',true); end if;
   raise exception 'Private test. Sign in with an invited email.';
 end if;
 if p_day is null or p_day<1 or p_day<d-1 or p_day>d+1 then raise exception 'Check your device date.'; end if;
 epoch := timestamptz '2026-12-11 00:00:00+00' + (p_day-1)*interval '24 hours';
 if now()<epoch-interval '14 hours' or now()>=epoch+interval '36 hours' then raise exception 'Check your device date.'; end if;
 if uid is null and p_action<>'read' then raise exception 'Sign in first.'; end if;
 if uid is not null then
   digest := md5('wordrise:'||uid::text);
   nickname := (array['Sky','Mint','Coral','Sunny','Blue','Lime','Misty','Peach'])[1+get_byte(decode(digest,'hex'),0)%8]
    || (array['Otter','Panda','Cat','Bunny','Bear','Frog','Fox','Koala'])[1+get_byte(decode(digest,'hex'),1)%8]
    || '-' || substr(digest,5,6);
 end if;
 if p_action='save' then
   if p_hints is null or p_hints not between 0 and 1500 or p_turns is null
     or jsonb_typeof(p_turns)<>'array' or jsonb_array_length(p_turns) not between 5 and 1500
     or octet_length(p_turns::text)>32000 then raise exception 'Invalid score.'; end if;
   select * into strict puzzle from wordrise_private.puzzles
    where id=1+((p_day-1) % (select count(*) from wordrise_private.puzzles));
   lift := array[puzzle.start_word];
   for turn in select value from jsonb_array_elements(p_turns) loop
     if turn::text !~ '^\[[0-2], [0-9], [0-9]\]$' or cardinality(solved)=3 then raise exception 'Invalid move.'; end if;
     depth := (turn->>0)::integer;
     if depth>=cardinality(lift) then raise exception 'Skipped floor.'; end if;
     answer := puzzle.moves ->> (lift[depth+1] || (turn->>1) || (turn->>2));
     if answer is null then raise exception 'Invalid transfer.'; end if;
     lift := array_append(lift[1:depth+1],answer);
     if depth=2 and puzzle.targets ? answer and not (answer=any(solved)) then solved:=array_append(solved,answer); end if;
   end loop;
   if cardinality(solved)<>3 then raise exception 'Incomplete story.'; end if;
   insert into wordrise_private.daily(player,day,alias,turns,moves,hints)
     values(uid,p_day,nickname,p_turns,jsonb_array_length(p_turns),p_hints)
     on conflict (player,day) do nothing;
 elsif p_action in ('list','hide') then
   update wordrise_private.daily set listed=p_action='list' where player=uid and day=p_day;
   if not found then raise exception 'Finish the daily first.'; end if;
 elsif p_action is distinct from 'read' then raise exception 'Unknown action.';
 end if;
 select coalesce(jsonb_agg(r order by place,alias),'[]'::jsonb) into board from (
  select alias,moves,hints,coalesce(player=uid,false) as mine,rank() over (order by moves,hints) as place
  from wordrise_private.daily where day=p_day and listed
 ) r where place<=20 or mine;
 if uid is null then return jsonb_build_object('rows',board); end if;
 select coalesce(jsonb_agg(day order by day),'[]'::jsonb) into history from wordrise_private.daily where player=uid and day<=p_day;
 select * into win from wordrise_private.daily where player=uid and day=p_day;
 return jsonb_build_object('alias',nickname,'days',history,'rows',board,'listed',coalesce(win.listed,false),
  'score',case when win.player is not null then jsonb_build_object('log',win.turns,'hints',win.hints) end);
end $fn$;
revoke execute on function public.wordrise(integer,text,jsonb,integer) from public;
grant execute on function public.wordrise(integer,text,jsonb,integer) to anon,authenticated;
