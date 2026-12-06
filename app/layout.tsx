import "./globals.css";
import type { Metadata } from "next";
import { Jost } from "next/font/google";
import Navbar from "../components/Navbar";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Petly | Un hogar comienza con una huellita",
  description: "Plataforma web de adopción responsable de perros y gatos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={jost.variable}>
      <body className="flex min-h-screen flex-col bg-papel font-sans text-tinta antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>

        <footer className="bg-tinta text-crema">
          <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-4xl font-medium tracking-tight text-papel">
                petly <span aria-hidden="true">🐾</span>
              </p>
              <p className="mt-2 text-lg">Un hogar comienza con una huellita.</p>
            </div>
            <div className="text-sm text-menta md:text-right">
              <p>
                <a
                  href="mailto:contacto@petly.mx"
                  className="underline underline-offset-4 hover:text-sol"
                >
                  contacto@petly.mx
                </a>
              </p>
              <p className="mt-1">Izúcar de Matamoros, Puebla</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}