/* eslint-disable @next/next/no-img-element */
import { producto } from "@/content/producto";

const rojo = producto.colores.secundario;

function BotonCita({ grande = false }: { grande?: boolean }) {
  return (
    <a
      href={producto.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold text-white shadow-lg transition hover:scale-[1.03] ${
        grande ? "px-8 py-4 text-lg" : "px-5 py-2.5 text-sm"
      }`}
      style={{ background: rojo, boxShadow: `0 12px 30px -12px ${rojo}` }}
    >
      {producto.botonPrincipal}
    </a>
  );
}

export default function Home() {
  return (
    <div className="carbono relative flex min-h-screen flex-col overflow-hidden">
      <header className="sticky top-0 z-20 border-b border-border bg-[#0b0b0b]/85 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-3">
          <a href="#" className="flex items-center gap-3">
            {producto.conFotos ? (
              <img src="/fotos/logo.webp" alt="Logo de Pojeto Detailing" className="h-11 w-11 rounded-full" />
            ) : (
              <span className="carbono flex h-11 w-11 items-center justify-center rounded-full border border-border text-[10px] font-black">P<span style={{ color: rojo }}>•</span></span>
            )}
            <span className="leading-tight">
              <span className="block text-lg font-extrabold tracking-wide">POJETO</span>
              <span className="hidden text-[10px] uppercase tracking-[0.3em] text-muted sm:block">{producto.lema}</span>
            </span>
          </a>
          <nav className="hidden items-center gap-7 text-sm text-muted md:flex">
            <a href="#servicios" className="hover:text-foreground">Servicios</a>
            <a href={producto.conFotos ? "#trabajos" : producto.instagram} className="hover:text-foreground">Trabajos</a>
            <a href="#como-funciona" className="hover:text-foreground">Cómo funciona</a>
            <a href="#preguntas" className="hover:text-foreground">Preguntas</a>
          </nav>
          <BotonCita />
        </div>
      </header>

      <main className="flex-1">
        {/* Portada */}
        <section className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full border border-border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.25em] text-muted">
              📍 {producto.ciudad}
            </span>
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Tu carro como nuevo, <span style={{ color: rojo }}>protegido</span> y brillando
            </h1>
            <p className="max-w-xl text-lg text-muted">{producto.subtitulo}</p>
            <div className="flex flex-wrap items-center gap-4">
              <BotonCita grande />
              <a href={producto.conFotos ? "#trabajos" : producto.instagram} className="rounded-full border border-border px-7 py-4 font-semibold transition hover:border-foreground">
                Ver trabajos
              </a>
            </div>
            <p className="text-sm text-muted">Cerámico · Porcelanizado 3M · Liquid Cristal Technology</p>
          </div>
          <div className="relative">
            <div className="absolute -inset-6 rounded-[2rem] opacity-40 blur-3xl" style={{ background: rojo }} />
            {producto.conFotos ? (
              <img
                src={producto.fotoPortada}
                alt="Camioneta con rines restaurados por Pojeto Detailing"
                className="relative aspect-[4/3] w-full rounded-[1.75rem] border border-border object-cover shadow-2xl"
              />
            ) : (
              <div className="carbono relative flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 rounded-[1.75rem] border border-border shadow-2xl">
                <span className="text-5xl font-black tracking-widest md:text-6xl">POJETO</span>
                <span className="h-2 w-2 rounded-full" style={{ background: rojo }} />
                <span className="text-xs uppercase tracking-[0.4em] text-muted">{producto.lema}</span>
              </div>
            )}
          </div>
        </section>

        {/* Servicios */}
        <section id="servicios" className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em]" style={{ color: rojo }}>Servicios</p>
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Lo que hacemos por tu carro</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {producto.servicios.map((s) => (
              <article key={s.titulo} className="group overflow-hidden rounded-2xl border border-border bg-card">
                {producto.conFotos && (
                  <div className="h-44 overflow-hidden">
                    <img src={s.foto} alt={s.titulo} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  </div>
                )}
                <div className="p-6">
                  <h3 className="mb-2 text-xl font-semibold">{s.titulo}</h3>
                  <p className="text-muted">{s.texto}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Trabajos */}
        {producto.conFotos && (
        <section id="trabajos" className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em]" style={{ color: rojo }}>Trabajos reales</p>
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Carros que ya pasaron por Pojeto</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {producto.galeria.map((g) => (
              <figure key={g.foto + g.texto} className="relative overflow-hidden rounded-2xl border border-border">
                <img src={g.foto} alt={g.texto} className="aspect-square w-full object-cover" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-4 pt-10 text-sm font-semibold">
                  {g.texto}
                </figcaption>
              </figure>
            ))}
          </div>
          <a href={producto.instagram} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm font-semibold text-muted hover:text-foreground">
            Mira más en Instagram → @pojeto_detailing
          </a>
        </section>
        )}

        {/* Cómo funciona */}
        <section id="como-funciona" className="mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-16">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em]" style={{ color: rojo }}>Cómo funciona</p>
          <h2 className="mb-10 text-3xl font-bold md:text-4xl">Tu cita en 3 pasos</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {producto.pasos.map((paso, i) => (
              <div key={paso.titulo} className="rounded-2xl border border-border bg-card p-7">
                <span className="mb-5 flex h-11 w-11 items-center justify-center rounded-full text-lg font-bold text-white" style={{ background: rojo }}>
                  {i + 1}
                </span>
                <h3 className="mb-2 text-xl font-semibold">{paso.titulo}</h3>
                <p className="text-muted">{paso.texto}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Preguntas */}
        <section id="preguntas" className="mx-auto w-full max-w-3xl scroll-mt-24 px-5 py-16">
          <p className="mb-2 text-sm font-bold uppercase tracking-[0.25em]" style={{ color: rojo }}>Preguntas frecuentes</p>
          <h2 className="mb-8 text-3xl font-bold md:text-4xl">Resolvemos tus dudas</h2>
          <div className="flex flex-col gap-3">
            {producto.preguntas.map((q) => (
              <details key={q.p} className="group rounded-2xl border border-border bg-card p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between font-semibold">
                  {q.p}
                  <span className="ml-4 text-xl transition group-open:rotate-45" style={{ color: rojo }}>+</span>
                </summary>
                <p className="mt-3 text-muted">{q.r}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Llamado final */}
        <section className="mx-auto w-full max-w-6xl px-5 pb-20">
          <div className="flex flex-col items-center gap-5 rounded-[2rem] border border-border bg-card px-6 py-14 text-center">
            <h2 className="text-3xl font-bold md:text-4xl">¿Listo para que tu carro brille?</h2>
            <p className="max-w-xl text-muted">Escríbenos con fotos de tu carro y te cotizamos gratis.</p>
            <BotonCita grande />
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {producto.nombre} · {producto.ciudad}</span>
          <span>Hecho en NEXT</span>
        </div>
      </footer>

      {/* Botón flotante de WhatsApp */}
      <a
        href={producto.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Escríbenos por WhatsApp"
        className="fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.2-.2z" />
        </svg>
      </a>
    </div>
  );
}
