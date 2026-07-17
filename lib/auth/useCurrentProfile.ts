"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase/client";
import type { UserRole } from "@/types/database";

interface CurrentProfile {
  userId: string | null;
  email: string | null;
  role: UserRole | null;
  loading: boolean;
}

/**
 * Ambil profile (role) user yang sedang login, dari sisi client.
 * Dipakai di halaman admin untuk filter aksi (misal sembunyikan tombol hapus untuk Editor).
 */
export function useCurrentProfile(): CurrentProfile {
  const [state, setState] = useState<CurrentProfile>({
    userId: null,
    email: null,
    role: null,
    loading: true,
  });

  useEffect(() => {
    let isMounted = true;

    async function load() {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        if (isMounted) setState({ userId: null, email: null, role: null, loading: false });
        return;
      }

      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (isMounted) {
        setState({
          userId: user.id,
          email: user.email ?? null,
          role: (profile?.role as UserRole) ?? "editor",
          loading: false,
        });
      }
    }

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return state;
}
