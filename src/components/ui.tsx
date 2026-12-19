import Link from "next/link";
import { producto } from "@/content/producto";

export function BotonCita({ grande = false, lugar, servicio }: { grande?: boolean; lugar: string; servicio?: string }) {
  return (
    <Link
      href={servicio ? `/agendar?servicio=${servicio}` : "/agendar"}
      data-evento="toque_agendar"
      data-lugar={lugar}
      data-servicio={servicio}
      className={`boton-rojo whitespace-nowrap ${grande ? "px-8 py-4 text-lg" : "px-5 py-2.5 text-sm"}`}
    >
      {producto.botonPrincipal}
    </Link>
  );
}

export function Titulo({ etiqueta, titulo, texto }: { etiqueta: string; titulo: string; texto?: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em] text-rojo">{etiqueta}</p>
      <h2 className="text-3xl font-bold md:text-4xl">{titulo}</h2>
      {texto && <p className="mt-3 text-lg text-muted">{texto}</p>}
    </div>
  );
}

export function Portadilla({ etiqueta, titulo, texto }: { etiqueta: string; titulo: string; texto: string }) {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute -top-40 right-0 h-80 w-80 rounded-full bg-rojo opacity-20 blur-3xl" />
      <div className="relative mx-auto w-full max-w-6xl px-5 py-14 md:py-20">
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-rojo">{etiqueta}</p>
        <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight md:text-5xl">{titulo}</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{texto}</p>
      </div>
    </section>
  );
}

export function LlamadoFinal() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-20">
      <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card px-6 py-14 text-center">
        <div className="absolute inset-x-0 -bottom-24 mx-auto h-48 w-2/3 rounded-full bg-rojo opacity-25 blur-3xl" />
        <div className="relative flex flex-col items-center gap-5">
          <h2 className="text-3xl font-bold md:text-4xl">¿Listo para que tu carro brille?</h2>
          <p className="max-w-xl text-muted">Pide tu cita en un minuto o escríbenos con fotos de tu carro y te cotizamos gratis.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <BotonCita grande lugar="llamado_final" />
            <a href={producto.whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toque_whatsapp" data-lugar="llamado_final" className="boton-borde px-8 py-4 text-lg">
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
