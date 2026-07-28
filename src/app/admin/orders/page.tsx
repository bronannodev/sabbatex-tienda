"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getOrders, updateOrderStatus } from "../actions";
import { Order } from "@/types/database";
import {
  ShoppingBag,
  Search,
  Loader2,
  Phone,
  User,
  Calendar,
  MessageSquare,
  Mail,
  MapPin,
  FileText,
  CreditCard,
  Building,
  CheckCircle,
  Download,
} from "lucide-react";

function fmt(n: number) {
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(n);
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, { label: string; bg: string; color: string; dot: string }> = {
    pending: { label: "Pendiente de Pago", bg: "oklch(0.78 0.15 80 / 0.12)", color: "oklch(0.55 0.15 80)", dot: "oklch(0.55 0.15 80)" },
    paid: { label: "Pagado", bg: "oklch(0.65 0.16 155 / 0.12)", color: "oklch(0.42 0.16 155)", dot: "oklch(0.42 0.16 155)" },
    in_production: { label: "En Producción", bg: "oklch(0.70 0.18 240 / 0.12)", color: "oklch(0.45 0.18 240)", dot: "oklch(0.45 0.18 240)" },
    completed: { label: "Completado / Entregado", bg: "oklch(0.65 0.16 155 / 0.2)", color: "oklch(0.35 0.16 155)", dot: "oklch(0.35 0.16 155)" },
    cancelled: { label: "Cancelado", bg: "oklch(0.60 0.22 27 / 0.12)", color: "oklch(0.50 0.22 27)", dot: "oklch(0.50 0.22 27)" },
  };
  const cfg = map[status] ?? map.pending;
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium"
      style={{ backgroundColor: cfg.bg, color: cfg.color }}
    >
      <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: cfg.dot }} />
      {cfg.label}
    </span>
  );
}

const filterOptions = [
  { value: "all", label: "Todos" },
  { value: "pending", label: "Pendientes" },
  { value: "paid", label: "Pagados" },
  { value: "in_production", label: "En Confección" },
  { value: "completed", label: "Completados" },
  { value: "cancelled", label: "Cancelados" },
];

const selectStyle: React.CSSProperties = {
  height: "36px",
  border: "1px solid var(--adm-border)",
  borderRadius: "var(--adm-radius-input)",
  backgroundColor: "var(--adm-input)",
  color: "var(--adm-foreground)",
  padding: "0 12px",
  fontSize: "13px",
  outline: "none",
};

function OrdersContent() {
  const searchParams = useSearchParams();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    const statusParam = searchParams.get("status");
    const searchParam = searchParams.get("search");
    if (statusParam) setStatusFilter(statusParam);
    if (searchParam) setSearchTerm(searchParam);

    (async () => {
      setLoading(true);
      setOrders(await getOrders());
      setLoading(false);
    })();
  }, [searchParams]);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      await updateOrderStatus(id, newStatus);
      setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status: newStatus } : o)));
    } catch (e: any) {
      alert(e.message);
    }
  };

  const filtered = orders.filter((o) => {
    const matchSearch =
      o.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      o.customer_phone.includes(searchTerm) ||
      (o.customer_email && o.customer_email.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  const handleExportCSV = () => {
    if (filtered.length === 0) {
      alert("No hay pedidos para exportar con los filtros actuales.");
      return;
    }

    const headers = ["ID", "Fecha", "Cliente", "Telefono", "Email", "Direccion", "Metodo_Pago", "Total_ARS", "Estado", "Productos"];
    
    const rows = filtered.map((o) => {
      const itemsSummary = o.items
        .map((i) => `${i.quantity}x ${i.product_name}`)
        .join(" | ");

      return [
        o.id,
        new Date(o.created_at).toLocaleDateString("es-AR"),
        `"${(o.customer_name || "").replace(/"/g, '""')}"`,
        `"${(o.customer_phone || "").replace(/"/g, '""')}"`,
        `"${(o.customer_email || "").replace(/"/g, '""')}"`,
        `"${(o.shipping_address || "").replace(/"/g, '""')}"`,
        o.payment_method || "transfer",
        o.total_amount,
        o.status,
        `"${itemsSummary.replace(/"/g, '""')}"`,
      ].join(",");
    });

    const csvContent = "\uFEFF" + [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `pedidos_sabbatex_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ fontFamily: "'Inter', system-ui, sans-serif", color: "var(--adm-foreground)" }}>
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <p
            className="text-xs font-semibold uppercase tracking-widest mb-0.5"
            style={{ color: "var(--adm-muted-foreground)" }}
          >
            Gestión Comercial & Fábrica
          </p>
          <h1 className="text-2xl font-semibold" style={{ letterSpacing: "-0.01em" }}>
            Pedidos & Solicitudes de Venta
          </h1>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={handleExportCSV}
            className="inline-flex items-center space-x-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-white border border-[#e9e8e6] hover:bg-[#efeeec] text-[#1b1c1b] transition-all shadow-2xs cursor-pointer"
            title="Exportar pedidos filtrados a CSV / Excel"
          >
            <Download className="w-4 h-4 text-emerald-600" />
            <span>Exportar a CSV</span>
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1.5 flex-wrap mb-4">
        {filterOptions.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setStatusFilter(opt.value)}
            className="px-3 py-1.5 text-xs font-semibold border transition-all duration-150"
            style={{
              borderRadius: "var(--adm-radius-input)",
              backgroundColor: statusFilter === opt.value ? "var(--adm-primary)" : "var(--adm-card)",
              color: statusFilter === opt.value ? "var(--adm-primary-foreground)" : "var(--adm-muted-foreground)",
              borderColor: statusFilter === opt.value ? "var(--adm-primary)" : "var(--adm-border)",
            }}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div
        className="flex flex-col sm:flex-row items-center gap-3 p-3 border mb-4"
        style={{
          backgroundColor: "var(--adm-card)",
          borderColor: "var(--adm-border)",
          borderRadius: "var(--adm-radius-input)",
        }}
      >
        <div className="relative w-full sm:w-80">
          <Search
            className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2"
            strokeWidth={1.75}
            style={{ color: "var(--adm-muted-foreground)" }}
          />
          <input
            type="text"
            placeholder="Buscar por cliente, teléfono o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              height: "36px",
              width: "100%",
              border: "1px solid var(--adm-border)",
              borderRadius: "var(--adm-radius-input)",
              backgroundColor: "var(--adm-input)",
              color: "var(--adm-foreground)",
              paddingLeft: "36px",
              paddingRight: "12px",
              fontSize: "14px",
              outline: "none",
            }}
          />
        </div>
        <span className="ml-auto text-xs font-mono" style={{ color: "var(--adm-muted-foreground)" }}>
          {filtered.length} pedido(s)
        </span>
      </div>

      {/* Content */}
      {loading ? (
        <div
          className="flex flex-col items-center justify-center py-16 border"
          style={{
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <Loader2 className="w-6 h-6 animate-spin mb-3" strokeWidth={1.75} style={{ color: "var(--adm-primary)" }} />
          <p className="text-sm" style={{ color: "var(--adm-muted-foreground)" }}>
            Cargando lista de pedidos...
          </p>
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-16 border"
          style={{
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <ShoppingBag className="w-10 h-10 mb-3" strokeWidth={1.75} style={{ color: "var(--adm-muted-foreground)" }} />
          <p className="text-sm font-medium">No se encontraron pedidos</p>
          <p className="text-xs mt-1" style={{ color: "var(--adm-muted-foreground)" }}>
            Los nuevos pedidos realizados por clientes aparecerán aquí.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((order) => {
            const cleanPhone = order.customer_phone.replace(/\D/g, "");
            return (
              <div
                key={order.id}
                className="border overflow-hidden shadow-2xs"
                style={{
                  backgroundColor: "var(--adm-card)",
                  borderColor: "var(--adm-border)",
                  borderRadius: "var(--adm-radius-card)",
                }}
              >
                {/* Order header */}
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-5 py-3 border-b"
                  style={{
                    backgroundColor: "oklch(0.965 0.005 250 / 0.4)",
                    borderColor: "var(--adm-border)",
                  }}
                >
                  <div className="flex items-center gap-3 flex-wrap">
                    <span
                      className="text-xs font-mono font-bold px-2.5 py-1 rounded"
                      style={{
                        backgroundColor: "var(--adm-muted)",
                        color: "var(--adm-foreground)",
                      }}
                    >
                      #{order.id.slice(0, 8).toUpperCase()}
                    </span>
                    <span className="text-xs flex items-center gap-1.5 font-mono" style={{ color: "var(--adm-muted-foreground)" }}>
                      <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
                      {new Date(order.created_at).toLocaleString("es-AR")}
                    </span>
                    <StatusBadge status={order.status} />
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold" style={{ color: "var(--adm-muted-foreground)" }}>
                      Estado:
                    </span>
                    <select
                      value={order.status}
                      onChange={(e) => handleStatusChange(order.id, e.target.value)}
                      style={selectStyle}
                    >
                      <option value="pending">Pendiente de Pago</option>
                      <option value="paid">Pagado (Confirmado)</option>
                      <option value="in_production">En Confección / Producción</option>
                      <option value="completed">Completado / Entregado</option>
                      <option value="cancelled">Cancelado</option>
                    </select>
                  </div>
                </div>

                {/* Order body */}
                <div className="px-5 py-4 space-y-4">
                  {/* Datos del Cliente y Método de Pago */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-[#faf9f7] p-4 rounded-xl border border-[#e9e8e6]">
                    <div className="space-y-2">
                      <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#625e54]">
                        Información del Cliente
                      </p>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-[#625e54] shrink-0" />
                          <span className="font-bold text-[#1b1c1b] text-sm">{order.customer_name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-[#625e54] shrink-0" />
                          <span className="font-mono">{order.customer_phone}</span>
                        </div>
                        {order.customer_email && (
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4 text-[#625e54] shrink-0" />
                            <span>{order.customer_email}</span>
                          </div>
                        )}
                        {order.shipping_address && (
                          <div className="flex items-start gap-2 pt-0.5">
                            <MapPin className="w-4 h-4 text-[#625e54] shrink-0 mt-0.5" />
                            <span>{order.shipping_address}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-mono font-bold uppercase tracking-wider text-[#625e54]">
                        Método de Pago & Notas
                      </p>
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                          {order.payment_method === "transfer" ? (
                            <Building className="w-4 h-4 text-emerald-700 shrink-0" />
                          ) : (
                            <CreditCard className="w-4 h-4 text-sky-600 shrink-0" />
                          )}
                          <span className="font-semibold text-xs">
                            {order.payment_method === "transfer"
                              ? "Transferencia Bancaria (Recomendado)"
                              : "MercadoPago"}
                          </span>
                        </div>

                        {order.notes && (
                          <div className="flex items-start gap-2 p-2 rounded bg-white border border-[#e9e8e6]">
                            <FileText className="w-4 h-4 text-[#625e54] shrink-0 mt-0.5" />
                            <p className="text-xs text-[#444748]">
                              <strong className="text-[#1b1c1b]">Medidas/Notas:</strong> {order.notes}
                            </p>
                          </div>
                        )}

                        <div className="pt-1">
                          <a
                            href={`https://wa.me/${cleanPhone}?text=Hola%20${encodeURIComponent(
                              order.customer_name
                            )},%20te%20contactamos%20de%20Sabbatex%20respecto%20a%20tu%20pedido%20%23${order.id
                              .slice(0, 8)
                              .toUpperCase()}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors shadow-2xs"
                            style={{
                              borderColor: "oklch(0.65 0.16 155 / 0.4)",
                              color: "oklch(0.42 0.16 155)",
                              backgroundColor: "oklch(0.65 0.16 155 / 0.08)",
                            }}
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Contactar por WhatsApp</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  {order.items && Array.isArray(order.items) && (
                    <div
                      className="border overflow-hidden"
                      style={{
                        borderColor: "var(--adm-border)",
                        borderRadius: "var(--adm-radius-input)",
                      }}
                    >
                      <div
                        className="px-4 py-2 border-b"
                        style={{
                          backgroundColor: "oklch(0.965 0.005 250 / 0.4)",
                          borderColor: "var(--adm-border)",
                        }}
                      >
                        <span
                          className="text-[10px] font-mono font-bold uppercase tracking-wider"
                          style={{ color: "var(--adm-muted-foreground)" }}
                        >
                          Detalle de Productos Solicitados
                        </span>
                      </div>
                      <table className="w-full" aria-label="Detalle del pedido">
                        <tbody>
                          {order.items.map((it: any, idx: number) => (
                            <tr
                              key={idx}
                              className="border-b last:border-b-0"
                              style={{ borderColor: "var(--adm-border)" }}
                            >
                              <td className="px-4 py-2.5 text-sm">
                                <span className="font-bold text-[#1b1c1b]">{it.quantity}x</span> {it.product_name}
                                {it.selected_variant && (
                                  <span className="ml-2 text-xs font-mono" style={{ color: "var(--adm-muted-foreground)" }}>
                                    (
                                    {typeof it.selected_variant === "object"
                                      ? Object.entries(it.selected_variant)
                                          .map(([k, v]) => `${k}: ${v}`)
                                          .join(", ")
                                      : JSON.stringify(it.selected_variant)}
                                    )
                                  </span>
                                )}
                              </td>
                              <td className="px-4 py-2.5 text-sm font-semibold tabular text-right">
                                {fmt(it.price * it.quantity)}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Total */}
                  <div
                    className="flex items-center justify-between pt-2 border-t"
                    style={{ borderColor: "var(--adm-border)" }}
                  >
                    <span
                      className="text-xs font-semibold uppercase tracking-wider font-mono"
                      style={{ color: "var(--adm-muted-foreground)" }}
                    >
                      Total Facturado
                    </span>
                    <span className="text-lg font-bold tabular text-[#1b1c1b]">{fmt(order.total_amount)}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function AdminOrdersPage() {
  return (
    <Suspense
      fallback={
        <div
          className="flex flex-col items-center justify-center py-16 border"
          style={{
            backgroundColor: "var(--adm-card)",
            borderColor: "var(--adm-border)",
            borderRadius: "var(--adm-radius-card)",
          }}
        >
          <Loader2 className="w-6 h-6 animate-spin mb-3" strokeWidth={1.75} style={{ color: "var(--adm-primary)" }} />
          <p className="text-sm" style={{ color: "var(--adm-muted-foreground)" }}>
            Cargando pedidos...
          </p>
        </div>
      }
    >
      <OrdersContent />
    </Suspense>
  );
}
