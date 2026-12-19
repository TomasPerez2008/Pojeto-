import type { Metadata } from "next";
import FormCita from "@/components/FormCita";
import { Portadilla } from "@/components/ui";

export const metadata: Metadata = { title: "Agendar cita" };

export default function Agendar() {
  return (
    <>
      <Portadilla
        etiqueta="Agendar"
        titulo="Pide tu cita en un minuto"
        texto="Cuéntanos qué necesita tu carro y qué día te sirve. Te escribimos por WhatsApp para confirmar y cotizar gratis."
      />
      <section className="mx-auto w-full max-w-3xl px-5 py-14">
        <FormCita />
      </section>
    </>
  );
}
