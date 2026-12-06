-- Seekers only see real Saathis: people who applied, were shortlisted and
-- claimed their login code. Seeded demo profiles and test accounts are kept
-- (so history and logins keep working) but are no longer listed.

alter table mentor_profiles add column if not exists is_listed boolean not null default false;

update mentor_profiles mp
set is_listed = exists (
  select 1
  from mentor_invites i
  join saathi_applications a
    on right(regexp_replace(a.phone, '\D', '', 'g'), 10)
     = right(regexp_replace(i.phone, '\D', '', 'g'), 10)
  where i.claimed_by_user_id = mp.user_id
);

drop policy if exists "mentor_profiles: public read of approved mentors" on mentor_profiles;
create policy "mentor_profiles: public read of approved mentors" on mentor_profiles
  for select using (verification_status = 'approved' and is_listed);
