import type { Metadata } from "next";
import { producto } from "@/content/producto";
import Galeria from "@/components/Galeria";
import { LlamadoFinal, Portadilla } from "@/components/ui";

export const metadata: Metadata = { title: "Trabajos" };

export default function Trabajos() {
  return (
    <>
      <Portadilla
        etiqueta="Trabajos reales"
        titulo="Carros que ya pasaron por Pojeto"
        texto="Fotos de trabajos de verdad: rines, protección y pintura. Mira más en nuestro Instagram."
      />
      <section className="mx-auto w-full max-w-6xl px-5 py-16">
        {producto.conFotos ? (
          <Galeria />
        ) : (
          <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-card px-6 py-14 text-center">
            <h2 className="text-2xl font-bold">Muy pronto, la galería completa aquí</h2>
            <p className="max-w-xl text-muted">Mientras tanto, mira los trabajos más recientes en nuestro Instagram.</p>
            <a href={producto.instagram} target="_blank" rel="noopener noreferrer" data-evento="toque_instagram" data-lugar="trabajos" className="boton-rojo px-8 py-4">
              Ver @pojeto_detailing
            </a>
          </div>
        )}
      </section>
      <LlamadoFinal />
    </>
  );
}
