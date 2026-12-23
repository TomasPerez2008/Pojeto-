// La sesión es una "manilla" firmada: el servidor la firma con SESSION_SECRET y nadie la puede falsificar.
import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export type Usuario = { email: string; nombre: string; foto: string; exp: number };
export const COOKIE = "pojeto_sesion";

function firma(datos: string) {
  return createHmac("sha256", process.env.SESSION_SECRET || "").update(datos).digest("base64url");
}

export function firmar(u: Usuario) {
  const datos = Buffer.from(JSON.stringify(u)).toString("base64url");
  return `${datos}.${firma(datos)}`;
}

export function verificar(token?: string): Usuario | null {
  if (!token || !process.env.SESSION_SECRET) return null;
  const [datos, f] = token.split(".");
  if (!datos || !f) return null;
  const esperada = Buffer.from(firma(datos));
  const recibida = Buffer.from(f);
  if (esperada.length !== recibida.length || !timingSafeEqual(esperada, recibida)) return null;
  try {
    const u = JSON.parse(Buffer.from(datos, "base64url").toString()) as Usuario;
    return u.exp > Date.now() ? u : null;
  } catch {
    return null;
  }
}

export async function usuarioActual() {
  const c = await cookies();
  return verificar(c.get(COOKIE)?.value);
}
