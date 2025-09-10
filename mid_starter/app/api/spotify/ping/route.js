export async function GET() {
  return Response.json({ ok: true, note: "Spotify API routes are wired. Configure .env.local to use them." });
}
