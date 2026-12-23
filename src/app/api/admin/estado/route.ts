// Cambia el estado de una cita (confirmada, lista, cancelada). Solo para el dueño.
import { adminActual, llamarSupabase } from "@/lib/admin";

const ESTADOS = ["pendiente", "confirmada", "lista", "cancelada"];

export async function POST(request: Request) {
  if (!(await adminActual())) return Response.json({ error: "Sin acceso" }, { status: 403 });
  const b = await request.json().catch(() => null);
  const id = Number(b?.id);
  const estado = String(b?.estado || "");
  if (!Number.isInteger(id) || id <= 0 || !ESTADOS.includes(estado)) return Response.json({ error: "Datos inválidos" }, { status: 400 });
  const r = await llamarSupabase("pojeto_cambiar_estado", { p_id: id, p_estado: estado });
  if (!r) return Response.json({ error: "No disponible" }, { status: 503 });
  if (!r.ok) return Response.json({ error: "No se pudo cambiar" }, { status: 502 });
  return Response.json({ ok: true });
}
