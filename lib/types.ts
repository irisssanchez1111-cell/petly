export type Mascota = {
  id: string;
  nombre: string;
  especie: string;
  edad: string;
  sexo: string;
  tamano: string;
  descripcion: string | null;
  foto_url: string | null;
  disponible: boolean;
  destacada: boolean;
  created_at: string;
};

export type Solicitud = {
  id: string;
  mascota_id: string;
  nombre: string;
  correo: string;
  telefono: string;
  domicilio: string;
  motivo: string;
  estado: "pendiente" | "aprobada" | "rechazada";
  created_at: string;
  mascotas?: { nombre: string } | null;
};