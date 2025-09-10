/**
 * GET /api/spotify/artists?ids=id1,id2,...
 * Requiere variables en .env.local:
 *   SPOTIFY_CLIENT_ID=...
 *   SPOTIFY_CLIENT_SECRET=...
 */
async function getAppToken() {
  const basic = Buffer.from(
    process.env.SPOTIFY_CLIENT_ID + ":" + process.env.SPOTIFY_CLIENT_SECRET
  ).toString("base64");

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: "Basic " + basic,
    },
    body: "grant_type=client_credentials",
  });

  if (!res.ok) {
    const t = await res.text();
    throw new Error("Token error: " + res.status + " " + t);
  }
  const j = await res.json();
  return j.access_token;
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const ids = searchParams.get("ids");
  if (!ids) return new Response("Missing ids", { status: 400 });

  const token = await getAppToken();
  const r = await fetch("https://api.spotify.com/v1/artists?ids=" + ids, {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (r.status === 429) {
    const ra = r.headers.get("Retry-After") || "1";
    return new Response(JSON.stringify({ error: "Rate limited", retryAfter: ra }), {
      status: 429,
      headers: { "Content-Type": "application/json" },
    });
  }
  if (!r.ok) {
    const t = await r.text();
    return new Response("Spotify error: " + t, { status: r.status });
  }

  const { artists } = await r.json();
  const out = artists.map((a) => ({
    id: a.id,
    name: a.name,
    popularity: a.popularity,
    followers: a.followers?.total ?? 0,
    genres: a.genres ?? [],
    image: a.images?.[0]?.url ?? null,
    uri: a.uri,
    external_urls: a.external_urls,
  }));
  return Response.json({ artists: out });
}
