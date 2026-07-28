"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  Tags,
  Settings,
  Store,
  Menu,
  X,
  LogOut,
  ShieldCheck,
  ChevronRight,
  Search,
  Bell,
  Ticket,
  Users,
} from "lucide-react";

interface NavItem {
  name: string;
  href: string;
  icon: React.ElementType;
}

const navSections = [
  {
    label: "General",
    items: [
      { name: "Resumen", href: "/admin", icon: LayoutDashboard },
    ],
  },
  {
    label: "Catalogo",
    items: [
      { name: "Productos", href: "/admin/products", icon: Package },
      { name: "Categorias", href: "/admin/categories", icon: Tags },
    ],
  },
  {
    label: "Ventas",
    items: [
      { name: "Pedidos", href: "/admin/orders", icon: ShoppingBag },
      { name: "Clientes", href: "/admin/clientes", icon: Users },
      { name: "Cupones", href: "/admin/cupones", icon: Ticket },
    ],
  },
  {
    label: "Sistema",
    items: [
      { name: "Configuracion", href: "/admin/settings", icon: Settings },
    ],
  },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/admin/login");
    router.refresh();
  };

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const isActive = (href: string) =>
    pathname === href || (href !== "/admin" && pathname.startsWith(href));

  return (
    <div
      className="min-h-screen flex"
      style={{ backgroundColor: "var(--adm-background)", color: "var(--adm-foreground)", fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      {/* ===================== SIDEBAR ===================== */}
      {/* Overlay mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 flex flex-col transition-transform duration-200 ease-in-out md:translate-x-0 adm-sidebar-scroll overflow-y-auto ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          backgroundColor: "var(--adm-sidebar)",
          borderRight: "1px solid var(--adm-sidebar-border)",
          minHeight: "100vh",
        }}
      >
        {/* Logo Centrado y Grande */}
        <div
          className="flex items-center justify-center w-full px-4 py-5 border-b shrink-0 text-center"
          style={{ borderColor: "var(--adm-sidebar-border)" }}
        >
          <Link href="/admin" className="inline-block" onClick={() => setMobileOpen(false)}>
            <Image
              src="/logo.webp"
              alt="Sabbatex Control"
              width={280}
              height={100}
              className="h-20 sm:h-22 w-auto object-contain brightness-0 invert opacity-95 mx-auto"
              priority
            />
          </Link>
        </div>

        {/* Nav sections */}
        <nav className="flex-1 px-3 py-4 space-y-5">
          {navSections.map((section) => (
            <div key={section.label}>
              <p
                className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: "var(--adm-sidebar-muted)" }}
              >
                {section.label}
              </p>
              <div className="space-y-0.5">
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-3 py-2 text-sm rounded-md transition-all duration-150"
                      style={{
                        backgroundColor: active ? "var(--adm-sidebar-active-bg)" : "transparent",
                        color: active ? "var(--adm-sidebar-active-fg)" : "var(--adm-sidebar-foreground)",
                        borderLeft: active ? "2px solid var(--adm-primary)" : "2px solid transparent",
                      }}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} style={{ opacity: active ? 1 : 0.65 }} />
                        <span className={active ? "font-medium" : ""}>{item.name}</span>
                      </div>
                      {active && <ChevronRight className="w-3 h-3 shrink-0 opacity-50" />}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Acciones de la Sidebar */}
        <div
          className="p-3 border-t shrink-0 space-y-2"
          style={{ borderColor: "var(--adm-sidebar-border)" }}
        >
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-center gap-2 w-full px-3 py-2 text-xs font-semibold rounded-md transition-colors duration-150"
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.08)",
              color: "var(--adm-sidebar-active-fg)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
            }}
          >
            <Store className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Ir a la Tienda</span>
          </Link>

          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full px-3 py-2 text-xs font-semibold rounded-md transition-colors duration-150"
            style={{
              backgroundColor: "rgba(239, 68, 68, 0.15)",
              color: "#fca5a5",
              border: "1px solid rgba(239, 68, 68, 0.3)",
            }}
          >
            <LogOut className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span>Cerrar Sesión</span>
          </button>
        </div>
      </aside>

      {/* ===================== MAIN ===================== */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar Limpio */}
        <header
          className="sticky top-0 z-30 flex items-center justify-between px-4 md:px-6 border-b shrink-0"
          style={{
            height: "56px",
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
          }}
        >
          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2 rounded-md transition-colors duration-150"
            style={{ color: "var(--adm-muted-foreground)" }}
            aria-label="Abrir menú"
          >
            <Menu className="w-5 h-5" strokeWidth={1.75} />
          </button>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: "var(--adm-muted-foreground)" }}>
              Sabbatex Panel de Control
            </span>
          </div>
        </header>

        {/* Page content */}
        <main
          className="flex-1 p-4 md:p-6 space-y-6"
          style={{ maxWidth: "1600px", width: "100%", margin: "0 auto" }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
