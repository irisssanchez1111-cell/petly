"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../lib/supabase";
import type { Mascota } from "../lib/types";
import MascotaCard from "../components/MascotaCard";

const PASOS = [
  {
    titulo: "Explora y elige",
    texto: "Revisa las fichas de perros y gatos disponibles y conoce su carácter.",
    color: "bg-sol",
  },
  {
    titulo: "Completa tu solicitud",
    texto:
      "Entra a la ficha de la mascota que te guste, pulsa «Quiero adoptar» y llena tus datos.",
    color: "bg-lima",
  },
  {
    titulo: "Dale un hogar",
    texto: "Nos pondremos en contacto contigo para coordinar la entrega responsable.",
    color: "bg-menta",
  },
];

export default function HomePage() {
  const [destacadas, setDestacadas] = useState<Mascota[]>([]);

  useEffect(() => {
    supabase
      .from("mascotas")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(4)
      .then(({ data }) => setDestacadas(data || []));
  }, []);

  const boton =
    "rounded-full bg-tinta px-7 py-3.5 font-medium text-papel transition hover:bg-tinta/85";

  return (
    <>
      {/* Hero igual al boceto: texto a la izquierda, círculo con foto sobre manchas */}
      <section className="overflow-hidden bg-crema">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 lg:grid-cols-2 lg:py-20">
          <div>
            <h1 className="text-balance text-5xl font-normal leading-[1.1] sm:text-6xl">
              Encuentra a tu compañero peludo hoy
            </h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed">
              Conoce a los perros y gatos que esperan un hogar y envía tu solicitud
              de adopción en minutos.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/mascotas" className={boton}>
                Explorar mascotas
              </Link>
              <a href="#como-adoptar" className={boton}>
                ¿Cómo adoptar?
              </a>
            </div>
          </div>

          <div className="relative mx-auto aspect-square w-full max-w-[30rem]">
            <div
              aria-hidden="true"
              className="blob-a absolute -left-[4%] top-[2%] h-[62%] w-[58%] bg-sol"
            />
            <div
              aria-hidden="true"
              className="blob-b absolute -right-[22%] -top-[4%] h-[86%] w-[80%] bg-tinta"
            />
            <div className="absolute left-[16%] top-[14%] aspect-square w-[66%] overflow-hidden rounded-full bg-white">
              <img
                src="/mascotas-hero.png"
                alt="Un gato recostado sobre un perro"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mascotas destacadas */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
            Mascotas destacadas
          </h2>
          <Link
            href="/mascotas"
            className="rounded-full bg-menta px-5 py-2.5 font-medium transition hover:bg-sol"
          >
            Ver todas las mascotas
          </Link>
        </div>

        <ul className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {destacadas.map((m) => (
            <li key={m.id}>
              <MascotaCard m={m} />
            </li>
          ))}
        </ul>
      </section>

      {/* Cómo adoptar */}
      <section id="como-adoptar" className="scroll-mt-16 bg-crema">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="text-4xl font-medium tracking-tight sm:text-5xl">
            ¿Cómo adoptar?
          </h2>
          <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-12">
            {PASOS.map((p, i) => (
              <li key={p.titulo}>
                <span
                  className={`flex h-14 w-14 items-center justify-center rounded-full text-2xl font-medium ${p.color}`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-5 text-2xl font-medium">{p.titulo}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-tinta/80">
                  {p.texto}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}