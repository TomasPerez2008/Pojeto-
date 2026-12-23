import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { COOKIE, firmar } from "@/lib/sesion";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const origen = url.origin;
  const fallo = (motivo: string) => {
    const r = NextResponse.redirect(`${origen}/garaje?login=${motivo}`);
    r.cookies.delete("pojeto_estado");
    r.cookies.delete("pojeto_pkce");
    r.cookies.delete("pojeto_ir");
    return r;
  };
  try {
    const code = url.searchParams.get("code");
    const estado = url.searchParams.get("state");
    const c = await cookies();
    if (!code || !estado || c.get("pojeto_estado")?.value !== estado || !c.get("pojeto_pkce")?.value) return fallo("error");
    if (!process.env.SESSION_SECRET || !process.env.WORKOS_CLIENT_ID) return fallo("config");

    const r = await fetch("https://api.workos.com/user_management/authenticate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        client_id: process.env.WORKOS_CLIENT_ID,
        grant_type: "authorization_code",
        code,
        code_verifier: c.get("pojeto_pkce")?.value,
      }),
    });
    if (!r.ok) {
      console.error("workos authenticate", r.status, await r.text());
      return fallo("error");
    }
    const { user } = await r.json();
    const token = firmar({
      email: String(user.email || "").toLowerCase(),
      nombre: [user.first_name, user.last_name].filter(Boolean).join(" "),
      foto: user.profile_picture_url || "",
      exp: Date.now() + 7 * 864e5,
    });
    const destino = c.get("pojeto_ir")?.value === "admin" ? "admin" : "garaje";
    const res = NextResponse.redirect(`${origen}/${destino}?login=ok`);
    res.cookies.set(COOKIE, token, { httpOnly: true, secure: true, sameSite: "lax", path: "/", maxAge: 7 * 86400 });
    res.cookies.delete("pojeto_estado");
    res.cookies.delete("pojeto_pkce");
    res.cookies.delete("pojeto_ir");
    return res;
  } catch (e) {
    console.error(e);
    return fallo("error");
  }
}
