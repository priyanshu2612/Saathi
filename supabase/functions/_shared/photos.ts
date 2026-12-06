// Application photos live in a private bucket. Seekers need to see a Saathi's
// photos, so once a Saathi is onboarded their application photos are copied
// into a public bucket and linked from their mentor profile.

import type { SupabaseClient } from "https://esm.sh/@supabase/supabase-js@2.45.4";

const PRIVATE = "saathi-photos";
const PUBLIC = "saathi-public";

export async function publishSaathiPhotos(
  supabase: SupabaseClient,
  userId: string,
  phone: string | null | undefined
): Promise<number> {
  const phone10 = (phone ?? "").replace(/\D/g, "").slice(-10);
  if (!phone10) return 0;

  const { data: mp } = await supabase
    .from("mentor_profiles")
    .select("photos")
    .eq("user_id", userId)
    .maybeSingle();
  if (!mp || (mp.photos ?? []).length > 0) return 0;

  const { data: app } = await supabase
    .from("saathi_applications")
    .select("photo_paths")
    .like("phone", `%${phone10}`)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  const paths: string[] = (app?.photo_paths ?? []).filter((p: string) => !/^(https?:|data:)/i.test(p));
  if (paths.length === 0) return 0;

  const urls: string[] = [];
  for (const [i, path] of paths.entries()) {
    const { data: blob } = await supabase.storage.from(PRIVATE).download(path);
    if (!blob) continue;
    const ext = path.split(".").pop() || "jpg";
    const dest = `${userId}/${i}.${ext}`;
    const { error } = await supabase.storage
      .from(PUBLIC)
      .upload(dest, blob, { upsert: true, contentType: blob.type || "image/jpeg" });
    if (error) continue;
    urls.push(supabase.storage.from(PUBLIC).getPublicUrl(dest).data.publicUrl);
  }
  if (urls.length === 0) return 0;

  await supabase.from("mentor_profiles").update({ photo_url: urls[0], photos: urls }).eq("user_id", userId);
  return urls.length;
}
