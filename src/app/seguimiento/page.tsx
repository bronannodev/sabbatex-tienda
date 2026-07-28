"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Search, Clock, CheckCircle2, AlertCircle, Phone } from "lucide-react";
import { Order } from "@/types/database";
import { trackOrders } from "@/app/admin/actions";

const STATUS_STEPS = [
  { key: "pending", label: "Pedido Recibido", desc: "Su cotización/pedido ingresó a nuestro sistema" },
  { key: "paid", label: "Pago Confirmado", desc: "Se verificó la seña o pago correspondiente" },
  { key: "in_production", label: "En Confección", desc: "El equipo de taller está fabricando su producto a medida" },
  { key: "completed", label: "Completado / Entregado", desc: "El trabajo ha sido finalizado y/o entregado" },
];

function getStepIndex(status: string): number {
  switch (status) {
    case "pending":
      return 0;
    case "paid":
      return 1;
    case "in_production":
      return 2;
    case "completed":
      return 3;
    default:
      return 0;
  }
}

export default function SeguimientoPage() {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [orders, setOrders] = useState<Order[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSearched(true);
    try {
      const results = await trackOrders(query);
      setOrders(results);
    } catch (err) {
      console.error("Error al buscar pedido:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <Navbar />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-8 py-12 space-y-10 page-transition">
        {/* Encabezado */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-mono uppercase tracking-widest text-[#625e54]">
            Atención al cliente Sabbatex
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1b1c1b]">
            Seguimiento de tu Pedido
          </h1>
          <p className="text-sm text-[#444748]">
            Ingresá tu número de teléfono o el código de tu pedido para consultar el estado de confección en tiempo real.
          </p>
        </div>

        {/* Formulario de Búsqueda */}
        <form
          onSubmit={handleSearch}
          className="max-w-xl mx-auto flex flex-col sm:flex-row items-center gap-3 bg-white p-3 rounded-2xl border border-[#e9e8e6] shadow-sm"
        >
          <div className="relative flex-1 w-full">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#747878]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej: 2345665997 o tu nombre / código..."
              className="w-full pl-11 pr-4 py-3 rounded-xl bg-[#faf9f7] border border-[#e9e8e6] text-sm focus:outline-none focus:border-[#1b1c1b] transition-colors"
            />
          </div>
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="w-full sm:w-auto px-6 py-3.5 bg-[#000000] hover:bg-[#303130] disabled:opacity-50 text-white font-semibold text-xs rounded-xl transition-colors shrink-0 flex items-center justify-center space-x-2 cursor-pointer"
          >
            {loading ? <span>Buscando...</span> : <span>Consultar Estado</span>}
          </button>
        </form>

        {/* Resultados */}
        {searched && !loading && orders.length === 0 && (
          <div className="max-w-md mx-auto text-center p-8 bg-white rounded-2xl border border-[#e9e8e6] space-y-3">
            <AlertCircle className="w-10 h-10 text-amber-500 mx-auto" />
            <h3 className="font-serif text-lg font-semibold">No encontramos pedidos registrados</h3>
            <p className="text-xs text-[#747878]">
              Verificá que el número de teléfono o datos ingresados sean los mismos utilizados al realizar la cotización.
            </p>
            <div className="pt-2">
              <a
                href="https://wa.me/5492345665997?text=Hola!%20Quisiera%20consultar%20por%20el%20estado%20de%20mi%20pedido."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-xs font-bold text-emerald-700 hover:underline"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Consultar directamente por WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {orders.length > 0 && (
          <div className="space-y-8">
            {orders.map((order) => {
              const currentStep = getStepIndex(order.status);
              const isCancelled = order.status === "cancelled";

              return (
                <div
                  key={order.id}
                  className="bg-white border border-[#e9e8e6] rounded-2xl p-6 sm:p-8 space-y-8 shadow-xs"
                >
                  {/* Info Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#e9e8e6] pb-6">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono uppercase text-[#625e54]">Pedido</span>
                        <span className="text-xs font-mono font-bold bg-[#faf9f7] px-2 py-0.5 rounded border border-[#e9e8e6]">
                          #{order.id.slice(0, 8).toUpperCase()}
                        </span>
                      </div>
                      <h2 className="font-serif text-xl font-semibold text-[#1b1c1b] mt-1">
                        Cliente: {order.customer_name}
                      </h2>
                      <p className="text-xs text-[#747878] mt-0.5">
                        Fecha: {new Date(order.created_at).toLocaleDateString("es-AR")}
                      </p>
                    </div>

                    <div className="text-left sm:text-right">
                      <span className="text-xs text-[#747878] block">Monto Total</span>
                      <span className="text-xl font-bold font-mono text-[#1b1c1b]">
                        ${Number(order.total_amount).toLocaleString("es-AR", { minimumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>

                  {/* Estado Línea de Tiempo */}
                  {isCancelled ? (
                    <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-xs font-medium flex items-center space-x-3">
                      <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      <span>Este pedido se encuentra cancelado. Si tenés dudas, contactanos por WhatsApp.</span>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#625e54] font-semibold">
                        Línea de Tiempo del Pedido
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                        {STATUS_STEPS.map((step, idx) => {
                          const isDone = idx <= currentStep;
                          const isCurrent = idx === currentStep;

                          return (
                            <div
                              key={step.key}
                              className={`p-4 rounded-xl border transition-all ${
                                isCurrent
                                  ? "bg-[#1b1c1b] text-white border-[#1b1c1b] shadow-md"
                                  : isDone
                                  ? "bg-emerald-50 text-emerald-900 border-emerald-200"
                                  : "bg-[#faf9f7] text-[#747878] border-[#e9e8e6]"
                              }`}
                            >
                              <div className="flex items-center space-x-2 mb-2">
                                {isDone ? (
                                  <CheckCircle2
                                    className={`w-4 h-4 ${isCurrent ? "text-emerald-400" : "text-emerald-600"}`}
                                  />
                                ) : (
                                  <Clock className="w-4 h-4 text-[#c4c7c7]" />
                                )}
                                <span className="text-xs font-bold font-serif">{step.label}</span>
                              </div>
                              <p className={`text-[11px] leading-relaxed ${isCurrent ? "text-[#c8c6c5]" : ""}`}>
                                {step.desc}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Ítems del Pedido */}
                  <div className="space-y-3 pt-2">
                    <h4 className="text-xs font-mono uppercase tracking-wider text-[#625e54] font-semibold">
                      Productos Incluidos
                    </h4>
                    <div className="divide-y divide-[#e9e8e6] border border-[#e9e8e6] rounded-xl overflow-hidden bg-[#faf9f7]">
                      {order.items.map((item, i) => (
                        <div key={i} className="p-3.5 flex items-center justify-between text-xs">
                          <div>
                            <span className="font-semibold text-[#1b1c1b] block">{item.product_name}</span>
                            {item.selected_variant && (
                              <span className="text-[10px] text-[#747878] font-mono">
                                {Object.entries(item.selected_variant)
                                  .map(([k, v]) => `${k}: ${v}`)
                                  .join(" | ")}
                              </span>
                            )}
                          </div>
                          <div className="text-right font-mono">
                            <span>
                              {item.quantity} x ${Number(item.price).toLocaleString("es-AR")}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="pt-2 flex justify-end">
                    <a
                      href={`https://wa.me/5492345665997?text=${encodeURIComponent(
                        `Hola Sabbatex! Quisiera consultar sobre mi pedido #${order.id.slice(0, 8).toUpperCase()}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-2 text-xs font-bold text-white bg-[#000000] hover:bg-[#303130] px-4 py-2.5 rounded-lg transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Contactar por WhatsApp por este Pedido</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
