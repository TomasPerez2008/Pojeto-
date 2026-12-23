import { usuarioActual } from "@/lib/sesion";

export async function GET() {
  const u = await usuarioActual();
  return Response.json({ usuario: u ? { nombre: u.nombre, email: u.email, foto: u.foto } : null });
}
