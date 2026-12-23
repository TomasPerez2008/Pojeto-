// Guarda una cita en Supabase. Las llaves viven en Vercel (variables de entorno), nunca en el código.
import { usuarioActual } from "@/lib/sesion";

const SERVICIOS = ["Cerámico", "Porcelanizado 3M", "Liquid Cristal Technology", "Corrección de pintura", "Rines", "Interior y limpieza"];

function texto(v: unknown, max: number) {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  const url = process.env.SUPABASE_URL;
  const llave = process.env.SUPABASE_KEY;
  if (!url || !llave) return Response.json({ error: "Reservas no disponibles por ahora" }, { status: 503 });

  const b = await request.json().catch(() => null);
  if (!b || typeof b !== "object") return Response.json({ error: "Datos inválidos" }, { status: 400 });

  const nombre = texto(b.nombre, 80);
  const celular = texto(b.celular, 20);
  const servicio = texto(b.servicio, 60);
  const carro = texto(b.carro, 80);
  const placa = texto(b.placa, 10);
  const fecha = texto(b.fecha, 10);
  const franja = texto(b.franja, 10);
  const notas = texto(b.notas, 400);

  if (nombre.length < 2) return Response.json({ error: "Escribe tu nombre." }, { status: 400 });
  if (!/^[0-9 +()-]{7,20}$/.test(celular)) return Response.json({ error: "Revisa tu número de celular." }, { status: 400 });
  if (!SERVICIOS.includes(servicio)) return Response.json({ error: "Escoge un servicio." }, { status: 400 });
  if (carro.length < 2) return Response.json({ error: "Cuéntanos qué carro tienes." }, { status: 400 });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return Response.json({ error: "Escoge una fecha." }, { status: 400 });
  if (franja !== "Mañana" && franja !== "Tarde") return Response.json({ error: "Escoge mañana o tarde." }, { status: 400 });

  const usuario = await usuarioActual();
  const r = await fetch(`${url}/rest/v1/rpc/pojeto_crear_cita`, {
    method: "POST",
    headers: { apikey: llave, Authorization: `Bearer ${llave}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      p_nombre: nombre,
      p_celular: celular,
      p_servicio: servicio,
      p_carro: carro,
      p_placa: placa,
      p_fecha: fecha,
      p_franja: franja,
      p_notas: notas,
      // Si la persona entró con Google, la cita queda en su "Mi garaje"
      p_email: usuario?.email ?? null,
      p_clave: usuario ? (process.env.POJETO_DB_KEY ?? null) : null,
    }),
  });
  if (!r.ok) {
    const detalle = await r.text().catch(() => "");
    if (detalle.includes("fecha fuera de rango")) return Response.json({ error: "Escoge una fecha entre mañana y los próximos 4 meses." }, { status: 400 });
    return Response.json({ error: "No se pudo guardar la cita" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
