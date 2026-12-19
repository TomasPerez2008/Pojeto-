import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { producto } from "@/content/producto";
import Encabezado from "@/components/Encabezado";
import Extras from "@/components/Extras";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: { default: `${producto.nombre} · Detallado y protección de carros en Bogotá`, template: `%s · ${producto.nombre}` },
  description: producto.subtitulo,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${poppins.variable} h-full antialiased`}>
      <body className="carbono flex min-h-full flex-col">
        <Encabezado />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-border">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
            <span>
              © 2026 {producto.nombre} · {producto.ciudad} ·{" "}
              <a href={producto.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
                @pojeto_detailing
              </a>
            </span>
            <span>Hecho en NEXT</span>
          </div>
        </footer>
        <Extras />
      </body>
    </html>
  );
}
