"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";
import type { Mascota } from "../../../lib/types";

const FOTO = "https://placehold.co/600x600/EEE5C2/1B475D?text=Petly";
const VACIO = { nombre: "", correo: "", telefono: "", domicilio: "", motivo: "" };

export default function DetalleMascota() {
  const { id } = useParams<{ id: string }>();
  const [m, setM] = useState<Mascota | null>(null);
  const [mostrarForm, setMostrarForm] = useState(false);
  const [form, setForm] = useState(VACIO);
  const [estado, setEstado] = useState<null | "enviando" | "ok" | "error">(null);

  useEffect(() => {
    supabase
      .from("mascotas")
      .select("*")
      .eq("id", id)
      .single()
      .then(({ data }) => setM(data));
  }, [id]);

  function cambiar(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEstado("enviando");
    const { error } = await supabase
      .from("solicitudes")
      .insert({ ...form, mascota_id: id });
    if (error) {
      console.log(error);
      setEstado("error");
    } else {
      setEstado("ok");
      setForm(VACIO);
    }
  }

  if (!m) {
    return (
      <p className="mx-auto max-w-6xl px-5 py-12 font-semibold text-[#1B475D]">
        Cargando ficha...
      </p>
    );
  }

  const campo =
    "w-full rounded-2xl border-2 border-[#1B475D]/30 bg-white px-4 py-2.5 text-[#1B475D] placeholder:text-[#1B475D]/50 focus:border-[#1B475D] focus:outline-none";

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 lg:grid-cols-2">
      <div className="overflow-hidden rounded-3xl border border-[#8EBD9D]/50 bg-[#EEE5C2] shadow-sm">
        <img
          src={m.foto_url || FOTO}
          alt={m.nombre}
          className="aspect-square h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-col justify-center">
        <Link
          href="/mascotas"
          className="w-fit text-sm font-bold text-[#1B475D] underline decoration-[#FAD564] decoration-2 underline-offset-4"
        >
          ← Volver al catálogo
        </Link>

        <h1 className="mt-3 text-4xl font-extrabold text-[#1B475D] md:text-5xl">
          {m.nombre}
        </h1>

        <div className="my-5 flex flex-wrap gap-2 text-xs font-bold capitalize md:text-sm">
          <span className="rounded-full bg-[#EEE5C2] px-4 py-1.5 text-[#1B475D]">
            {m.especie}
          </span>
          <span className="rounded-full bg-[#EEE5C2] px-4 py-1.5 text-[#1B475D]">
            {m.sexo}
          </span>
          <span className="rounded-full bg-[#EEE5C2] px-4 py-1.5 text-[#1B475D]">
            {m.edad}
          </span>
          <span className="rounded-full bg-[#8EBD9D]/35 px-4 py-1.5 text-[#1B475D]">
            Tamaño {m.tamano}
          </span>
          <span
            className={`rounded-full px-4 py-1.5 ${
              m.disponible
                ? "bg-[#D3DC7C] text-[#1B475D]"
                : "bg-[#1B475D] text-[#EEE5C2]"
            }`}
          >
            {m.disponible ? "Disponible" : "Adoptado"}
          </span>
        </div>

        <p className="rounded-2xl bg-[#EEE5C2]/65 p-5 leading-relaxed text-[#1B475D]">
          {m.descripcion || "Sin descripción disponible por el momento."}
        </p>

        {m.disponible ? (
          <div className="mt-7">
            {!mostrarForm ? (
              <button
                type="button"
                onClick={() => {
                  setEstado(null);
                  setMostrarForm(true);
                }}
                className="rounded-full bg-[#FAD564] px-7 py-3.5 text-base font-extrabold text-[#1B475D] shadow-sm transition hover:bg-[#1B475D] hover:text-[#EEE5C2]"
              >
                Quiero adoptar
              </button>
            ) : (
              <div className="rounded-3xl border border-[#8EBD9D] bg-[#EEE5C2]/50 p-6">
                <div className="mb-4 flex items-center justify-between gap-2">
                  <h2 className="text-2xl font-bold text-[#1B475D]">
                    Solicitud de adopción para {m.nombre}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setMostrarForm(false)}
                    className="text-xs font-bold text-[#1B475D]/75 underline"
                  >
                    Cerrar formulario
                  </button>
                </div>

                <form onSubmit={enviar} className="grid gap-3">
                  <input
                    className={campo}
                    name="nombre"
                    placeholder="Nombre completo"
                    value={form.nombre}
                    onChange={cambiar}
                    required
                  />
                  <input
                    className={campo}
                    type="email"
                    name="correo"
                    placeholder="Correo electrónico"
                    value={form.correo}
                    onChange={cambiar}
                    required
                  />
                  <input
                    className={campo}
                    type="tel"
                    name="telefono"
                    placeholder="Teléfono"
                    value={form.telefono}
                    onChange={cambiar}
                    required
                  />
                  <input
                    className={campo}
                    name="domicilio"
                    placeholder="Domicilio"
                    value={form.domicilio}
                    onChange={cambiar}
                    required
                  />
                  <textarea
                    className={campo}
                    rows={4}
                    name="motivo"
                    placeholder="¿Por qué deseas adoptar?"
                    value={form.motivo}
                    onChange={cambiar}
                    required
                  />
                  <button
                    disabled={estado === "enviando"}
                    className="mt-1 rounded-full bg-[#1B475D] px-6 py-3 font-bold text-[#EEE5C2] transition hover:bg-[#FAD564] hover:text-[#1B475D] disabled:opacity-60"
                  >
                    {estado === "enviando" ? "Enviando..." : "Enviar solicitud"}
                  </button>
                </form>

                {estado === "ok" && (
                  <p className="mt-4 rounded-2xl bg-[#D3DC7C] p-4 text-sm font-bold text-[#1B475D]">
                    ¡Gracias! Tu solicitud fue enviada. Nos pondremos en contacto contigo pronto.
                  </p>
                )}
                {estado === "error" && (
                  <p className="mt-4 rounded-2xl bg-red-100 p-4 text-sm font-bold text-red-900">
                    Ocurrió un error al enviar. Intenta de nuevo.
                  </p>
                )}
              </div>
            )}
          </div>
        ) : (
          <p className="mt-6 rounded-2xl bg-[#1B475D] p-4 text-sm font-bold text-[#EEE5C2]">
            Esta mascota ya fue adoptada.
          </p>
        )}
      </div>
    </div>
  );
}