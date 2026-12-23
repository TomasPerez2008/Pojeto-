"use client";
import { useCallback, useEffect, useState } from "react";
import { medir } from "@/components/Extras";

type Cita = {
  id: number;
  nombre: string;
  celular: string;
  servicio: string;
  carro: string;
  placa: string | null;
  fecha: string;
  franja: string;
  notas: string | null;
  estado: string;
};

const ESTADOS: Record<string, { texto: string; color: string }> = {
  pendiente: { texto: "Nueva", color: "bg-yellow-500/15 text-yellow-300" },
  confirmada: { texto: "Confirmada", color: "bg-blue-500/15 text-blue-300" },
  lista: { texto: "Lista", color: "bg-green-500/15 text-green-300" },
  cancelada: { texto: "Cancelada", color: "bg-neutral-500/15 text-neutral-400" },
};

const FILTROS = [
  { id: "pendiente", texto: "Nuevas" },
  { id: "confirmada", texto: "Confirmadas" },
  { id: "todas", texto: "Todas" },
];

function fechaBonita(f: string) {
  const [a, m, d] = f.split("-").map(Number);
  const t = new Date(a, m - 1, d).toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long" });
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// Convierte "300 123 4567" en "573001234567" (Colombia) para el link de WhatsApp.
function numeroWhatsApp(celular: string) {
  const d = celular.replace(/\D/g, "");
  if (d.length === 10 && d.startsWith("3")) return `57${d}`;
  return d;
}

function mensaje(c: Cita, tipo: "confirmar" | "lista") {
  const nombre = c.nombre.split(" ")[0];
  if (tipo === "lista") {
    return `Hola ${nombre} 👋 Te escribimos de Pojeto Detailing. ¡Tu ${c.carro} ya está listo! ✨ Puedes pasar a recogerlo cuando quieras. ¡Gracias por confiar en nosotros!`;
  }
  return `Hola ${nombre} 👋 Te escribimos de Pojeto Detailing. Te confirmamos tu cita de ${c.servicio} para tu ${c.carro} el ${fechaBonita(c.fecha)} en la ${c.franja.toLowerCase()}. 🚗✨ Si necesitas cambiar algo, respóndenos por aquí.`;
}

function abrirWhatsApp(c: Cita, tipo: "confirmar" | "lista") {
  const url = `https://wa.me/${numeroWhatsApp(c.celular)}?text=${encodeURIComponent(mensaje(c, tipo))}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

type Resultado = { estado: "sin-sesion" | "sin-acceso" | "listo" | "error"; citas?: Cita[]; correo?: string };

// Pide las citas al servidor (sin tocar la pantalla; la pantalla se actualiza con aplicar()).
async function obtenerCitas(): Promise<Resultado> {
  try {
    const r = await fetch("/api/admin/citas", { cache: "no-store" });
    if (r.status === 401) return { estado: "sin-sesion" };
    if (r.status === 403) {
      const yo = await fetch("/api/yo", { cache: "no-store" }).then((x) => x.json());
      return { estado: "sin-acceso", correo: yo.usuario?.email || "" };
    }
    if (!r.ok) return { estado: "error" };
    const j = await r.json();
    return { estado: "listo", citas: j.citas || [] };
  } catch {
    return { estado: "error" };
  }
}

export default function Panel() {
  const [estado, setEstado] = useState<"cargando" | "sin-sesion" | "sin-acceso" | "listo" | "error">("cargando");
  const [citas, setCitas] = useState<Cita[]>([]);
  const [filtro, setFiltro] = useState("pendiente");
  const [correo, setCorreo] = useState("");

  const aplicar = useCallback((r: Resultado) => {
    if (r.citas) setCitas(r.citas);
    if (r.correo !== undefined) setCorreo(r.correo);
    setEstado(r.estado);
  }, []);

  const cargar = useCallback(() => obtenerCitas().then(aplicar), [aplicar]);

  useEffect(() => {
    let vivo = true;
    obtenerCitas().then((r) => vivo && aplicar(r));
    return () => {
      vivo = false;
    };
  }, [aplicar]);

  async function cambiar(c: Cita, nuevo: string) {
    setCitas((lista) => lista.map((x) => (x.id === c.id ? { ...x, estado: nuevo } : x)));
    const r = await fetch("/api/admin/estado", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: c.id, estado: nuevo }),
    }).catch(() => null);
    if (!r?.ok) {
      setCitas((lista) => lista.map((x) => (x.id === c.id ? { ...x, estado: c.estado } : x)));
      alert("No se pudo guardar el cambio. Intenta de nuevo.");
      return;
    }
    medir("cita_cambio_estado", { estado: nuevo });
  }

  if (estado === "cargando") return <p className="text-muted">Cargando…</p>;

  if (estado === "sin-sesion") {
    return (
      <div className="flex flex-col items-center gap-5 rounded-2xl border border-border bg-card px-6 py-14 text-center">
        <h2 className="text-2xl font-bold">Entra para ver las citas</h2>
        <p className="max-w-md text-muted">Escribe tu correo y te llega un código de 6 números para entrar. Sin contraseñas.</p>
        <a href="/api/login?metodo=correo&ir=admin" className="boton-rojo px-8 py-4">
          ✉️ Entrar con mi correo
        </a>
        <a href="/api/login?ir=admin" className="text-sm text-muted underline">
          o entrar con Google
        </a>
      </div>
    );
  }

  if (estado === "sin-acceso") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card px-6 py-12 text-center">
        <h2 className="text-xl font-bold">Esta cuenta no tiene acceso</h2>
        <p className="text-muted">Entraste como {correo || "otra cuenta"}. Este panel es solo para Pojeto.</p>
        <a href="/api/logout" className="boton-borde px-6 py-2.5">
          Salir y entrar con otro correo
        </a>
      </div>
    );
  }

  if (estado === "error") return <p className="rounded-xl border border-rojo bg-rojo/10 px-4 py-3 font-semibold">No se pudieron cargar las citas. Recarga la página.</p>;

  const visibles = filtro === "todas" ? citas : citas.filter((c) => c.estado === filtro);
  const nuevas = citas.filter((c) => c.estado === "pendiente").length;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {FILTROS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFiltro(f.id)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${filtro === f.id ? "bg-rojo text-white" : "border border-border text-muted hover:text-white"}`}
            >
              {f.texto}
              {f.id === "pendiente" && nuevas > 0 ? ` (${nuevas})` : ""}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button onClick={() => cargar()} className="boton-borde px-4 py-2 text-sm">
            ↻ Actualizar
          </button>
          <a href="/api/logout" className="boton-borde px-4 py-2 text-sm">
            Salir
          </a>
        </div>
      </div>

      {visibles.length === 0 && (
        <div className="rounded-2xl border border-border bg-card px-6 py-12 text-center text-muted">
          {filtro === "pendiente" ? "No hay citas nuevas. ¡Todo al día! ✅" : "No hay citas aquí todavía."}
        </div>
      )}

      <ul className="flex flex-col gap-4">
        {visibles.map((c) => {
          const e = ESTADOS[c.estado] || ESTADOS.pendiente;
          return (
            <li key={c.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-lg font-bold">🚗 {c.nombre}</p>
                  <p className="text-muted">
                    {c.servicio} · {c.carro}
                    {c.placa ? ` · ${c.placa}` : ""}
                  </p>
                  <p className="mt-1">
                    📅 {fechaBonita(c.fecha)} · {c.franja.toLowerCase()}
                  </p>
                  <p className="mt-1 text-sm text-muted">📱 {c.celular}</p>
                  {c.notas && <p className="mt-2 text-sm text-muted">📝 {c.notas}</p>}
                </div>
                <span className={`rounded-full px-3 py-1 text-sm font-semibold ${e.color}`}>{e.texto}</span>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {c.estado === "pendiente" && (
                  <button
                    onClick={() => {
                      abrirWhatsApp(c, "confirmar");
                      cambiar(c, "confirmada");
                    }}
                    className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-black transition hover:brightness-110"
                  >
                    ✅ Confirmar por WhatsApp
                  </button>
                )}
                {c.estado === "confirmada" && (
                  <button
                    onClick={() => {
                      abrirWhatsApp(c, "lista");
                      cambiar(c, "lista");
                    }}
                    className="flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 font-semibold text-black transition hover:brightness-110"
                  >
                    ✨ Avisar que está listo
                  </button>
                )}
                {c.estado !== "pendiente" && c.estado !== "cancelada" && (
                  <button onClick={() => abrirWhatsApp(c, c.estado === "lista" ? "lista" : "confirmar")} className="boton-borde px-4 py-2 text-sm">
                    💬 Abrir chat
                  </button>
                )}
                {c.estado !== "cancelada" && c.estado !== "lista" && (
                  <button
                    onClick={() => {
                      if (confirm(`¿Cancelar la cita de ${c.nombre}?`)) cambiar(c, "cancelada");
                    }}
                    className="px-3 py-2 text-sm text-muted underline hover:text-white"
                  >
                    Cancelar
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
