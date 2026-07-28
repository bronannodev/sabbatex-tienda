import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Search, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <Navbar />
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-20 flex flex-col items-center justify-center text-center space-y-6">
        <div className="w-20 h-20 rounded-full bg-[#f5f3f1] border border-[#e9e8e6] flex items-center justify-center text-[#625e54]">
          <Search className="w-10 h-10 text-[#c4c7c7]" />
        </div>

        <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#625e54]">
          Error 404
        </span>

        <h1 className="text-3xl sm:text-5xl font-serif font-semibold text-[#1b1c1b]">
          Página o Producto no Encontrado
        </h1>

        <p className="text-sm text-[#747878] max-w-md leading-relaxed font-sans">
          Lo sentimos, la dirección ingresada no existe o el producto ha sido removido del catálogo de Sabbatex.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-3 pt-4">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg bg-[#1b1c1b] hover:bg-[#303130] text-white text-xs font-semibold transition-colors shadow-md"
          >
            <Home className="w-4 h-4" />
            <span>Volver a la Página Principal</span>
          </Link>
          <Link
            href="/productos"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-lg border border-[#c4c7c7] bg-white hover:bg-[#faf9f7] text-xs font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Explorar Catálogo</span>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
