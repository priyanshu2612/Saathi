-- A Saathi can stay "online" with the app in the background. Online TIME only
-- counts while they're looking at the app (last_beat), but any heartbeat,
-- visible or not, proves they're still around (last_seen). The auto-offline
-- job now goes by the most recent of the two.

alter table mentor_online_time add column if not exists last_seen timestamptz;

create or replace function mark_stale_saathis_offline() returns void
language sql
security definer
set search_path = public
as $$
  update mentor_profiles mp
  set is_online = false
  where mp.is_online
    and exists (select 1 from mentor_online_time t where t.mentor_id = mp.user_id)
    and (select max(greatest(t.last_beat, coalesce(t.last_seen, t.last_beat)))
         from mentor_online_time t where t.mentor_id = mp.user_id)
        < now() - interval '2 minutes';
$$;
