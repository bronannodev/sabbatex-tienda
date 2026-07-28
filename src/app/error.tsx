"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, RefreshCw, Home } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Error capturado en producción:", error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col items-center justify-center p-6 text-center font-sans antialiased">
      <div className="max-w-md w-full bg-white border border-[#e9e8e6] rounded-2xl p-8 shadow-xl space-y-6">
        <div className="w-16 h-16 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-600 mx-auto">
          <AlertCircle className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-serif font-semibold text-[#1b1c1b]">
            Ocurrió un Error Inesperado
          </h1>
          <p className="text-xs text-[#747878] leading-relaxed">
            No se pudo completar la solicitud. Intenta recargar la página o volver a la tienda.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={() => reset()}
            className="w-full inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-lg bg-[#1b1c1b] hover:bg-[#303130] text-white text-xs font-semibold transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Reintentar</span>
          </button>
          <Link
            href="/"
            className="w-full inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-lg border border-[#c4c7c7] bg-[#faf9f7] text-xs font-semibold transition-colors text-[#1b1c1b]"
          >
            <Home className="w-4 h-4" />
            <span>Ir al Inicio</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
