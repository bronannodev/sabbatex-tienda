"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Lock, Mail, AlertCircle, ArrowRight, ArrowLeft, Eye, EyeOff } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setErrorMsg(
        error.message === "Invalid login credentials"
          ? "Credenciales incorrectas. Verifica tu correo y contraseña."
          : error.message
      );
      setLoading(false);
    } else {
      router.push("/admin");
      router.refresh();
    }
  };

  return (
    <div
      className="min-h-screen relative flex flex-col items-center justify-center p-4 admin-font"
      style={{ color: "var(--adm-foreground)" }}
    >
      {/* Imagen de fondo Hero difuminada y oscurecida (brillo 0.25 para mayor contraste) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/Hero.png"
          alt="Background"
          fill
          priority
          className="object-cover blur-xs brightness-[0.25]"
        />
      </div>

      {/* Formulario en primer plano */}
      <div
        className="w-full max-w-md border p-8 space-y-6 relative z-10 shadow-2xl"
        style={{
          backgroundColor: "var(--adm-card)",
          borderColor: "var(--adm-border)",
          borderRadius: "var(--adm-radius-card)",
        }}
      >
        {/* Logo de la empresa */}
        <div className="flex flex-col items-center text-center space-y-4">
          <Image
            src="/logo.webp"
            alt="Sabbatex Logo"
            width={280}
            height={100}
            className="h-24 w-auto object-contain"
            priority
          />
          <div>
            <h1 className="text-xl font-semibold tracking-tight">Acceso de Administración</h1>
            <p className="text-xs mt-1" style={{ color: "var(--adm-muted-foreground)" }}>
              Ingresa tus credenciales para administrar la tienda.
            </p>
          </div>
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div
            className="flex items-center space-x-2 p-3 border text-xs font-medium"
            style={{
              backgroundColor: "oklch(0.60 0.22 27 / 0.08)",
              borderColor: "oklch(0.60 0.22 27 / 0.3)",
              color: "oklch(0.50 0.22 27)",
              borderRadius: "var(--adm-radius-input)",
            }}
          >
            <AlertCircle className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Formulario */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--adm-muted-foreground)" }}>
              Correo Electrónico
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
                strokeWidth={1.75}
                style={{ color: "var(--adm-muted-foreground)" }}
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ejemplo@sabatex.com"
                className="w-full text-sm outline-none transition-colors"
                style={{
                  height: "40px",
                  border: "1px solid var(--adm-border)",
                  borderRadius: "var(--adm-radius-input)",
                  backgroundColor: "var(--adm-input)",
                  color: "var(--adm-foreground)",
                  paddingLeft: "40px",
                  paddingRight: "16px",
                }}
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--adm-muted-foreground)" }}>
              Contraseña
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
                strokeWidth={1.75}
                style={{ color: "var(--adm-muted-foreground)" }}
              />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full text-sm outline-none transition-colors"
                style={{
                  height: "40px",
                  border: "1px solid var(--adm-border)",
                  borderRadius: "var(--adm-radius-input)",
                  backgroundColor: "var(--adm-input)",
                  color: "var(--adm-foreground)",
                  paddingLeft: "40px",
                  paddingRight: "40px",
                }}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors focus:outline-none"
                style={{ color: "var(--adm-muted-foreground)" }}
                aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" strokeWidth={1.75} />
                ) : (
                  <Eye className="w-4 h-4" strokeWidth={1.75} />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center space-x-2 font-medium text-sm transition-opacity hover:opacity-90 disabled:opacity-50 mt-2"
            style={{
              height: "40px",
              backgroundColor: "var(--adm-primary)",
              color: "var(--adm-primary-foreground)",
              borderRadius: "var(--adm-radius-input)",
            }}
          >
            <span>{loading ? "Iniciando sesión..." : "Ingresar al Panel"}</span>
            {!loading && <ArrowRight className="w-4 h-4" strokeWidth={1.75} />}
          </button>
        </form>

        <div className="pt-2 text-center border-t" style={{ borderColor: "var(--adm-border)" }}>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline transition-colors"
            style={{ color: "var(--adm-muted-foreground)" }}
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.75} />
            Volver a la tienda
          </Link>
        </div>
      </div>
    </div>
  );
}
