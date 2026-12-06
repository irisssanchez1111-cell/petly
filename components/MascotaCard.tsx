import Link from "next/link";
import type { Mascota } from "../lib/types";

const FOTO = "https://placehold.co/600x600/EEE5C2/1B475D?text=Petly";

export default function MascotaCard({ m }: { m: Mascota }) {
  return (
    <Link
      href={`/mascotas/${m.id}`}
      className="group relative block aspect-square overflow-hidden rounded-3xl bg-crema"
    >
      <img
        src={m.foto_url || FOTO}
        alt={`${m.nombre}, ${m.especie} en adopción`}
        className={`h-full w-full object-cover ${m.disponible ? "" : "saturate-50"}`}
      />

      <span
        className={`absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
          m.disponible ? "bg-lima text-tinta" : "bg-tinta text-crema"
        }`}
      >
        {m.disponible ? "Disponible" : "Adoptado"}
      </span>

      <div className="absolute inset-x-3 bottom-3 rounded-2xl bg-papel p-3">
        <h3 className="text-lg font-medium leading-tight decoration-sol decoration-4 underline-offset-4 group-hover:underline">
          {m.nombre}
        </h3>
        <p className="mt-0.5 text-xs text-tinta/75 lowercase first-letter:uppercase">
          {m.especie}, {m.sexo}, {m.edad}, {String(m.tamano).toLowerCase()}
        </p>
      </div>
    </Link>
  );
}