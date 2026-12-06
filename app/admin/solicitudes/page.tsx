"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "../../../lib/supabase";
import { useAdmin } from "../../../lib/useAdmin";
import type { Solicitud } from "../../../lib/types";

export default function Solicitudes() {
  const listo = useAdmin();
  const [items, setItems] = useState<Solicitud[]>([]);
  const [filtro, setFiltro] = useState("pendiente");

  async function cargar() {
    const { data, error } = await supabase
      .from("solicitudes")
      .select("*, mascotas(nombre)")
      .order("created_at", { ascending: false });
    if (error) console.log(error);
    setItems(data || []);
  }

  useEffect(() => {
    if (listo) cargar();
  }, [listo]);

  async function cambiarEstado(s: Solicitud, estado: string) {
    await supabase.from("solicitudes").update({ estado }).eq("id", s.id);
    // Si se aprueba, la mascota deja de estar disponible
    if (estado === "aprobada") {
      await supabase.from("mascotas").update({ disponible: false }).eq("id", s.mascota_id);
    }
    cargar();
  }

  if (!listo) return <p className="mx-auto max-w-5xl px-4 py-10">Verificando sesión...</p>;

  const visibles = items.filter((s) => filtro === "todas" || s.estado === filtro);
  const colores: Record<string, string> = {
    pendiente: "bg-yellow-100",
    aprobada: "bg-green-100",
    rechazada: "bg-red-100",
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Solicitudes de adopción</h1>
        <Link href="/admin" className="rounded-full bg-[#b9b0f8] px-4 py-2 text-sm font-bold">
          ← Volver al panel
        </Link>
      </div>

      <select
        className="mb-6 rounded-full border-2 border-[#12372a] bg-white px-4 py-2"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      >
        <option value="pendiente">Pendientes</option>
        <option value="aprobada">Aprobadas</option>
        <option value="rechazada">Rechazadas</option>
        <option value="todas">Todas</option>
      </select>

      <div className="overflow-x-auto rounded-3xl border-2 border-[#c4e6dc] bg-white p-5">
        {visibles.length === 0 ? (
          <p>No hay solicitudes en esta categoría.</p>
        ) : (
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b-2 border-[#c4e6dc]">
                <th className="p-2">Mascota</th>
                <th className="p-2">Solicitante</th>
                <th className="p-2">Contacto</th>
                <th className="p-2">Domicilio</th>
                <th className="p-2">Motivo</th>
                <th className="p-2">Estado</th>
                <th className="p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {visibles.map((s) => (
                <tr key={s.id} className="border-b border-[#e3f4e6] align-top">
                  <td className="p-2 font-bold">{s.mascotas?.nombre}</td>
                  <td className="p-2">{s.nombre}</td>
                  <td className="p-2">{s.correo}<br />{s.telefono}</td>
                  <td className="p-2">{s.domicilio}</td>
                  <td className="max-w-[240px] p-2">{s.motivo}</td>
                  <td className="p-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-bold ${colores[s.estado]}`}>
                      {s.estado}
                    </span>
                  </td>
                  <td className="flex flex-wrap gap-1 p-2">
                    {s.estado !== "aprobada" && (
                      <button onClick={() => cambiarEstado(s, "aprobada")} className="rounded-full bg-green-200 px-3 py-1 text-xs font-bold">
                        Aprobar
                      </button>
                    )}
                    {s.estado !== "rechazada" && (
                      <button onClick={() => cambiarEstado(s, "rechazada")} className="rounded-full bg-red-200 px-3 py-1 text-xs font-bold">
                        Rechazar
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}