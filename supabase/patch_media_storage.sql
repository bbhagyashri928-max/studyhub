-- CodeViva Incremental Migration: Cloud Storage & Media Library for Study Notes & Unit Videos
-- Run this once in Supabase Dashboard -> SQL Editor -> New query -> Run.

CREATE TABLE IF NOT EXISTS public.course_media (
  id TEXT PRIMARY KEY,
  media_type TEXT NOT NULL CHECK (media_type IN ('note', 'video')),
  course_id TEXT NOT NULL CHECK (course_id IN ('c', 'cpp')),
  unit_id TEXT NOT NULL DEFAULT '',
  title TEXT NOT NULL,
  file_name TEXT NOT NULL DEFAULT '',
  file_size_bytes BIGINT NOT NULL DEFAULT 0,
  storage_provider TEXT NOT NULL DEFAULT 'external' CHECK (storage_provider IN ('supabase', 'r2', 'external')),
  media_url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 1,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_by_admin_id TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_course_media_lookup
  ON public.course_media (media_type, course_id, is_active, sort_order, created_at);

-- Create Supabase Storage bucket for CodeViva PDF notes and MP4 unit videos
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'codeviva-media',
  'codeviva-media',
  true,
  104857600,
  ARRAY['application/pdf', 'video/mp4', 'video/webm']
)
ON CONFLICT (id) DO UPDATE
SET public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies
    WHERE schemaname = 'storage'
      AND tablename = 'objects'
      AND policyname = 'codeviva_media_public_read'
  ) THEN
    CREATE POLICY codeviva_media_public_read
      ON storage.objects FOR SELECT
      USING (bucket_id = 'codeviva-media');
  END IF;
END
$$;

CREATE OR REPLACE FUNCTION public._cv_sanitize_course_media(r public.course_media)
RETURNS JSONB
LANGUAGE sql
STABLE
AS $$
  SELECT jsonb_build_object(
    'id', r.id,
    'mediaType', r.media_type,
    'courseId', r.course_id,
    'unitId', COALESCE(r.unit_id, ''),
    'title', r.title,
    'fileName', COALESCE(r.file_name, ''),
    'fileSizeBytes', COALESCE(r.file_size_bytes, 0),
    'storageProvider', COALESCE(r.storage_provider, 'external'),
    'mediaUrl', r.media_url,
    'sortOrder', COALESCE(r.sort_order, 1),
    'isActive', COALESCE(r.is_active, true),
    'createdAt', r.created_at,
    'updatedAt', r.updated_at
  );
$$;

CREATE OR REPLACE FUNCTION public.rpc_list_course_media(
  p_token TEXT,
  p_media_type TEXT DEFAULT NULL,
  p_course_id TEXT DEFAULT NULL
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_type TEXT := NULLIF(lower(trim(COALESCE(p_media_type, ''))), '');
  v_course TEXT := NULLIF(lower(trim(COALESCE(p_course_id, ''))), '');
  v_items JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 401, 'message', 'Authentication required.');
  END IF;

  SELECT COALESCE(jsonb_agg(public._cv_sanitize_course_media(m)), '[]'::jsonb)
  INTO v_items
  FROM (
    SELECT *
    FROM public.course_media
    WHERE is_active = true
      AND (v_type IS NULL OR media_type = v_type)
      AND (v_course IS NULL OR course_id = v_course)
    ORDER BY sort_order ASC, created_at ASC
  ) m;

  RETURN jsonb_build_object('ok', true, 'items', v_items);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_list_course_media(
  p_token TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_items JSONB;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  SELECT COALESCE(jsonb_agg(public._cv_sanitize_course_media(m)), '[]'::jsonb)
  INTO v_items
  FROM (
    SELECT *
    FROM public.course_media
    ORDER BY media_type ASC, course_id ASC, sort_order ASC, created_at DESC
  ) m;

  RETURN jsonb_build_object('ok', true, 'items', v_items);
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_upsert_course_media(
  p_token TEXT,
  p_item JSONB
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
  v_id TEXT;
  v_type TEXT;
  v_course TEXT;
  v_unit_id TEXT;
  v_title TEXT;
  v_file_name TEXT;
  v_size_bytes BIGINT;
  v_provider TEXT;
  v_url TEXT;
  v_sort_order INTEGER;
  v_is_active BOOLEAN;
  v_saved public.course_media;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  v_id := NULLIF(trim(COALESCE(p_item->>'id', '')), '');
  v_type := lower(trim(COALESCE(p_item->>'mediaType', '')));
  v_course := lower(trim(COALESCE(p_item->>'courseId', '')));
  v_unit_id := trim(COALESCE(p_item->>'unitId', ''));
  v_title := trim(COALESCE(p_item->>'title', ''));
  v_file_name := trim(COALESCE(p_item->>'fileName', ''));
  v_size_bytes := GREATEST(0, COALESCE((p_item->>'fileSizeBytes')::BIGINT, 0));
  v_provider := lower(trim(COALESCE(p_item->>'storageProvider', 'external')));
  v_url := trim(COALESCE(p_item->>'mediaUrl', ''));
  v_sort_order := GREATEST(1, COALESCE((p_item->>'sortOrder')::INTEGER, 1));
  v_is_active := COALESCE((p_item->>'isActive')::BOOLEAN, true);

  IF v_type NOT IN ('note', 'video') THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Media type must be note or video.');
  END IF;

  IF v_course NOT IN ('c', 'cpp') THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Course must be c or cpp.');
  END IF;

  IF v_provider NOT IN ('supabase', 'r2', 'external') THEN
    v_provider := 'external';
  END IF;

  IF v_title = '' THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Title is required.');
  END IF;

  IF v_url = '' OR (v_url !~* '^https?://' AND v_url !~ '^/') THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'A valid media URL (https://...) is required.');
  END IF;

  IF v_type = 'video' AND v_unit_id = '' THEN
    RETURN jsonb_build_object('ok', false, 'status', 400, 'message', 'Unit ID is required for unit intro videos.');
  END IF;

  IF v_file_name = '' THEN
    v_file_name := v_title || CASE WHEN v_type = 'note' THEN '.pdf' ELSE '.mp4' END;
  END IF;

  IF v_id IS NULL THEN
    v_id := 'media-' || extensions.gen_random_uuid()::TEXT;
  END IF;

  INSERT INTO public.course_media (
    id, media_type, course_id, unit_id, title, file_name,
    file_size_bytes, storage_provider, media_url, sort_order,
    is_active, created_by_admin_id
  )
  VALUES (
    v_id, v_type, v_course, v_unit_id, v_title, v_file_name,
    v_size_bytes, v_provider, v_url, v_sort_order,
    v_is_active, v_sess.user_id
  )
  ON CONFLICT (id) DO UPDATE
  SET media_type = EXCLUDED.media_type,
      course_id = EXCLUDED.course_id,
      unit_id = EXCLUDED.unit_id,
      title = EXCLUDED.title,
      file_name = EXCLUDED.file_name,
      file_size_bytes = EXCLUDED.file_size_bytes,
      storage_provider = EXCLUDED.storage_provider,
      media_url = EXCLUDED.media_url,
      sort_order = EXCLUDED.sort_order,
      is_active = EXCLUDED.is_active,
      updated_at = now()
  RETURNING * INTO v_saved;

  RETURN jsonb_build_object(
    'ok', true,
    'item', public._cv_sanitize_course_media(v_saved),
    'message', 'Media saved to cloud catalog.'
  );
END;
$$;

CREATE OR REPLACE FUNCTION public.rpc_admin_delete_course_media(
  p_token TEXT,
  p_media_id TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, extensions
AS $$
DECLARE
  v_sess RECORD;
BEGIN
  SELECT * INTO v_sess FROM public._cv_validate_session(p_token);
  IF NOT FOUND OR v_sess.role <> 'ADMIN' THEN
    RETURN jsonb_build_object('ok', false, 'status', 403, 'message', 'Administrator privileges required.');
  END IF;

  DELETE FROM public.course_media WHERE id = p_media_id;
  IF NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'status', 404, 'message', 'Media item not found.');
  END IF;

  RETURN jsonb_build_object('ok', true, 'message', 'Media item deleted.');
END;
$$;

GRANT EXECUTE ON FUNCTION public.rpc_list_course_media(TEXT, TEXT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_list_course_media(TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_upsert_course_media(TEXT, JSONB) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.rpc_admin_delete_course_media(TEXT, TEXT) TO anon, authenticated;

NOTIFY pgrst, 'reload schema';
