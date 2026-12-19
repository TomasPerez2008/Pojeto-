/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { producto } from "@/content/producto";
import Aparecer from "@/components/Aparecer";
import { BotonCita, LlamadoFinal, Portadilla, Titulo } from "@/components/ui";

export const metadata: Metadata = { title: "Servicios" };

export default function Servicios() {
  return (
    <>
      <Portadilla
        etiqueta="Servicios"
        titulo="Todo lo que tu carro necesita para verse como nuevo"
        texto="Protección, brillo, rines e interior. Escoge un servicio y pide tu cita, o escríbenos y te recomendamos el mejor para tu carro."
      />

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-5 py-16 md:grid-cols-2">
        {producto.servicios.map((s, i) => (
          <Aparecer key={s.id} retraso={(i % 2) * 120}>
            <article id={s.id} className="flex h-full scroll-mt-24 flex-col overflow-hidden rounded-2xl border border-border bg-card">
              {producto.conFotos && (
                <div className="h-52 overflow-hidden">
                  <img src={s.foto} alt={s.titulo} className="h-full w-full object-cover" />
                </div>
              )}
              <div className="flex flex-1 flex-col gap-4 p-7">
                <div>
                  <h2 className="mb-2 text-2xl font-bold">{s.titulo}</h2>
                  <p className="text-muted">{s.texto}</p>
                </div>
                <ul className="flex flex-col gap-2">
                  {s.incluye.map((x) => (
                    <li key={x} className="flex items-start gap-3">
                      <span className="mt-1 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-rojo text-xs text-white">✓</span>
                      <span>{x}</span>
                    </li>
                  ))}
                </ul>
                <p className="rounded-xl border border-border px-4 py-3 text-sm text-muted">
                  <b className="text-foreground">Ideal para: </b>
                  {s.ideal}
                </p>
                <div className="mt-auto pt-2">
                  <BotonCita lugar="servicios" servicio={s.id} />
                </div>
              </div>
            </article>
          </Aparecer>
        ))}
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-12">
        <Titulo etiqueta="Nuestro proceso" titulo="Así cuidamos tu carro" texto="El mismo cuidado en cada servicio, de principio a fin." />
        <ol className="grid gap-5 md:grid-cols-4">
          {producto.proceso.map((p, i) => (
            <Aparecer key={p.titulo} retraso={i * 100}>
              <li className="h-full rounded-2xl border border-border bg-card p-6">
                <span className="mb-3 block text-sm font-bold uppercase tracking-[0.25em] text-rojo">Paso {i + 1}</span>
                <h3 className="mb-2 text-lg font-semibold">{p.titulo}</h3>
                <p className="text-muted">{p.texto}</p>
              </li>
            </Aparecer>
          ))}
        </ol>
      </section>

      <LlamadoFinal />
    </>
  );
}
