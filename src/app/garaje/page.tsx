import type { Metadata } from "next";
import Garaje from "@/components/Garaje";
import { Portadilla } from "@/components/ui";

export const metadata: Metadata = { title: "Mi garaje" };

export default function MiGaraje() {
  return (
    <>
      <Portadilla etiqueta="Mi garaje" titulo="Tus citas, en un solo lugar" texto="Entra con Google o con tu correo para ver las citas que has pedido y cómo va cada una." />
      <section className="mx-auto w-full max-w-4xl px-5 py-14">
        <Garaje />
      </section>
    </>
  );
}
