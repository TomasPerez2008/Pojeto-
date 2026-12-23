// Lista de citas para el panel del dueño. Solo responde si quien pregunta tiene la llave.
import { usuarioActual } from "@/lib/sesion";
import { adminActual, llamarSupabase } from "@/lib/admin";

export async function GET() {
  if (!(await usuarioActual())) return Response.json({ error: "Inicia sesión" }, { status: 401 });
  if (!(await adminActual())) return Response.json({ error: "Esta cuenta no tiene acceso al panel" }, { status: 403 });
  const r = await llamarSupabase("pojeto_admin_citas", {});
  if (!r) return Response.json({ error: "No disponible" }, { status: 503 });
  if (!r.ok) return Response.json({ error: "No se pudieron cargar las citas" }, { status: 502 });
  return Response.json({ citas: await r.json() });
}
