"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCart } from "@/context/cart-context";
import { ShoppingBag, Lock, Menu, X } from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const { totalItems, setIsCartOpen } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "/" },
    { name: "Productos", href: "/productos" },
    { name: "Proyectos", href: "/proyectos" },
    { name: "Nosotros", href: "/nosotros" },
    { name: "Contacto", href: "/contacto" },
    { name: "Seguimiento", href: "/seguimiento" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#e9e8e6] shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 sm:h-24 flex items-center justify-between gap-2 relative">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center group py-1 shrink-0 min-w-0">
          <Image
            src="/logo.webp"
            alt="Sabbatex - Toldos y Cortinas"
            width={260}
            height={96}
            className="h-14 sm:h-20 md:h-22 w-auto object-contain transition-opacity group-hover:opacity-85"
            priority
          />
        </Link>

        {/* Center Nav Links */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors relative py-1 ${
                  isActive
                    ? "text-[#000000] font-semibold"
                    : "text-[#444748] hover:text-[#000000]"
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#000000] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3 shrink-0 relative z-10">
          {/* Botón Carrito */}
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="relative inline-flex items-center space-x-2 px-3 py-2 rounded-md bg-white border border-[#e9e8e6] hover:border-[#c4c7c7] text-[#1b1c1b] text-xs font-semibold shadow-2xs hover:shadow-xs transition-all active:scale-98 cursor-pointer"
            title="Carrito de Compras"
          >
            <ShoppingBag className="w-4 h-4 text-[#000000]" />
            <span className="hidden sm:inline">Carrito</span>
            {totalItems > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#000000] text-white text-[10px] font-bold flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>

          {/* Botón Acceso Admin */}
          <Link
            href="/admin/login"
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-md bg-[#000000] hover:bg-[#303130] text-white text-xs font-semibold transition-all shadow-2xs hover:shadow-xs active:scale-98 shrink-0"
            title="Acceso Administración"
          >
            <Lock className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Acceso</span>
          </Link>

          {/* Mobile Menu Toggle Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-lg bg-[#efeeec] hover:bg-[#e4e3e0] active:bg-[#d8d6d3] text-[#1b1c1b] border border-[#e9e8e6] focus:outline-none shrink-0 relative z-30 cursor-pointer select-none"
            aria-label="Menú de navegación"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-[#e9e8e6] px-4 pt-3 pb-6 space-y-1.5 shadow-xl relative z-30">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-base font-semibold transition-colors ${
                  isActive
                    ? "bg-[#1b1c1b] text-white"
                    : "text-[#1b1c1b] bg-[#faf9f7] hover:bg-[#efeeec] active:bg-[#e4e3e0]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      )}
    </header>
  );
}
