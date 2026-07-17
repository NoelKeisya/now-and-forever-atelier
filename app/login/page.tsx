"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { Lock, Mail } from "lucide-react";
import { supabase } from "@/lib/supabase/client";
import { siteConfig } from "@/lib/site-config";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") ?? "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      setError("Email atau password salah. Coba lagi.");
      setLoading(false);
      return;
    }

    router.push(nextPath);
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-base flex items-center justify-center px-6">
      <motion.form
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        onSubmit={handleSubmit}
        className="glass-card w-full max-w-sm p-8"
      >
        <div className="flex flex-col items-center text-center mb-8">
          <Image
            src={siteConfig.logo}
            alt={`${siteConfig.name} logo`}
            width={44}
            height={44}
            className="h-11 w-11 object-contain mb-4"
          />
          <p className="font-display text-lg text-ink">Admin Login</p>
          <p className="text-xs text-ink-muted mt-1">{siteConfig.name} Dashboard</p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs text-ink-secondary">Email</label>
            <div className="relative">
              <Mail size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input
                type="email"
                required
                autoFocus
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field pl-10"
                placeholder="admin@nfatelier.com"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-ink-secondary">Password</label>
            <div className="relative">
              <Lock size={15} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="input-field pl-10"
                placeholder="••••••••"
              />
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-4 rounded-lg border border-status-full/30 bg-status-full/10 px-4 py-2.5 text-sm text-status-full">
            {error}
          </p>
        )}

        <button type="submit" disabled={loading} className="btn-primary w-full mt-6">
          {loading ? "Memeriksa..." : "Masuk"}
        </button>

        <p className="mt-5 text-center text-[11px] text-ink-muted">
          Akun admin dibuat oleh Super Admin lewat Supabase Dashboard.
        </p>
      </motion.form>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginForm />
    </Suspense>
  );
}
