// Entrar con Google o con un código al correo (WorkOS, con PKCE: no necesita llave secreta de WorkOS).
// ?metodo=correo abre la página de WorkOS para escribir el correo y recibir un código.
// ?ir=admin vuelve a /admin después de entrar.
import { createHash, randomBytes } from "node:crypto";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const clientId = process.env.WORKOS_CLIENT_ID;
  const origen = new URL(request.url).origin;
  if (!clientId) return NextResponse.redirect(`${origen}/garaje?login=config`);
  const params = new URL(request.url).searchParams;
  const porCorreo = params.get("metodo") === "correo";
  const ir = params.get("ir") === "admin" ? "admin" : "garaje";

  const verificador = randomBytes(32).toString("base64url");
  const reto = createHash("sha256").update(verificador).digest("base64url");
  const estado = randomBytes(16).toString("base64url");

  const u = new URL("https://api.workos.com/user_management/authorize");
  u.searchParams.set("client_id", clientId);
  u.searchParams.set("redirect_uri", `${origen}/api/callback`);
  u.searchParams.set("response_type", "code");
  u.searchParams.set("provider", porCorreo ? "authkit" : "GoogleOAuth");
  u.searchParams.set("state", estado);
  u.searchParams.set("code_challenge", reto);
  u.searchParams.set("code_challenge_method", "S256");

  const res = NextResponse.redirect(u.toString());
  const opciones = { httpOnly: true, secure: true, sameSite: "lax" as const, path: "/", maxAge: 600 };
  res.cookies.set("pojeto_estado", estado, opciones);
  res.cookies.set("pojeto_pkce", verificador, opciones);
  res.cookies.set("pojeto_ir", ir, opciones);
  return res;
}
