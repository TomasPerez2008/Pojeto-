"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { producto } from "@/content/producto";

export default function Galeria() {
  const tipos = ["Todos", ...Array.from(new Set(producto.galeria.map((g) => g.tipo)))];
  const [filtro, setFiltro] = useState("Todos");
  const [grande, setGrande] = useState<string | null>(null);
  const fotos = producto.galeria.filter((g) => filtro === "Todos" || g.tipo === filtro);
  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Filtrar trabajos">
        {tipos.map((t) => (
          <button
            key={t}
            type="button"
            role="tab"
            aria-selected={filtro === t}
            onClick={() => setFiltro(t)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition ${filtro === t ? "bg-rojo text-white" : "border border-border text-muted hover:text-foreground"}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {fotos.map((g) => (
          <button key={g.foto + g.texto} type="button" onClick={() => setGrande(g.foto)} className="group relative overflow-hidden rounded-2xl border border-border text-left">
            <img src={g.foto} alt={g.texto} className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10 text-sm font-semibold">
              <span className="mb-1 block text-xs uppercase tracking-[0.2em] text-rojo">{g.tipo}</span>
              {g.texto}
            </span>
          </button>
        ))}
      </div>
      {grande && (
        <button type="button" aria-label="Cerrar foto" onClick={() => setGrande(null)} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5">
          <img src={grande} alt="" className="max-h-full max-w-full rounded-2xl" />
        </button>
      )}
    </>
  );
}
