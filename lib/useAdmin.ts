"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "./supabase";

// Si no hay sesión iniciada, manda al login.
export function useAdmin() {
  const router = useRouter();
  const [listo, setListo] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) router.replace("/admin/login");
      else setListo(true);
    });
  }, [router]);

  return listo;
}