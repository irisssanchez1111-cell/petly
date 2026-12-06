"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../lib/supabase";
import type { Mascota } from "../../lib/types";

const FOTO = "https://placehold.co/600x600/EEE5C2/1B475D?text=Petly";

export default function Catalogo() {
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [cargando, setCargando] = useState(true);
  const [busqueda, setBusqueda] = useState("");
  const [especie, setEspecie] = useState("todas");

  useEffect(() => {
    supabase
      .from("mascotas")
      .select("*")
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setMascotas(data || []);
        setCargando(false);
      });
  }, []);

  const filtradas = mascotas.filter(
    (m) =>
      (especie === "todas" || m.especie === especie) &&
      m.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <section className="mx-auto max-w-6xl px-5 py-12">
      <div className="mb-8 rounded-3xl border border-[#8EBD9D]/60 bg-[#EEE5C2] p-6 md:p-8">
        <span className="inline-block rounded-full bg-[#FAD564] px-3.5 py-1 text-xs font-bold text-[#1B475D]">
          Catálogo Petly
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[#1B475D] md:text-5xl">
          Mascotas en adopción
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-[#1B475D]/85 md:text-base">
          Explora a quienes están listos para conocerte y entra a su ficha para iniciar tu solicitud.
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          <input
            className="min-w-[220px] flex-1 rounded-full border-2 border-[#1B475D] bg-white px-5 py-2.5 text-[#1B475D] placeholder:text-[#1B475D]/55 focus:outline-none focus:ring-2 focus:ring-[#8EBD9D]"
            placeholder="🔍 Buscar por nombre..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <select
            className="rounded-full border-2 border-[#1B475D] bg-white px-5 py-2.5 font-semibold text-[#1B475D] focus:outline-none focus:ring-2 focus:ring-[#8EBD9D]"
            value={especie}
            onChange={(e) => setEspecie(e.target.value)}
          >
            <option value="todas">Todas las especies</option>
            <option value="perro">Perros</option>
            <option value="gato">Gatos</option>
          </select>
        </div>
      </div>

      {cargando ? (
        <p className="rounded-2xl bg-[#EEE5C2]/60 p-6 font-semibold text-[#1B475D]">
          Cargando mascotas...
        </p>
      ) : filtradas.length === 0 ? (
        <p className="rounded-2xl bg-[#EEE5C2]/60 p-6 font-semibold text-[#1B475D]">
          No se encontraron mascotas con ese filtro.
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filtradas.map((m) => (
            <Link
              key={m.id}
              href={`/mascotas/${m.id}`}
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#8EBD9D]/50 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="relative aspect-square w-full overflow-hidden bg-[#EEE5C2]">
                <img
                  src={m.foto_url || FOTO}
                  alt={m.nombre}
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span
                  className={`absolute right-3 top-3 rounded-full px-3 py-1 text-xs font-bold ${
                    m.disponible
                      ? "bg-[#D3DC7C] text-[#1B475D]"
                      : "bg-[#1B475D] text-[#EEE5C2]"
                  }`}
                >
                  {m.disponible ? "Disponible" : "Adoptado"}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-4">
                <div>
                  <h2 className="text-xl font-bold text-[#1B475D]">{m.nombre}</h2>
                  <p className="mt-1 text-xs font-medium capitalize text-[#1B475D]/75">
                    {m.especie} · {m.sexo} · {m.edad}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EEE5C2] pt-3">
                  <span className="rounded-full bg-[#EEE5C2] px-3 py-1 text-xs font-semibold capitalize text-[#1B475D]">
                    {m.tamano}
                  </span>
                  <span className="text-sm font-bold text-[#1B475D] group-hover:underline">
                    Ver detalle →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}