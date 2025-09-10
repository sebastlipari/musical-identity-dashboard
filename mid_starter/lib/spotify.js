export async function fetchArtistsByIds(ids = []) {
  if (!ids.length) return [];
  const url = `/api/spotify/artists?ids=${ids.join(",")}`;
  const r = await fetch(url, { cache: "no-store" });
  if (!r.ok) throw new Error("API error " + r.status);
  const j = await r.json();
  return j.artists;
}
