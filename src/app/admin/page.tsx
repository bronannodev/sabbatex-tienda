import React from "react";
import Link from "next/link";
import { getDashboardStats } from "./actions";
import {
  DollarSign,
  ShoppingBag,
  Package,
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  TrendingUp,
  Clock,
  ChevronRight,
  MoreHorizontal,
  ExternalLink,
} from "lucide-react";

export const revalidate = 0;

/* ── helpers ──────────────────────────────────── */
function fmt(n: number) {
  return new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
}
function fmtNum(n: number) {
  return new Intl.NumberFormat("es-AR").format(n);
}

/* ── Badge de estado (DESIGN.md § 5.4) ─────────── */
function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; bg: string; color: string }> = {
    pending:   { label: "Pendiente",  bg: "oklch(0.78 0.15 80 / 0.12)",  color: "oklch(0.55 0.15 80)" },
    completed: { label: "Completado", bg: "oklch(0.65 0.16 155 / 0.12)", color: "oklch(0.42 0.16 155)" },
    cancelled: { label: "Cancelado",  bg: "oklch(0.60 0.22 27 / 0.12)",  color: "oklch(0.50 0.22 27)" },
  };
  const cfg = map[status] ?? map.pending;
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
      style={{ backgroundColor: cfg.bg, color: cfg.color }}
    >
      <span
        className="w-1.5 h-1.5 rounded-full shrink-0"
        style={{ backgroundColor: cfg.color }}
        aria-hidden
      />
      {cfg.label}
    </span>
  );
}

/* ── KPI Card (DESIGN.md § 5.1) ────────────────── */
function KpiCard({
  label,
  value,
  hint,
  icon: Icon,
  delta,
  deltaPositive,
  href,
}: {
  label: string;
  value: string;
  hint: string;
  icon: React.ElementType;
  delta?: string;
  deltaPositive?: boolean;
  href?: string;
}) {
  const content = (
    <div
      className="flex flex-col gap-3 p-5 border h-full select-none"
      style={{
        backgroundColor: "var(--adm-card)",
        borderColor: "var(--adm-border)",
        borderRadius: "var(--adm-radius-card)",
      }}
    >
      <div className="flex items-start justify-between">
        <span className="text-xs font-medium" style={{ color: "var(--adm-muted-foreground)" }}>
          {label}
        </span>
        <span
          className="p-1.5 rounded-md"
          style={{ backgroundColor: "var(--adm-muted)" }}
        >
          <Icon className="w-4 h-4" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} aria-hidden />
        </span>
      </div>

      <p
        className="text-3xl font-semibold tabular leading-none"
        style={{ letterSpacing: "-0.01em" }}
      >
        {value}
      </p>

      <div className="flex items-center gap-2">
        {delta && (
          <span
            className="inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-medium"
            style={{
              backgroundColor: deltaPositive
                ? "oklch(0.65 0.16 155 / 0.12)"
                : "oklch(0.60 0.22 27 / 0.12)",
              color: deltaPositive
                ? "oklch(0.42 0.16 155)"
                : "oklch(0.50 0.22 27)",
            }}
          >
            {deltaPositive
              ? <ArrowUpRight className="w-3 h-3" strokeWidth={2} aria-hidden />
              : <ArrowDownRight className="w-3 h-3" strokeWidth={2} aria-hidden />}
            {delta}
          </span>
        )}
        <span className="text-xs" style={{ color: "var(--adm-muted-foreground)" }}>
          {hint}
        </span>
      </div>
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="block hover:opacity-95 transition-opacity">
        {content}
      </Link>
    );
  }

  return content;
}

/* ── Página ────────────────────────────────────── */
export default async function AdminDashboardPage() {
  const stats = await getDashboardStats();

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif" }}>
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest mb-0.5" style={{ color: "var(--adm-muted-foreground)" }}>
            Sabbatex Control
          </p>
          <h1 className="text-2xl font-semibold" style={{ letterSpacing: "-0.01em" }}>
            Resumen General de la Tienda
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md border transition-colors"
            style={{
              borderColor: "var(--adm-border)",
              color: "var(--adm-foreground)",
              backgroundColor: "var(--adm-card)",
            }}
          >
            <ShoppingBag className="w-4 h-4" strokeWidth={1.75} />
            <span>Gestionar Pedidos</span>
          </Link>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold transition-opacity hover:opacity-90"
            style={{
              backgroundColor: "var(--adm-primary)",
              color: "var(--adm-primary-foreground)",
              borderRadius: "var(--adm-radius-input)",
            }}
          >
            <Package className="w-4 h-4" strokeWidth={1.75} />
            <span>Productos</span>
          </Link>
        </div>
      </div>

      {/* VENTANA DE AVISOS DE COMPRAS ENTRANTES */}
      {stats.pendingOrdersCount > 0 ? (
        <div
          className="mb-6 p-5 border shadow-xs"
          style={{
            backgroundColor: "oklch(0.78 0.15 80 / 0.08)",
            borderColor: "oklch(0.78 0.15 80 / 0.3)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 border-b pb-3" style={{ borderColor: "oklch(0.78 0.15 80 / 0.2)" }}>
            <div className="flex items-center gap-2.5">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
              <h2 className="text-base font-semibold" style={{ color: "oklch(0.45 0.15 80)" }}>
                Ventana de Avisos: {stats.pendingOrdersCount} Compras Entrantes / Pedidos Pendientes
              </h2>
            </div>
            <Link
              href="/admin/orders?status=pending"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-bold transition-opacity hover:opacity-90"
              style={{ backgroundColor: "oklch(0.55 0.15 80)", color: "#ffffff" }}
            >
              <span>Ver Todos los Pendientes</span>
              <ChevronRight className="w-4 h-4" strokeWidth={2} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {stats.recentOrders
              .filter((o) => o.status === "pending")
              .slice(0, 3)
              .map((order) => (
                <div
                  key={order.id}
                  className="p-3.5 bg-white rounded-lg border shadow-2xs space-y-2 text-xs"
                  style={{ borderColor: "var(--adm-border)" }}
                >
                  <div className="flex items-center justify-between font-semibold">
                    <span className="truncate text-[#1b1c1b]">{order.customer_name}</span>
                    <span className="text-emerald-700 font-bold">{fmt(order.total_amount)}</span>
                  </div>

                  <div className="space-y-1 text-[#444748]">
                    <p className="font-mono">📞 {order.customer_phone}</p>
                    {order.payment_method && (
                      <p className="font-semibold text-[11px] text-[#625e54]">
                        💳 Pago: {order.payment_method === "transfer" ? "Transferencia Bancaria" : "MercadoPago"}
                      </p>
                    )}
                    <p className="text-[11px] text-gray-500 truncate">
                      📦 {order.items ? `${order.items.length} producto(s)` : "Sin detalle"}
                    </p>
                  </div>

                  <Link
                    href={`/admin/orders?id=${order.id}`}
                    className="inline-flex items-center justify-center w-full py-1.5 mt-1 rounded bg-[#1b1c1b] hover:bg-[#303130] text-white text-[11px] font-semibold transition-colors"
                  >
                    <span>Atender & Gestionar</span>
                  </Link>
                </div>
              ))}
          </div>
        </div>
      ) : (
        <div
          className="mb-6 p-4 border flex items-center justify-between text-xs"
          style={{
            backgroundColor: "oklch(0.65 0.16 155 / 0.06)",
            borderColor: "oklch(0.65 0.16 155 / 0.2)",
            borderRadius: "var(--adm-radius-card)",
            color: "oklch(0.42 0.16 155)",
          }}
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span className="font-medium">No hay compras entrantes pendientes. Todos los pedidos procesados al día.</span>
          </div>
          <Link href="/admin/orders" className="font-bold underline hover:opacity-80">
            Ver Historial de Pedidos
          </Link>
        </div>
      )}

      {/* KPI Grid — DESIGN.md § 5.1 */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
        <KpiCard
          label="Ingresos Totales"
          value={fmt(stats.totalSales)}
          hint="Facturacion acumulada"
          icon={DollarSign}
          delta="vs. mes anterior"
          deltaPositive={true}
        />
        <KpiCard
          label="Pedidos Pendientes"
          value={fmtNum(stats.pendingOrdersCount)}
          hint="Ver pendientes"
          icon={ShoppingBag}
          deltaPositive={false}
          href="/admin/orders?status=pending"
        />
        <KpiCard
          label="Sin Stock"
          value={fmtNum(stats.outOfStockCount)}
          hint="Ajustar inventario"
          icon={AlertTriangle}
          deltaPositive={stats.outOfStockCount === 0}
          href="/admin/products"
        />
        <KpiCard
          label="Total Productos"
          value={fmtNum(stats.totalProductsCount)}
          hint="Ver catalogo completo"
          icon={Package}
          deltaPositive={true}
          href="/admin/products"
        />
      </div>

      {/* Data grid: Pedidos + Inventario crítico */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">

        {/* Pedidos recientes — tabla completa */}
        <div
          className="lg:col-span-7 border overflow-hidden"
          style={{
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <div
            className="flex items-center justify-between px-5 py-3.5 border-b"
            style={{ borderColor: "var(--adm-border)" }}
          >
            <div>
              <h2 className="text-sm font-semibold">Ultimos Pedidos</h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--adm-muted-foreground)" }}>
                Solicitudes recibidas desde la tienda
              </p>
            </div>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--adm-primary)" }}
            >
              Ver todos
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          {stats.recentOrders.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="w-10 h-10 mx-auto mb-3" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} aria-hidden />
              <p className="text-sm font-medium">Sin pedidos registrados</p>
              <p className="text-xs mt-1" style={{ color: "var(--adm-muted-foreground)" }}>
                Los pedidos nuevos apareceran aqui
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full" aria-label="Ultimos pedidos">
                <caption className="sr-only">Tabla de ultimos pedidos</caption>
                <thead>
                  <tr
                    className="text-xs uppercase tracking-wide font-medium border-b"
                    style={{
                      backgroundColor: "oklch(0.965 0.005 250 / 0.4)",
                      color: "var(--adm-muted-foreground)",
                      borderColor: "var(--adm-border)",
                    }}
                  >
                    <th className="text-left px-5 py-2.5 font-medium">Cliente</th>
                    <th className="text-left px-5 py-2.5 font-medium">Estado</th>
                    <th className="text-right px-5 py-2.5 font-medium tabular">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="border-b last:border-b-0 transition-colors duration-150"
                      style={{
                        borderColor: "var(--adm-border)",
                      }}
                    >
                      <td className="px-5 py-3.5">
                        <Link
                          href={`/admin/orders?search=${encodeURIComponent(order.customer_phone)}`}
                          className="text-sm font-medium hover:underline transition-colors block"
                          style={{ color: "var(--adm-foreground)" }}
                        >
                          {order.customer_name}
                        </Link>
                        <p className="text-xs mt-0.5 tabular" style={{ color: "var(--adm-muted-foreground)" }}>
                          {order.customer_phone}
                        </p>
                      </td>
                      <td className="px-5 py-3.5">
                        <StatusBadge status={order.status} />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <span className="text-sm font-semibold tabular">
                          {fmt(order.total_amount)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Inventario critico */}
        <div
          className="lg:col-span-5 border overflow-hidden"
          style={{
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <div
            className="flex items-center justify-between px-5 py-3.5 border-b"
            style={{ borderColor: "var(--adm-border)" }}
          >
            <div>
              <h2 className="text-sm font-semibold">Inventario Critico</h2>
              <p className="text-xs mt-0.5" style={{ color: "var(--adm-muted-foreground)" }}>
                Stock igual o menor a 3 unidades
              </p>
            </div>
            <Link
              href="/admin/products"
              className="inline-flex items-center gap-1 text-xs font-medium transition-opacity hover:opacity-70"
              style={{ color: "var(--adm-primary)" }}
            >
              Ajustar
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} />
            </Link>
          </div>

          {stats.lowStockProducts.length === 0 ? (
            <div className="py-16 text-center">
              <Package className="w-10 h-10 mx-auto mb-3" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} aria-hidden />
              <p className="text-sm font-medium">Todo el inventario ok</p>
              <p className="text-xs mt-1" style={{ color: "var(--adm-muted-foreground)" }}>
                No hay productos con stock critico
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full" aria-label="Inventario critico">
                <caption className="sr-only">Tabla de productos con stock critico</caption>
                <thead>
                  <tr
                    className="text-xs uppercase tracking-wide font-medium border-b"
                    style={{
                      backgroundColor: "oklch(0.965 0.005 250 / 0.4)",
                      color: "var(--adm-muted-foreground)",
                      borderColor: "var(--adm-border)",
                    }}
                  >
                    <th className="text-left px-5 py-2.5 font-medium">Producto</th>
                    <th className="text-center px-5 py-2.5 font-medium tabular">Stock</th>
                  </tr>
                </thead>
                <tbody>
                  {stats.lowStockProducts.map((product) => (
                    <tr
                      key={product.id}
                      className="border-b last:border-b-0 transition-colors duration-150"
                      style={{ borderColor: "var(--adm-border)" }}
                    >
                      <td className="px-5 py-3.5">
                        <Link
                          href={`/admin/products?search=${encodeURIComponent(product.name)}`}
                          className="text-sm font-medium hover:underline transition-colors block truncate max-w-[200px]"
                          style={{ color: "var(--adm-foreground)" }}
                        >
                          {product.name}
                        </Link>
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        <span
                          className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium tabular"
                          style={
                            product.stock === 0
                              ? { backgroundColor: "oklch(0.60 0.22 27 / 0.12)", color: "oklch(0.50 0.22 27)" }
                              : { backgroundColor: "oklch(0.78 0.15 80 / 0.12)", color: "oklch(0.55 0.15 80)" }
                          }
                        >
                          {product.stock === 0 ? "Agotado" : `${product.stock} un.`}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
