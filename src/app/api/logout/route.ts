import { NextResponse } from "next/server";
import { COOKIE } from "@/lib/sesion";

export async function GET(request: Request) {
  const res = NextResponse.redirect(`${new URL(request.url).origin}/`);
  res.cookies.delete(COOKIE);
  return res;
}
