// Devuelve solo las citas del correo de quien inició sesión.
import { usuarioActual } from "@/lib/sesion";

export async function GET() {
  const u = await usuarioActual();
  if (!u) return Response.json({ error: "Inicia sesión" }, { status: 401 });
  const url = process.env.SUPABASE_URL;
  const llave = process.env.SUPABASE_KEY;
  const clave = process.env.POJETO_DB_KEY;
  if (!url || !llave || !clave) return Response.json({ error: "No disponible" }, { status: 503 });

  const r = await fetch(`${url}/rest/v1/rpc/pojeto_mis_citas`, {
    method: "POST",
    headers: { apikey: llave, Authorization: `Bearer ${llave}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_clave: clave, p_email: u.email }),
    cache: "no-store",
  });
  if (!r.ok) return Response.json({ error: "No se pudieron cargar tus citas" }, { status: 502 });
  return Response.json({ citas: await r.json() });
}
