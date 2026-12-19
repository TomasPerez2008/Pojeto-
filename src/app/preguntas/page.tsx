import type { Metadata } from "next";
import { producto } from "@/content/producto";
import { LlamadoFinal, Portadilla } from "@/components/ui";

export const metadata: Metadata = { title: "Preguntas" };

export default function Preguntas() {
  return (
    <>
      <Portadilla
        etiqueta="Preguntas frecuentes"
        titulo="Resolvemos tus dudas"
        texto="Si no encuentras tu respuesta, toca «Hablar con Pojeto» abajo a la derecha o escríbenos por WhatsApp."
      />
      <section className="mx-auto w-full max-w-3xl px-5 py-16">
        <div className="flex flex-col gap-3">
          {producto.preguntas.map((q) => (
            <details key={q.p} className="group rounded-2xl border border-border bg-card p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                {q.p}
                <span className="ml-4 text-xl text-rojo transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted">{q.r}</p>
            </details>
          ))}
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a href={producto.whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toque_whatsapp" data-lugar="preguntas" className="rounded-2xl border border-border bg-card p-6 transition hover:border-rojo">
            <span className="mb-1 block text-sm font-bold uppercase tracking-[0.2em] text-rojo">WhatsApp</span>
            <span className="font-semibold">Escríbenos y cotiza gratis</span>
          </a>
          <a href={producto.instagram} target="_blank" rel="noopener noreferrer" data-evento="toque_instagram" data-lugar="preguntas" className="rounded-2xl border border-border bg-card p-6 transition hover:border-rojo">
            <span className="mb-1 block text-sm font-bold uppercase tracking-[0.2em] text-rojo">Instagram</span>
            <span className="font-semibold">@pojeto_detailing</span>
          </a>
        </div>
      </section>
      <LlamadoFinal />
    </>
  );
}
