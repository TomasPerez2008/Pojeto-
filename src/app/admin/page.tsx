import type { Metadata } from "next";
import Panel from "@/components/Panel";

export const metadata: Metadata = { title: "Panel de citas", robots: { index: false, follow: false } };

export default function Admin() {
  return (
    <section className="mx-auto w-full max-w-4xl px-5 py-12">
      <p className="text-sm font-semibold uppercase tracking-widest text-rojo">Solo para Pojeto</p>
      <h1 className="mt-2 text-3xl font-bold sm:text-4xl">Panel de citas</h1>
      <p className="mt-2 text-muted">Aquí ves las citas que piden en la web y las confirmas por WhatsApp con un toque.</p>
      <div className="mt-8">
        <Panel />
      </div>
    </section>
  );
}
