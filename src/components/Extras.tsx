"use client";
import { useEffect } from "react";
import { producto } from "@/content/producto";

type PostHog = { init: (t: string, o: object) => void; register: (p: object) => void; capture: (e: string, p?: object) => void };
declare global {
  interface Window {
    posthog?: PostHog;
  }
}

// Envía un evento a PostHog (nunca datos personales: solo qué se tocó).
export function medir(evento: string, props: Record<string, string> = {}) {
  window.posthog?.capture?.(evento, { sitio: "pojeto", ...props });
}

function cargarScript(src: string, alCargar?: () => void) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const s = document.createElement("script");
  s.src = src;
  s.async = true;
  if (alCargar) s.onload = alCargar;
  document.body.appendChild(s);
}

export default function Extras() {
  useEffect(() => {
    // Métricas (PostHog)
    cargarScript("https://us-assets.i.posthog.com/static/array.js", () => {
      window.posthog?.init(producto.posthogToken, {
        api_host: "https://us.i.posthog.com",
        person_profiles: "identified_only",
        disable_session_recording: true,
        capture_pageview: "history_change",
        autocapture: false,
      });
      window.posthog?.register({ sitio: "pojeto" });
    });
    const alTocar = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-evento]");
      if (!el) return;
      const props: Record<string, string> = {};
      if (el.dataset.lugar) props.lugar = el.dataset.lugar;
      if (el.dataset.servicio) props.servicio = el.dataset.servicio;
      medir(el.dataset.evento as string, props);
    };
    document.addEventListener("click", alTocar);

    // Asistente de voz (ElevenLabs)
    if (!document.querySelector("elevenlabs-convai")) {
      const w = document.createElement("elevenlabs-convai");
      w.setAttribute("agent-id", producto.agenteVoz);
      w.setAttribute("action-text", "Hablar con Pojeto");
      w.setAttribute("start-call-text", "Empezar");
      w.setAttribute("end-call-text", "Colgar");
      w.addEventListener("click", () => medir("asistente_voz_abierto"), { once: true });
      document.body.appendChild(w);
    }
    cargarScript("https://unpkg.com/@elevenlabs/convai-widget-embed");

    return () => document.removeEventListener("click", alTocar);
  }, []);

  return (
    <a
      href={producto.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escríbenos por WhatsApp"
      data-evento="toque_whatsapp"
      data-lugar="flotante"
      className="fixed bottom-5 left-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl transition hover:scale-110"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.2-.2z" />
      </svg>
    </a>
  );
}
