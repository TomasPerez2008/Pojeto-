// La "llave" del panel: solo los correos guardados en Vercel (POJETO_ADMIN_EMAILS) pueden entrar.
// El correo del dueño nunca se escribe en el código ni en GitHub.
import { usuarioActual } from "@/lib/sesion";

export async function adminActual() {
  const u = await usuarioActual();
  if (!u) return null;
  const permitidos = (process.env.POJETO_ADMIN_EMAILS || "")
    .split(",")
    .map((c) => c.trim().toLowerCase())
    .filter(Boolean);
  return permitidos.includes(u.email.toLowerCase()) ? u : null;
}

export async function llamarSupabase(funcion: string, cuerpo: object) {
  const url = process.env.SUPABASE_URL;
  const llave = process.env.SUPABASE_KEY;
  const clave = process.env.POJETO_DB_KEY;
  if (!url || !llave || !clave) return null;
  return fetch(`${url}/rest/v1/rpc/${funcion}`, {
    method: "POST",
    headers: { apikey: llave, Authorization: `Bearer ${llave}`, "Content-Type": "application/json" },
    body: JSON.stringify({ p_clave: clave, ...cuerpo }),
    cache: "no-store",
  });
}
