import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#1c1b1b] text-white py-10 font-sans -mt-px relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="block">
          <Image
            src="/logo.webp"
            alt="Sabbatex - Toldos y Cortinas"
            width={260}
            height={96}
            className="h-20 sm:h-22 w-auto object-contain brightness-0 invert opacity-90"
          />
        </Link>

        {/* Navigation & Contact link */}
        <div className="flex items-center space-x-6 text-xs text-[#c8c6c5]">
          <Link
            href="/contacto"
            className="hover:text-white transition-colors font-medium flex items-center space-x-1"
          >
            <span>Contacto & Cotizaciones</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Social Media Links (WhatsApp, Instagram, Facebook) */}
        <div className="flex items-center space-x-4">
          {/* WhatsApp */}
          <a
            href="https://wa.me/5492345665997"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-full bg-[#303130] hover:bg-emerald-600 text-white flex items-center justify-center transition-colors"
            title="WhatsApp +54 9 2345 66-5997"
            aria-label="WhatsApp +54 9 2345 66-5997"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-0.999 3.648 3.742-0.981z"/>
            </svg>
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/p/Sabbatex-Cortinas-Y-Toldos-100064835688109/"
            target="_blank"
            rel="noreferrer"
            className="w-9 h-9 rounded-full bg-[#303130] hover:bg-blue-600 text-white flex items-center justify-center transition-colors"
            title="Facebook Oficial"
            aria-label="Facebook Oficial"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 pt-8 mt-8 border-t border-[#303130]/60 text-center text-xs text-[#858383]">
        <p>© {new Date().getFullYear()} Sabbatex Toldos, Lonas y Cortinas — Saladillo, Buenos Aires.</p>
      </div>
    </footer>
  );
}
