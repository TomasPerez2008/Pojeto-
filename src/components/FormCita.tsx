"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from "react";
import { producto } from "@/content/producto";
import { medir } from "@/components/Extras";

type Estado = "llenando" | "enviando" | "listo" | "respaldo";

function manana() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

const campo = "w-full rounded-xl border border-border bg-background px-4 py-3 text-foreground outline-none transition focus:border-rojo";

export default function FormCita() {
  // Si llega desde un servicio (?servicio=rines), lo deja escogido
  const busqueda = useSyncExternalStore(
    () => () => {},
    () => window.location.search,
    () => "",
  );
  const desdeEnlace = producto.servicios.find((x) => x.id === new URLSearchParams(busqueda).get("servicio"))?.titulo;
  const [elegido, setServicio] = useState<string | null>(null);
  const servicio = elegido ?? desdeEnlace ?? producto.servicios[0].titulo;
  const fechaRef = useRef<HTMLInputElement>(null);
  const [franja, setFranja] = useState("Mañana");
  const [estado, setEstado] = useState<Estado>("llenando");
  const [error, setError] = useState("");
  const [resumen, setResumen] = useState("");
  const [copiado, setCopiado] = useState(false);

  // La fecha mínima es mañana (se calcula en el navegador)
  useEffect(() => {
    if (fechaRef.current) fechaRef.current.min = manana();
  }, []);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const f = new FormData(e.currentTarget);
    const datos = {
      nombre: String(f.get("nombre") || "").trim(),
      celular: String(f.get("celular") || "").trim(),
      servicio,
      carro: String(f.get("carro") || "").trim(),
      placa: String(f.get("placa") || "").trim(),
      fecha: String(f.get("fecha") || ""),
      franja,
      notas: String(f.get("notas") || "").trim(),
    };
    if (datos.nombre.length < 2) return setError("Escribe tu nombre.");
    if (!/^[0-9 +()-]{7,20}$/.test(datos.celular)) return setError("Revisa tu número de celular.");
    if (datos.carro.length < 2) return setError("Cuéntanos qué carro tienes (marca y modelo).");
    if (!datos.fecha) return setError("Escoge una fecha.");

    setResumen(
      `Hola Pojeto, quiero agendar una cita.\nServicio: ${datos.servicio}\nCarro: ${datos.carro}${datos.placa ? ` (${datos.placa})` : ""}\nFecha: ${datos.fecha} en la ${datos.franja.toLowerCase()}\nNombre: ${datos.nombre}${datos.notas ? `\nNotas: ${datos.notas}` : ""}`,
    );
    setEstado("enviando");
    medir("cita_enviada", { servicio: datos.servicio, franja: datos.franja });
    try {
      const r = await fetch("/api/citas", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(datos) });
      if (r.ok) {
        setEstado("listo");
        medir("cita_guardada", { servicio: datos.servicio });
        return;
      }
      const j = await r.json().catch(() => ({}));
      if (r.status === 400 && j.error) {
        setEstado("llenando");
        return setError(j.error);
      }
      setEstado("respaldo");
    } catch {
      setEstado("respaldo");
    }
  }

  async function copiar() {
    await navigator.clipboard.writeText(resumen).catch(() => {});
    setCopiado(true);
  }

  if (estado === "listo") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card px-6 py-12 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rojo text-3xl text-white">✓</span>
        <h2 className="text-2xl font-bold">¡Cita recibida!</h2>
        <p className="max-w-md text-muted">Te escribimos por WhatsApp para confirmar el día y la hora, y cotizarte gratis.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="/garaje" className="boton-rojo px-6 py-3">
            Ver en Mi garaje
          </a>
          <a href={producto.whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toque_whatsapp" data-lugar="cita_lista" className="boton-borde px-6 py-3">
            ¿Afán? Escríbenos por WhatsApp
          </a>
        </div>
      </div>
    );
  }

  if (estado === "respaldo") {
    return (
      <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-7">
        <h2 className="text-2xl font-bold">Envíanos tu cita por WhatsApp</h2>
        <p className="text-muted">No pudimos guardarla en este momento. Copia este mensaje y envíalo por WhatsApp; te respondemos enseguida.</p>
        <pre className="whitespace-pre-wrap rounded-xl border border-border bg-background p-4 text-sm">{resumen}</pre>
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={copiar} className="boton-borde px-6 py-3">
            {copiado ? "¡Copiado!" : "Copiar mensaje"}
          </button>
          <a href={producto.whatsapp} target="_blank" rel="noopener noreferrer" data-evento="toque_whatsapp" data-lugar="cita_respaldo" className="boton-rojo px-6 py-3">
            Abrir WhatsApp
          </a>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={enviar} className="flex flex-col gap-6 rounded-2xl border border-border bg-card p-6 md:p-8" noValidate>
      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-lg font-semibold">1. ¿Qué servicio quieres?</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {producto.servicios.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setServicio(s.titulo)}
              aria-pressed={servicio === s.titulo}
              className={`rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${servicio === s.titulo ? "border-rojo bg-rojo/10" : "border-border hover:border-foreground"}`}
            >
              {s.titulo}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-lg font-semibold">2. Tu carro</legend>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Marca y modelo
          <input name="carro" required maxLength={80} placeholder="Ej: Mazda CX-5 2022" className={campo} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Placa <span className="font-normal text-muted">(opcional)</span>
          <input name="placa" maxLength={10} placeholder="Ej: ABC123" className={`${campo} uppercase`} />
        </label>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-lg font-semibold">3. ¿Cuándo te sirve?</legend>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Fecha
          <input ref={fechaRef} name="fecha" type="date" required className={campo} />
        </label>
        <div className="flex flex-col gap-2 text-sm font-semibold">
          Franja
          <div className="grid grid-cols-2 gap-2">
            {["Mañana", "Tarde"].map((x) => (
              <button
                key={x}
                type="button"
                onClick={() => setFranja(x)}
                aria-pressed={franja === x}
                className={`rounded-xl border px-4 py-3 transition ${franja === x ? "border-rojo bg-rojo/10" : "border-border hover:border-foreground"}`}
              >
                {x}
              </button>
            ))}
          </div>
        </div>
      </fieldset>

      <fieldset className="grid gap-4 sm:grid-cols-2">
        <legend className="mb-3 text-lg font-semibold">4. Tus datos</legend>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Nombre
          <input name="nombre" required maxLength={80} autoComplete="given-name" placeholder="¿Cómo te llamas?" className={campo} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold">
          Celular (WhatsApp)
          <input name="celular" required inputMode="tel" maxLength={20} autoComplete="tel" placeholder="Ej: 300 123 4567" className={campo} />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold sm:col-span-2">
          Algo más que debamos saber <span className="font-normal text-muted">(opcional)</span>
          <textarea name="notas" rows={3} maxLength={400} placeholder="Ej: tiene un rayón en la puerta" className={campo} />
        </label>
      </fieldset>

      {error && <p className="rounded-xl border border-rojo bg-rojo/10 px-4 py-3 text-sm font-semibold">{error}</p>}

      <p className="text-xs text-muted">
        Usamos tu nombre y celular solo para confirmar tu cita por WhatsApp.{" "}
        <a href="/api/login" data-evento="toque_login" data-lugar="agendar" className="font-semibold text-foreground underline">
          Entra con Google
        </a>{" "}
        si quieres ver tus citas en Mi garaje.
      </p>
      <button type="submit" disabled={estado === "enviando"} className="boton-rojo px-8 py-4 text-lg disabled:opacity-60">
        {estado === "enviando" ? "Enviando…" : "Pedir mi cita"}
      </button>
    </form>
  );
}
