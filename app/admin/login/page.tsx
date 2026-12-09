"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../../../lib/supabase";

export default function Login() {
  const router = useRouter();
  const [correo, setCorreo] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");

  async function entrar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithPassword({
      email: correo,
      password: clave,
    });
    if (error) setError("Correo o contraseña incorrectos.");
    else router.replace("/admin");
  }

  const campo = "w-full rounded-full border-2 border-[#12372a] bg-white px-4 py-2";

  return (
    <div className="mx-auto mt-10 max-w-sm rounded-3xl border-2 border-[#c4e6dc] bg-white p-6">
      <h1 className="text-2xl font-bold">Acceso de administrador</h1>
      <form onSubmit={entrar} className="mt-4 grid gap-3">
        <input className={campo} type="email" placeholder="Correo" value={correo} onChange={(e) => setCorreo(e.target.value)} required />
        <input className={campo} type="password" placeholder="Contraseña" value={clave} onChange={(e) => setClave(e.target.value)} required />
        <button className="rounded-full bg-[#12372a] px-6 py-3 font-bold text-white">
          Iniciar sesión
        </button>
      </form>
      {error && <p className="mt-4 rounded-2xl bg-red-100 p-3 font-bold">{error}</p>}
    </div>
  );
}