"use client";

import React, { useState, useEffect } from "react";
import { Users, Search, Phone, ShoppingBag, DollarSign, Calendar, MapPin, MessageSquare } from "lucide-react";
import { CustomerSummary } from "@/types/database";
import { getCustomers } from "@/app/admin/actions";

export default function AdminClientesPage() {
  const [customers, setCustomers] = useState<CustomerSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const data = await getCustomers();
        setCustomers(data);
      } catch (err) {
        console.error("Error al cargar directorio de clientes:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filteredCustomers = customers.filter((c) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      c.customer_name.toLowerCase().includes(q) ||
      c.customer_phone.includes(q) ||
      (c.customer_email && c.customer_email.toLowerCase().includes(q))
    );
  });

  const totalSpentAll = customers.reduce((sum, c) => sum + c.total_spent, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[var(--adm-foreground)]">
            Directorio de Clientes
          </h1>
          <p className="text-xs text-[var(--adm-muted-foreground)]">
            Base de datos consolidada con el historial de compras y contacto directo de clientes.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono bg-[var(--adm-card)] border border-[var(--adm-border)] px-3 py-2 rounded-lg">
          <Users className="w-4 h-4 text-emerald-600" />
          <span>{customers.length} clientes registrados</span>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-[var(--adm-card)] border border-[var(--adm-border)] p-5 rounded-xl space-y-1">
          <span className="text-[11px] font-mono uppercase text-[var(--adm-muted-foreground)]">
            Clientes Únicos
          </span>
          <p className="text-2xl font-serif font-bold text-[var(--adm-foreground)]">
            {customers.length}
          </p>
        </div>

        <div className="bg-[var(--adm-card)] border border-[var(--adm-border)] p-5 rounded-xl space-y-1">
          <span className="text-[11px] font-mono uppercase text-[var(--adm-muted-foreground)]">
            Volumen Total Acumulado
          </span>
          <p className="text-2xl font-serif font-bold text-[#1b1c1b]">
            ${totalSpentAll.toLocaleString("es-AR", { minimumFractionDigits: 2 })}
          </p>
        </div>

        <div className="bg-[var(--adm-card)] border border-[var(--adm-border)] p-5 rounded-xl space-y-1">
          <span className="text-[11px] font-mono uppercase text-[var(--adm-muted-foreground)]">
            Promedio de Compra / Cliente
          </span>
          <p className="text-2xl font-serif font-bold text-emerald-700">
            ${customers.length > 0 ? (totalSpentAll / customers.length).toLocaleString("es-AR", { maximumFractionDigits: 0 }) : 0}
          </p>
        </div>
      </div>

      {/* Buscador */}
      <div className="bg-[var(--adm-card)] border border-[var(--adm-border)] p-4 rounded-xl flex items-center space-x-3">
        <Search className="w-4 h-4 text-[var(--adm-muted-foreground)]" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Buscar cliente por nombre, teléfono o email..."
          className="w-full bg-transparent text-xs focus:outline-none"
        />
      </div>

      {/* Tabla de Clientes */}
      <div className="bg-[var(--adm-card)] border border-[var(--adm-border)] rounded-xl overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-8 text-center text-xs text-[var(--adm-muted-foreground)]">
            Cargando directorio de clientes...
          </div>
        ) : filteredCustomers.length === 0 ? (
          <div className="p-12 text-center text-xs text-[var(--adm-muted-foreground)] space-y-2">
            <Users className="w-8 h-8 mx-auto" />
            <p>No se encontraron clientes con el criterio de búsqueda.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f5f3f1] border-b border-[var(--adm-border)] uppercase font-mono text-[10px] text-[var(--adm-muted-foreground)]">
                <tr>
                  <th className="p-4">Cliente</th>
                  <th className="p-4">Teléfono / WhatsApp</th>
                  <th className="p-4">Email / Ubicación</th>
                  <th className="p-4">Pedidos Realizados</th>
                  <th className="p-4">Gasto Total</th>
                  <th className="p-4">Última Compra</th>
                  <th className="p-4 text-right">Contacto</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--adm-border)]">
                {filteredCustomers.map((customer, idx) => {
                  const cleanPhone = customer.customer_phone.replace(/\D/g, "");
                  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
                    `Hola ${customer.customer_name}! Te contactamos desde Sabbatex Toldos y Cortinas.`
                  )}`;

                  return (
                    <tr key={idx} className="hover:bg-black/5 transition-colors">
                      <td className="p-4 font-semibold font-serif text-sm text-[var(--adm-foreground)]">
                        {customer.customer_name}
                      </td>
                      <td className="p-4 font-mono font-bold">
                        {customer.customer_phone}
                      </td>
                      <td className="p-4 text-[11px] text-[var(--adm-muted-foreground)] space-y-0.5">
                        <div className="truncate max-w-[200px]">
                          {customer.customer_email || "Sin email registrado"}
                        </div>
                        {customer.preferred_address && (
                          <div className="truncate max-w-[200px] text-[10px] font-mono">
                            📍 {customer.preferred_address}
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded bg-gray-100 font-mono font-bold text-xs">
                          <ShoppingBag className="w-3 h-3 text-gray-600" />
                          <span>{customer.total_orders} pedidos</span>
                        </span>
                      </td>
                      <td className="p-4 font-mono font-bold text-sm text-[#1b1c1b]">
                        ${customer.total_spent.toLocaleString("es-AR", { minimumFractionDigits: 2 })}
                      </td>
                      <td className="p-4 font-mono text-[11px] text-[var(--adm-muted-foreground)]">
                        {new Date(customer.last_order_date).toLocaleDateString("es-AR")}
                      </td>
                      <td className="p-4 text-right">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-[11px] transition-colors shadow-2xs"
                          title="Abrir WhatsApp con este cliente"
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
