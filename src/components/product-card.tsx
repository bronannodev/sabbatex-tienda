"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types/database";
import { useCart } from "@/context/cart-context";
import { Check, Plus, ArrowRight, Image as ImageIcon } from "lucide-react";

import { useToast } from "@/context/toast-context";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [added, setAdded] = useState(false);

  const isOutOfStock = product.stock === 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isOutOfStock) return;

    addItem(product, 1);
    setAdded(true);
    showToast("Producto añadido", `${product.name} fue agregado a tu cotización.`);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="group bg-white border border-[#e9e8e6] hover:border-[#c4c7c7] rounded-lg overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
      {/* Thumbnail Container */}
      <Link
        href={`/producto/${product.id}`}
        className="block relative aspect-4/3 bg-[#f5f3f1] overflow-hidden"
      >
        {product.images && product.images.length > 0 ? (
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-[#747878] bg-[#efeeec]">
            <ImageIcon className="w-10 h-10 text-[#c4c7c7]" />
          </div>
        )}

        {/* Badges */}
        {isOutOfStock && (
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 rounded bg-[#ba1a1a] text-white text-[10px] font-mono font-semibold uppercase">
              Sin Stock
            </span>
          </div>
        )}
      </Link>

      {/* Info Section */}
      <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          {product.category?.name && (
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#444748]">
              {product.category.name}
            </span>
          )}
          <Link
            href={`/producto/${product.id}`}
            className="block font-serif text-xl font-medium text-[#1b1c1b] group-hover:text-[#625e54] transition-colors line-clamp-1"
          >
            {product.name}
          </Link>
          <p className="text-xs text-[#444748] line-clamp-2 leading-relaxed">
            {product.description || "Fabricación a medida con materiales de calidad garantizada."}
          </p>
        </div>

        {/* Price & CTA */}
        <div className="pt-4 border-t border-[#efeeec] flex items-center justify-between">
          <div>
            <span className="text-[10px] font-mono uppercase text-[#747878] block">Desde</span>
            <span className="text-lg font-bold font-sans text-[#1b1c1b]">
              ${product.price.toLocaleString("es-AR", { minimumFractionDigits: 2 })}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`p-2.5 rounded-md transition-colors ${
                added
                  ? "bg-emerald-700 text-white"
                  : isOutOfStock
                  ? "bg-[#efeeec] text-[#747878] cursor-not-allowed"
                  : "bg-[#e9e2d4] hover:bg-[#625e54] text-[#1b1c1b] hover:text-white"
              }`}
              title="Agregar al carrito"
            >
              {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            </button>

            <Link
              href={`/producto/${product.id}`}
              className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-md bg-[#000000] hover:bg-[#303130] text-white text-xs font-semibold transition-colors"
            >
              <span>Ver</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
