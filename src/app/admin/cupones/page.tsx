"use client";

import React, { useState, useEffect } from "react";
import { Ticket, Plus, Trash2, Power, Check, Search, Percent, DollarSign } from "lucide-react";
import { Coupon } from "@/types/database";
import { getCoupons, createCoupon, toggleCoupon, deleteCoupon } from "@/app/admin/actions";

export default function AdminCuponesPage() {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Form states
  const [code, setCode] = useState("");
  const [discountType, setDiscountType] = useState<"percentage" | "fixed">("percentage");
  const [discountValue, setDiscountValue] = useState<number | "">(10);
  const [minPurchase, setMinPurchase] = useState<number | "">(0);

  const loadCoupons = async () => {
    setLoading(true);
    try {
      const data = await getCoupons();
      setCoupons(data);
    } catch (err) {
      console.error("Error al cargar cupones:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCoupons();
  }, []);

  const handleCreateCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || !discountValue || discountValue <= 0) {
      setErrorMsg("Por favor completá los campos correctamente.");
      return;
    }

    setSubmitting(true);
    setErrorMsg("");

    try {
      await createCoupon({
        code: code.trim(),
        discount_type: discountType,
        discount_value: Number(discountValue),
        min_purchase: Number(minPurchase || 0),
      });

      setCode("");
      setDiscountValue(10);
      setMinPurchase(0);
      setShowModal(false);
      await loadCoupons();
    } catch (err: any) {
      setErrorMsg(err.message || "Error al crear el cupón");
    } finally {
      setSubmitting(false);
    }
  };

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      await toggleCoupon(id, !currentStatus);
      await loadCoupons();
    } catch (err) {
      console.error("Error al cambiar estado:", err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Estás seguro de eliminar este cupón?")) return;
    try {
      await deleteCoupon(id);
      await loadCoupons();
    } catch (err) {
      console.error("Error al eliminar cupón:", err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-bold text-[var(--adm-foreground)]">
            Cupones y Promociones
          </h1>
          <p className="text-xs text-[var(--adm-muted-foreground)]">
            Creá cupones de descuento porcentuales o de monto fijo para tus clientes.
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="inline-flex items-center space-x-2 px-4 py-2.5 bg-[#000000] hover:bg-[#303130] text-white text-xs font-semibold rounded-lg transition-all shadow-sm cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Crear Nuevo Cupón</span>
        </button>
      </div>

      {/* Lista de Cupones */}
      <div className="bg-[var(--adm-card)] border border-[var(--adm-border)] rounded-xl overflow-hidden shadow-xs">
        {loading ? (
          <div className="p-8 text-center text-xs text-[var(--adm-muted-foreground)]">
            Cargando cupones...
          </div>
        ) : coupons.length === 0 ? (
          <div className="p-12 text-center space-y-3">
            <Ticket className="w-10 h-10 text-[var(--adm-muted-foreground)] mx-auto" />
            <h3 className="text-sm font-semibold">No hay cupones creados</h3>
            <p className="text-xs text-[var(--adm-muted-foreground)]">
              Creá tu primer cupón de descuento para incentivar ventas.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#f5f3f1] border-b border-[var(--adm-border)] uppercase font-mono text-[10px] text-[var(--adm-muted-foreground)]">
                <tr>
                  <th className="p-4">Código</th>
                  <th className="p-4">Tipo</th>
                  <th className="p-4">Valor Descuento</th>
                  <th className="p-4">Monto Mínimo</th>
                  <th className="p-4">Estado</th>
                  <th className="p-4 text-right">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--adm-border)]">
                {coupons.map((coupon) => (
                  <tr key={coupon.id} className="hover:bg-black/5 transition-colors">
                    <td className="p-4 font-mono font-bold text-sm text-[var(--adm-foreground)]">
                      {coupon.code}
                    </td>
                    <td className="p-4">
                      {coupon.discount_type === "percentage" ? (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-blue-50 text-blue-800 font-semibold text-[11px]">
                          <Percent className="w-3 h-3" />
                          <span>Porcentaje</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded bg-emerald-50 text-emerald-800 font-semibold text-[11px]">
                          <DollarSign className="w-3 h-3" />
                          <span>Monto Fijo</span>
                        </span>
                      )}
                    </td>
                    <td className="p-4 font-semibold text-sm">
                      {coupon.discount_type === "percentage"
                        ? `${coupon.discount_value}% OFF`
                        : `$${Number(coupon.discount_value).toLocaleString("es-AR")}`}
                    </td>
                    <td className="p-4 font-mono text-xs">
                      {coupon.min_purchase > 0
                        ? `$${Number(coupon.min_purchase).toLocaleString("es-AR")}`
                        : "Sin mínimo"}
                    </td>
                    <td className="p-4">
                      <button
                        onClick={() => handleToggle(coupon.id, coupon.is_active)}
                        className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider cursor-pointer ${
                          coupon.is_active
                            ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {coupon.is_active ? "Activo" : "Inactivo"}
                      </button>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDelete(coupon.id)}
                        className="p-1.5 rounded hover:bg-rose-50 text-rose-600 transition-colors"
                        title="Eliminar cupón"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Modal Crear Cupón */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-[#e9e8e6] p-6 w-full max-w-md space-y-5 shadow-2xl text-[#1b1c1b]">
            <div className="flex items-center justify-between border-b border-[#e9e8e6] pb-3">
              <h3 className="font-serif text-lg font-bold">Crear Nuevo Cupón</h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-black font-bold text-sm"
              >
                ✕
              </button>
            </div>

            {errorMsg && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleCreateCoupon} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold mb-1 text-[#444748]">Código del Cupón *</label>
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value)}
                  placeholder="Ej: SABBATEX10 o BIENVENIDA"
                  className="w-full px-3 py-2.5 rounded-lg border border-[#e9e8e6] focus:outline-none focus:border-black uppercase font-mono font-bold"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold mb-1 text-[#444748]">Tipo de Descuento</label>
                  <select
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value as "percentage" | "fixed")}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e9e8e6] focus:outline-none focus:border-black"
                  >
                    <option value="percentage">Porcentaje (%)</option>
                    <option value="fixed">Monto Fijo ($)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold mb-1 text-[#444748]">
                    Valor ({discountType === "percentage" ? "%" : "$"}) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    step="any"
                    value={discountValue}
                    onChange={(e) => setDiscountValue(e.target.value ? Number(e.target.value) : "")}
                    className="w-full px-3 py-2.5 rounded-lg border border-[#e9e8e6] focus:outline-none focus:border-black font-mono font-bold"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold mb-1 text-[#444748]">Compra Mínima ($ ARS)</label>
                <input
                  type="number"
                  min="0"
                  value={minPurchase}
                  onChange={(e) => setMinPurchase(e.target.value ? Number(e.target.value) : "")}
                  placeholder="0 para sin mínimo"
                  className="w-full px-3 py-2.5 rounded-lg border border-[#e9e8e6] focus:outline-none focus:border-black font-mono"
                />
              </div>

              <div className="pt-3 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-lg"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-[#000000] hover:bg-[#303130] text-white font-semibold rounded-lg shadow-sm"
                >
                  {submitting ? "Guardando..." : "Guardar Cupón"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
