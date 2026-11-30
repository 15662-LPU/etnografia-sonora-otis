-- LOCAL MIGRATION ONLY. Do not run against production without authorization.
-- Requires the existing submissions table, RLS setup and is_testimony_admin().
-- Adds metadata to new submissions; does not UPDATE or DELETE historical rows.
-- UI version is a technical identifier, not institutional/ethical approval.
begin;

alter table public.submissions
  add column if not exists capture_consent_version text,
  add column if not exists research_participation_consent boolean,
  add column if not exists public_audio_consent boolean,
  add column if not exists consent_server_recorded_at timestamptz;

create table if not exists public.submission_consent_receipts (
  submission_id uuid primary key references public.submissions(id) on delete cascade,
  participation_accepted boolean not null,
  public_audio_authorized boolean not null,
  ui_version text not null,
  server_recorded_at timestamptz not null default current_timestamp,
  receipt jsonb not null
);
alter table public.submission_consent_receipts enable row level security;
revoke all on public.submission_consent_receipts from anon, authenticated;
grant select on public.submission_consent_receipts to authenticated;
drop policy if exists consent_receipts_admin_read on public.submission_consent_receipts;
create policy consent_receipts_admin_read on public.submission_consent_receipts
for select to authenticated using (public.is_testimony_admin());

create or replace function public.guard_capture_consent()
returns trigger language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare
  receipt jsonb;
  document jsonb;
  document_url text;
begin
  if TG_OP = 'INSERT' and NEW.capture_mode = 'public_web' then
    if NEW.status is distinct from 'pending'
       or NEW.consent_archive_pending_review is distinct from true
       or NEW.consent_understands_not_auto_published is distinct from true then
      raise exception 'La participación requiere consentimiento y revisión privada inicial.' using errcode = '23514';
    end if;
    begin
      receipt := to_jsonb(NEW.consent_notes);
      if jsonb_typeof(receipt) = 'string' then receipt := (receipt #>> '{}')::jsonb; end if;
    exception when invalid_text_representation then
      raise exception 'El comprobante de consentimiento no es válido.' using errcode = '23514';
    end;
    if receipt is null or jsonb_typeof(receipt) is distinct from 'object'
       or receipt ->> 'ui_version' is distinct from 'capture-consent-2026-11-30-v1'
       or receipt -> 'participation_accepted' is distinct from 'true'::jsonb
       or jsonb_typeof(receipt -> 'public_audio_authorized') is distinct from 'boolean'
       or (receipt ->> 'public_audio_authorized')::boolean is distinct from coalesce(NEW.consent_may_consider_publication_after_review, false) then
      raise exception 'Se requieren decisiones independientes y explícitas de participación y publicación.' using errcode = '23514';
    end if;
    foreach document in array ARRAY[receipt -> 'informed_consent', receipt -> 'privacy_notice'] loop
      document_url := document ->> 'url';
      if coalesce(length(document_url),0) not between 1 and 2048
         or coalesce(length(document ->> 'version'),0) not between 1 and 200
         or document_url ~ '[[:cntrl:]]'
         or not (document_url ~ '^https://' or (position(':' in document_url) = 0 and document_url !~ '^//')) then
        raise exception 'Faltan los documentos de consentimiento y privacidad con su versión.' using errcode = '23514';
      end if;
    end loop;
    NEW.capture_consent_version := receipt ->> 'ui_version';
    NEW.research_participation_consent := true;
    NEW.public_audio_consent := coalesce(NEW.consent_may_consider_publication_after_review, false);
    NEW.consent_server_recorded_at := current_timestamp;
    NEW.consent_recorded_at := current_timestamp;
  end if;

  if TG_OP = 'UPDATE' and OLD.capture_consent_version is not null then
    if row(NEW.capture_consent_version, NEW.research_participation_consent, NEW.public_audio_consent,
           NEW.consent_server_recorded_at, NEW.consent_recorded_at, NEW.consent_notes::text,
           NEW.consent_archive_pending_review, NEW.consent_may_consider_publication_after_review)
       is distinct from
       row(OLD.capture_consent_version, OLD.research_participation_consent, OLD.public_audio_consent,
           OLD.consent_server_recorded_at, OLD.consent_recorded_at, OLD.consent_notes::text,
           OLD.consent_archive_pending_review, OLD.consent_may_consider_publication_after_review) then
      raise exception 'El consentimiento recibido no puede alterarse durante la curaduría.' using errcode = '23514';
    end if;
  end if;

  if NEW.status = 'approved' and
     (TG_OP = 'INSERT' or OLD.status is distinct from 'approved' or NEW.capture_consent_version is not null) then
    if coalesce(NEW.public_audio_consent, NEW.consent_may_consider_publication_after_review, false) is not true
       or coalesce(NEW.research_participation_consent, NEW.consent_archive_pending_review, false) is not true
       or NEW.curatorial_review_status is distinct from 'approved'
       or nullif(trim(NEW.reviewed_by), '') is null or NEW.reviewed_at is null then
      raise exception 'La publicación requiere autorización pública expresa y revisión curatorial previa.' using errcode = '23514';
    end if;
  end if;
  return NEW;
end;
$$;
revoke all on function public.guard_capture_consent() from public, anon, authenticated;
drop trigger if exists guard_capture_consent on public.submissions;
create trigger guard_capture_consent before insert or update on public.submissions
for each row execute function public.guard_capture_consent();

create or replace function public.save_capture_consent_receipt()
returns trigger language plpgsql security definer
set search_path = pg_catalog, public
as $$
declare receipt jsonb;
begin
  if NEW.capture_consent_version is not null then
    receipt := to_jsonb(NEW.consent_notes);
    if jsonb_typeof(receipt) = 'string' then receipt := (receipt #>> '{}')::jsonb; end if;
    insert into public.submission_consent_receipts
      (submission_id, participation_accepted, public_audio_authorized, ui_version, server_recorded_at, receipt)
    values (NEW.id, NEW.research_participation_consent, NEW.public_audio_consent,
            NEW.capture_consent_version, NEW.consent_server_recorded_at, receipt);
  end if;
  return NEW;
end;
$$;
revoke all on function public.save_capture_consent_receipt() from public, anon, authenticated;
drop trigger if exists save_capture_consent_receipt on public.submissions;
create trigger save_capture_consent_receipt after insert on public.submissions
for each row execute function public.save_capture_consent_receipt();

-- Research-only submissions are accepted as pending, without public consent.
drop policy if exists submissions_anon_insert_pending on public.submissions;
create policy submissions_anon_insert_pending on public.submissions for insert to anon
with check (status = 'pending' and capture_mode = 'public_web'
            and research_participation_consent is true and capture_consent_version is not null);

-- Preserve historical rows; new captures need explicit authorization even if a
-- status is accidentally changed. Consent receipt fields are not public grants.
drop policy if exists submissions_anon_select_approved on public.submissions;
create policy submissions_anon_select_approved on public.submissions for select to anon
using (status = 'approved' and (capture_consent_version is null
       or (research_participation_consent is true and public_audio_consent is true)));
alter view public.approved_testimonies_public set (security_invoker = true);

-- Native WebM is accepted only as a technical recording format. The upload
-- picker and its existing formats remain unchanged. Keep the existing byte cap.
update storage.buckets
set allowed_mime_types = case when allowed_mime_types is null then null
  else array(select distinct unnest(allowed_mime_types || array['audio/webm', 'audio/mp4'])) end
where id = 'testimonios-audio';

commit;
