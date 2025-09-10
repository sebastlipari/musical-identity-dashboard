import Link from "next/link";

export default function Home() {
  return (
    <main className="container py-10 space-y-6">
      <h1 className="h1">Musical Identity Dashboard</h1>
      <p className="text-neutral-600 dark:text-neutral-300">
        Proyecto base listo para empezar: Next.js + Tailwind + API de Spotify (Client Credentials) para enriquecer artistas.
      </p>
      <ul className="list-disc pl-6 space-y-2">
        <li><Link className="underline" href="/top">Ver Top (placeholder)</Link></li>
        <li><Link className="underline" href="/api/spotify/ping">Probar API Spotify (ping)</Link></li>
      </ul>
      <div className="card">
        <h2 className="font-semibold mb-2">Siguientes pasos</h2>
        <ol className="list-decimal pl-6 space-y-1">
          <li>Crear <code>.env.local</code> con tus credenciales de Spotify.</li>
          <li><code>npm install</code> y luego <code>npm run dev</code>.</li>
          <li>Construir vectores mensuales desde tu JSON de Spotify.</li>
        </ol>
      </div>
    </main>
  );
}
