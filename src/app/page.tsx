/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { producto } from "@/content/producto";
import Aparecer from "@/components/Aparecer";
import { BotonCita, LlamadoFinal, Titulo } from "@/components/ui";

export default function Inicio() {
  const destacados = producto.servicios.slice(0, 3);
  return (
    <>
      {/* Portada */}
      <section className="relative overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-rojo opacity-15 blur-3xl" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-muted">
              📍 {producto.ciudad}
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Tu carro como nuevo, <span className="texto-brillo">protegido</span> y brillando
            </h1>
            <p className="max-w-xl text-lg text-muted">{producto.subtitulo}</p>
            <div className="flex flex-wrap items-center gap-3">
              <BotonCita grande lugar="portada" />
              <Link href="/servicios" className="boton-borde px-7 py-4">
                Ver servicios
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-rojo opacity-30 blur-3xl" />
            {producto.conFotos ? (
              <img
                src={producto.fotoPortada}
                alt="Camioneta con rines restaurados por Pojeto Detailing"
                className="relative aspect-[4/3] w-full rounded-[1.75rem] border border-border object-cover shadow-2xl"
              />
            ) : (
              <div className="carbono relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-border shadow-2xl">
                <span className="text-5xl font-black tracking-widest md:text-6xl">POJETO</span>
                <span className="h-2 w-2 rounded-full bg-rojo" />
                <span className="text-xs uppercase tracking-[0.4em] text-muted">{producto.lema}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Franja de productos */}
      <section className="overflow-hidden border-y border-border bg-card py-5" aria-label="Productos con los que trabajamos">
        <div className="franja flex w-max gap-14 whitespace-nowrap text-lg font-semibold uppercase tracking-[0.3em] text-muted">
          {[...producto.productos, ...producto.productos, ...producto.productos, ...producto.productos].map((p, i) => (
            <span key={i} className="flex items-center gap-14">
              {p} <span className="h-1.5 w-1.5 rounded-full bg-rojo" />
            </span>
          ))}
        </div>
      </section>

      {/* Por qué Pojeto */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <Titulo etiqueta="Por qué Pojeto" titulo="Tu carro en manos que lo cuidan" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {producto.porQue.map((p, i) => (
            <Aparecer key={p.titulo} retraso={i * 100}>
              <div className="h-full rounded-2xl border border-border bg-card p-6">
                <span className="mb-4 block text-3xl font-black text-rojo">0{i + 1}</span>
                <h3 className="mb-2 text-lg font-semibold">{p.titulo}</h3>
                <p className="text-muted">{p.texto}</p>
              </div>
            </Aparecer>
          ))}
        </div>
      </section>

      {/* Servicios destacados */}
      <section className="mx-auto w-full max-w-6xl px-5 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Titulo etiqueta="Servicios" titulo="Lo más pedido" />
          <Link href="/servicios" className="mb-10 text-sm font-semibold text-muted hover:text-foreground">
            Ver todos los servicios →
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {destacados.map((s, i) => (
            <Aparecer key={s.id} retraso={i * 120}>
              <Link href={`/servicios#${s.id}`} className="group block h-full overflow-hidden rounded-2xl border border-border bg-card transition hover:border-rojo">
                {producto.conFotos && (
                  <div className="h-48 overflow-hidden">
                    <img src={s.foto} alt={s.titulo} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{s.titulo}</h3>
                  <p className="text-muted">{s.texto}</p>
                </div>
              </Link>
            </Aparecer>
          ))}
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20">
        <Titulo etiqueta="Cómo funciona" titulo="Tu cita en 3 pasos" />
        <div className="grid gap-5 md:grid-cols-3">
          {producto.pasos.map((paso, i) => (
            <Aparecer key={paso.titulo} retraso={i * 120}>
              <div className="relative h-full rounded-2xl border border-border bg-card p-7">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full bg-rojo text-lg font-bold text-white">{i + 1}</span>
                <h3 className="mb-2 text-xl font-semibold">{paso.titulo}</h3>
                <p className="text-muted">{paso.texto}</p>
              </div>
            </Aparecer>
          ))}
        </div>
      </section>

      <LlamadoFinal />
    </>
  );
}
