"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/cart-context";
import {
  ShoppingBag,
  X,
  Trash2,
  ArrowRight,
  Sparkles,
} from "lucide-react";

export function CartDrawer() {
  const router = useRouter();
  const {
    items,
    removeItem,
    updateQuantity,
    isCartOpen,
    setIsCartOpen,
    totalAmount,
  } = useCart();

  if (!isCartOpen) return null;

  const handleGoToCheckout = () => {
    setIsCartOpen(false);
    router.push("/checkout");
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartOpen(false)}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#faf9f7] flex flex-col justify-between text-[#1b1c1b] shadow-2xl border-l border-[#e9e8e6]">
          {/* Header */}
          <div className="p-5 border-b border-[#e9e8e6] bg-white flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-[#000000]" />
              <h2 className="text-base font-serif font-semibold text-[#1b1c1b]">
                Tu Cotización
              </h2>
              <span className="text-xs px-2 py-0.5 rounded bg-[#f5f3f1] text-[#444748] font-mono">
                {items.length} ítems
              </span>
            </div>
            <button
              onClick={() => setIsCartOpen(false)}
              className="p-1.5 rounded-md text-[#747878] hover:text-[#000000] hover:bg-[#efeeec] transition-colors"
              aria-label="Cerrar carrito"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Items List */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center text-[#747878] space-y-3 py-16">
                <ShoppingBag className="w-12 h-12 text-[#c4c7c7]" />
                <p className="text-sm font-medium">Tu cotización está vacía</p>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="text-xs text-[#000000] font-semibold underline hover:text-[#625e54]"
                >
                  Explorar Catálogo de Productos
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#625e54] font-semibold">
                    Productos Agregados
                  </p>
                </div>

                {items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-3.5 p-3.5 bg-white rounded-xl border border-[#e9e8e6] shadow-2xs"
                  >
                    {item.product.images && item.product.images.length > 0 ? (
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-16 h-16 object-cover rounded-lg bg-[#f5f3f1] shrink-0 border border-[#e9e8e6]"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-lg bg-[#f5f3f1] flex items-center justify-center text-gray-400 shrink-0">
                        <ShoppingBag className="w-6 h-6" />
                      </div>
                    )}

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-semibold font-serif text-[#1b1c1b] truncate">
                        {item.product.name}
                      </h4>
                      {item.selectedVariant && (
                        <p className="text-[10px] text-[#444748] font-mono mt-0.5">
                          {Object.entries(item.selectedVariant)
                            .map(([k, v]) => `${k}: ${v}`)
                            .join(" | ")}
                        </p>
                      )}
                      <div className="flex items-center space-x-2 mt-1">
                        <span className="text-[11px] text-[#747878]">{item.quantity} x</span>
                        <span className="text-xs font-bold text-[#1b1c1b]">
                          ${item.product.price.toLocaleString("es-AR")}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-col items-end space-y-2">
                      <div className="flex items-center space-x-1 bg-[#f5f3f1] border border-[#e9e8e6] rounded px-1.5 py-0.5 text-xs font-mono">
                        <button
                          onClick={() => updateQuantity(idx, item.quantity - 1)}
                          className="text-[#747878] hover:text-[#000000] px-1 font-bold"
                          aria-label="Disminuir cantidad"
                        >
                          -
                        </button>
                        <span className="w-4 text-center font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(idx, item.quantity + 1)}
                          className="text-[#747878] hover:text-[#000000] px-1 font-bold"
                          aria-label="Aumentar cantidad"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(idx)}
                        className="text-[#747878] hover:text-rose-600 p-0.5 transition-colors"
                        title="Eliminar ítem"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Subtotal & Action to Checkout */}
          {items.length > 0 && (
            <div className="p-5 border-t border-[#e9e8e6] bg-white space-y-4 shrink-0">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#444748] font-mono uppercase text-xs">Total Estimado</span>
                <span className="text-xl font-bold font-sans text-[#1b1c1b]">
                  ${totalAmount.toLocaleString("es-AR", { minimumFractionDigits: 2 })}
                </span>
              </div>

              <div className="space-y-2">
                <button
                  onClick={handleGoToCheckout}
                  className="w-full inline-flex items-center justify-center space-x-2 bg-[#000000] hover:bg-[#303130] text-white font-semibold text-xs py-3.5 rounded-xl transition-colors shadow-md"
                >
                  <span>Iniciar Checkout / Finalizar Pedido</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="w-full text-center text-xs text-[#747878] hover:text-[#1b1c1b] py-1 font-medium"
                >
                  Seguir explorando productos
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
