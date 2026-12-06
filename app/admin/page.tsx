"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase } from "../../lib/supabase";
import { useAdmin } from "../../lib/useAdmin";
import type { Mascota } from "../../lib/types";

type Datos = Omit<Mascota, "id" | "created_at" | "foto_url">;

const NUEVA: Datos = {
  nombre: "",
  especie: "perro",
  edad: "",
  sexo: "macho",
  tamano: "mediano",
  descripcion: "",
  disponible: true,
  destacada: false,
};

export default function Admin() {
  const listo = useAdmin();
  const router = useRouter();
  const [mascotas, setMascotas] = useState<Mascota[]>([]);
  const [pendientes, setPendientes] = useState(0);
  const [form, setForm] = useState<Datos>(NUEVA);
  const [editId, setEditId] = useState<string | null>(null);
  const [foto, setFoto] = useState<File | null>(null);
  const [fotoActual, setFotoActual] = useState<string | null>(null);
  const [msg, setMsg] = useState("");

  async function cargar() {
    const { data } = await supabase
      .from("mascotas")
      .select("*")
      .order("created_at", { ascending: false });
    setMascotas(data || []);
    const { count } = await supabase
      .from("solicitudes")
      .select("*", { count: "exact", head: true })
      .eq("estado", "pendiente");
    setPendientes(count || 0);
  }

  useEffect(() => {
    if (listo) cargar();
  }, [listo]);

  const cambiar = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  async function guardar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMsg("Guardando...");
    let foto_url = fotoActual;

    if (foto) {
      const ruta = `${Date.now()}-${foto.name.replace(/[^a-zA-Z0-9.]/g, "_")}`;
      const { error: errFoto } = await supabase.storage.from("fotos").upload(ruta, foto);
      if (errFoto) return setMsg("Error al subir la foto: " + errFoto.message);
      foto_url = supabase.storage.from("fotos").getPublicUrl(ruta).data.publicUrl;
    }

    const datos = { ...form, foto_url };
    const { error } = editId
      ? await supabase.from("mascotas").update(datos).eq("id", editId)
      : await supabase.from("mascotas").insert(datos);

    if (error) return setMsg("Error: " + error.message);
    setMsg(editId ? "Mascota actualizada ✅" : "Mascota registrada ✅");
    cancelar(false);
    cargar();
  }

  function editar(m: Mascota) {
    setEditId(m.id);
    setFotoActual(m.foto_url);
    setFoto(null);
    setForm({
      nombre: m.nombre,
      especie: m.especie,
      edad: m.edad,
      sexo: m.sexo,
      tamano: m.tamano,
      descripcion: m.descripcion,
      disponible: m.disponible,
      destacada: m.destacada,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelar(limpiarMsg = true) {
    setEditId(null);
    setForm(NUEVA);
    setFoto(null);
    setFotoActual(null);
    if (limpiarMsg) setMsg("");
  }

  async function eliminar(m: Mascota) {
    if (!confirm(`¿Eliminar la publicación de ${m.nombre}?`)) return;
    await supabase.from("mascotas").delete().eq("id", m.id);
    cargar();
  }

  async function alternar(m: Mascota) {
    await supabase.from("mascotas").update({ disponible: !m.disponible }).eq("id", m.id);
    cargar();
  }

  async function salir() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (!listo) return <p className="mx-auto max-w-5xl px-4 py-10">Verificando sesión...</p>;

  const disponibles = mascotas.filter((m) => m.disponible).length;
  const stats: [string, number][] = [
    ["Registradas", mascotas.length],
    ["Disponibles", disponibles],
    ["Adoptadas", mascotas.length - disponibles],
    ["Perros", mascotas.filter((m) => m.especie === "perro").length],
    ["Gatos", mascotas.filter((m) => m.especie === "gato").length],
    ["Solicitudes pendientes", pendientes],
  ];

  const campo = "rounded-full border-2 border-[#12372a] bg-white px-4 py-2";
  const boton = "rounded-full px-3 py-1 text-sm font-bold";

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Panel administrativo</h1>
        <div className="flex gap-2">
          <Link href="/admin/solicitudes" className="rounded-full bg-[#b9b0f8] px-4 py-2 text-sm font-bold">
            Solicitudes ({pendientes})
          </Link>
          <button onClick={salir} className="rounded-full bg-[#12372a] px-4 py-2 text-sm font-bold text-white">
            Cerrar sesión
          </button>
        </div>
      </div>

      <div className="mb-8 grid grid-cols-2 gap-3 md:grid-cols-6">
        {stats.map(([titulo, valor]) => (
          <div key={titulo} className="rounded-2xl bg-[#e3f4e6] p-4">
            <p className="text-3xl font-bold">{valor}</p>
            <p className="text-xs">{titulo}</p>
          </div>
        ))}
      </div>

      <form onSubmit={guardar} className="mb-8 rounded-3xl border-2 border-[#c4e6dc] bg-white p-5">
        <h2 className="mb-4 text-xl font-bold">
          {editId ? "Editar mascota" : "Registrar nueva mascota"}
        </h2>
        <div className="grid gap-3 md:grid-cols-3">
          <input className={campo} name="nombre" placeholder="Nombre" value={form.nombre} onChange={cambiar} required />
          <input className={campo} name="edad" placeholder="Edad (ej. 2 años)" value={form.edad} onChange={cambiar} required />
          <select className={campo} name="especie" value={form.especie} onChange={cambiar}>
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
          </select>
          <select className={campo} name="sexo" value={form.sexo} onChange={cambiar}>
            <option value="macho">Macho</option>
            <option value="hembra">Hembra</option>
          </select>
          <select className={campo} name="tamano" value={form.tamano} onChange={cambiar}>
            <option value="pequeño">Pequeño</option>
            <option value="mediano">Mediano</option>
            <option value="grande">Grande</option>
          </select>
          <input
            className={campo}
            type="file"
            accept="image/*"
            onChange={(e) => setFoto(e.target.files?.[0] ?? null)}
          />
        </div>
        <textarea
          className="mt-3 w-full rounded-2xl border-2 border-[#12372a] bg-white px-4 py-2"
          rows={3}
          name="descripcion"
          placeholder="Descripción"
          value={form.descripcion || ""}
          onChange={cambiar}
        />
        <div className="my-3 flex flex-wrap gap-6">
          <label><input type="checkbox" name="disponible" checked={form.disponible} onChange={cambiar} /> Disponible</label>
          <label><input type="checkbox" name="destacada" checked={form.destacada} onChange={cambiar} /> Destacada en inicio</label>
        </div>
        <div className="flex gap-2">
          <button className="rounded-full bg-[#12372a] px-6 py-2 font-bold text-white">
            {editId ? "Guardar cambios" : "Registrar mascota"}
          </button>
          {editId && (
            <button type="button" onClick={() => cancelar()} className="rounded-full bg-[#b9b0f8] px-6 py-2 font-bold">
              Cancelar
            </button>
          )}
        </div>
        {msg && <p className="mt-3 rounded-2xl bg-green-100 p-3 font-bold">{msg}</p>}
      </form>

      <div className="overflow-x-auto rounded-3xl border-2 border-[#c4e6dc] bg-white p-5">
        <h2 className="mb-4 text-xl font-bold">Mascotas registradas</h2>
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b-2 border-[#c4e6dc]">
              <th className="p-2"></th>
              <th className="p-2">Nombre</th>
              <th className="p-2">Especie</th>
              <th className="p-2">Edad</th>
              <th className="p-2">Estado</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {mascotas.map((m) => (
              <tr key={m.id} className="border-b border-[#e3f4e6]">
                <td className="p-2">
                  {m.foto_url && <img src={m.foto_url} alt="" className="h-12 w-12 rounded-lg object-cover" />}
                </td>
                <td className="p-2 font-bold">{m.nombre}</td>
                <td className="p-2 capitalize">{m.especie}</td>
                <td className="p-2">{m.edad}</td>
                <td className="p-2">{m.disponible ? "Disponible" : "Adoptada"}</td>
                <td className="flex flex-wrap gap-1 p-2">
                  <button onClick={() => editar(m)} className={`${boton} bg-[#e6e3fd]`}>Editar</button>
                  <button onClick={() => alternar(m)} className={`${boton} bg-green-200`}>
                    {m.disponible ? "Marcar adoptada" : "Reactivar"}
                  </button>
                  <button onClick={() => eliminar(m)} className={`${boton} bg-red-200`}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}