"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { producto } from "@/content/producto";

export default function Encabezado() {
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-[#0b0b0b]/85 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex items-center gap-3" onClick={() => setAbierto(false)}>
          {producto.conFotos ? (
            <img src="/fotos/logo.webp" alt="Logo de Pojeto Detailing" className="h-11 w-11 rounded-full" />
          ) : (
            <span className="carbono flex h-11 w-11 items-center justify-center rounded-full border border-border text-xs font-black">
              P<span className="text-rojo">•</span>
            </span>
          )}
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-wide">POJETO</span>
            <span className="hidden text-[10px] uppercase tracking-[0.3em] text-muted sm:block">{producto.lema}</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 text-sm md:flex">
          {producto.secciones.map((s) => (
            <Link
              key={s.href}
              href={s.href}
              className={`rounded-full px-4 py-2 transition ${ruta === s.href ? "bg-card text-foreground" : "text-muted hover:text-foreground"}`}
            >
              {s.texto}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/garaje"
            aria-label="Mi garaje"
            className={`hidden items-center gap-2 rounded-full px-4 py-2 text-sm transition sm:flex ${ruta === "/garaje" ? "bg-card text-foreground" : "text-muted hover:text-foreground"}`}
          >
            <span aria-hidden="true">👤</span> Mi garaje
          </Link>
          <Link href="/agendar" data-evento="toque_agendar" data-lugar="encabezado" className="boton-rojo whitespace-nowrap px-5 py-2.5 text-sm">
            {producto.botonPrincipal}
          </Link>
          <button
            type="button"
            aria-label="Abrir menú"
            aria-expanded={abierto}
            onClick={() => setAbierto(!abierto)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border md:hidden"
          >
            <span className="text-lg">{abierto ? "✕" : "☰"}</span>
          </button>
        </div>
      </div>
      {abierto && (
        <nav className="border-t border-border px-5 py-3 md:hidden">
          {[...producto.secciones, { href: "/garaje", texto: "Mi garaje" }].map((s) => (
            <Link
              key={s.href}
              href={s.href}
              onClick={() => setAbierto(false)}
              className={`block rounded-xl px-4 py-3 ${ruta === s.href ? "bg-card text-foreground" : "text-muted"}`}
            >
              {s.texto}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
