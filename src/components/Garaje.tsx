"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useState } from "react";

type Usuario = { nombre: string; email: string; foto: string };
type Cita = { servicio: string; carro: string; placa: string | null; fecha: string; franja: string; estado: string };

const ESTADOS: Record<string, { texto: string; color: string }> = {
  pendiente: { texto: "Pendiente de confirmar", color: "bg-yellow-500/15 text-yellow-300" },
  confirmada: { texto: "Confirmada", color: "bg-blue-500/15 text-blue-300" },
  lista: { texto: "¡Lista para recoger!", color: "bg-green-500/15 text-green-300" },
  cancelada: { texto: "Cancelada", color: "bg-neutral-500/15 text-neutral-400" },
};

function fechaBonita(f: string) {
  const [a, m, d] = f.split("-").map(Number);
  return new Date(a, m - 1, d).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" });
}

export default function Garaje() {
  const [cargando, setCargando] = useState(true);
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [citas, setCitas] = useState<Cita[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const yo = await fetch("/api/yo", { cache: "no-store" }).then((r) => r.json());
        if (!yo.usuario) return;
        setUsuario(yo.usuario);
        const r = await fetch("/api/mis-citas", { cache: "no-store" });
        const j = await r.json();
        if (r.ok) setCitas(j.citas || []);
        else setError(j.error || "No se pudieron cargar tus citas");
      } catch {
        setError("No se pudieron cargar tus citas");
      } finally {
        setCargando(false);
      }
    })();
  }, []);

  if (cargando) return <p className="text-center text-muted">Cargando…</p>;

  if (!usuario) {
    return (
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-card px-6 py-14 text-center">
        <h2 className="text-2xl font-bold">Entra para ver tus citas</h2>
        <p className="max-w-md text-muted">Con tu cuenta guardamos tus citas y puedes ver si ya están confirmadas o listas.</p>
        <a href="/api/login" data-evento="toque_login" data-lugar="garaje" className="boton-rojo gap-3 px-8 py-4">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path fill="#fff" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3zM12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22zM6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14zM12 6c1.5 0 2.8.5 3.8 1.5l2.8-2.8A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.8 9.4 6 12 6z" />
          </svg>
          Entrar con Google
        </a>
        <a href="/api/login?metodo=correo" data-evento="toque_login" data-lugar="garaje_correo" className="boton-borde px-7 py-3">
          ✉️ Entrar con mi correo
        </a>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-4">
          {usuario.foto ? (
            <img src={usuario.foto} alt="" className="h-12 w-12 rounded-full" referrerPolicy="no-referrer" />
          ) : (
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-rojo text-lg font-bold">{(usuario.nombre || usuario.email)[0]?.toUpperCase()}</span>
          )}
          <div>
            <p className="font-semibold">Hola{usuario.nombre ? `, ${usuario.nombre.split(" ")[0]}` : ""} 👋</p>
            <p className="text-sm text-muted">{usuario.email}</p>
          </div>
        </div>
        <a href="/api/logout" className="boton-borde px-5 py-2.5 text-sm">
          Salir
        </a>
      </div>

      {error && <p className="rounded-xl border border-rojo bg-rojo/10 px-4 py-3 text-sm font-semibold">{error}</p>}

      {!error && citas.length === 0 && (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card px-6 py-12 text-center">
          <h2 className="text-xl font-bold">Todavía no tienes citas</h2>
          <p className="text-muted">Pide la primera y aquí verás cómo va.</p>
          <Link href="/agendar" data-evento="toque_agendar" data-lugar="garaje" className="boton-rojo px-7 py-3">
            Agendar cita
          </Link>
        </div>
      )}

      {citas.length > 0 && (
        <>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Mis citas</h2>
            <Link href="/agendar" data-evento="toque_agendar" data-lugar="garaje" className="boton-rojo px-5 py-2.5 text-sm">
              Nueva cita
            </Link>
          </div>
          <ul className="flex flex-col gap-3">
            {citas.map((c, i) => {
              const e = ESTADOS[c.estado] || ESTADOS.pendiente;
              return (
                <li key={i} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-5">
                  <div>
                    <p className="text-lg font-semibold">{c.servicio}</p>
                    <p className="text-sm text-muted">
                      {c.carro}
                      {c.placa ? ` · ${c.placa}` : ""}
                    </p>
                    <p className="mt-1 text-sm capitalize">
                      {fechaBonita(c.fecha)} · {c.franja.toLowerCase()}
                    </p>
                  </div>
                  <span className={`rounded-full px-4 py-1.5 text-sm font-semibold ${e.color}`}>{e.texto}</span>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
}
