"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product } from "@/types/database";
import { useCart } from "@/context/cart-context";
import {
  ChevronRight,
  Plus,
  Minus,
  ShoppingBag,
  Check,
  ShieldCheck,
  Ruler,
  Sun,
  Layers,
  Sparkles,
} from "lucide-react";

export default function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [selectedImage, setSelectedImage] = useState<string>(
    product.images && product.images.length > 0 ? product.images[0] : ""
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  // Ancho y alto para cotización de cortinas/toldos a medida (opcional)
  const [widthCm, setWidthCm] = useState<number>(140);
  const [heightCm, setHeightCm] = useState<number>(180);

  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    if (product.variants && Array.isArray(product.variants)) {
      product.variants.forEach((v) => {
        if (v.options && v.options.length > 0) {
          initial[v.name] = v.options[0];
        }
      });
    }
    return initial;
  });

  const isOutOfStock = product.stock === 0;

  const handleVariantSelect = (variantName: string, optionValue: string) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [variantName]: optionValue,
    }));
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    const customSpecs = {
      ...selectedVariants,
      Medidas: `${widthCm}cm x ${heightCm}cm`,
    };
    addItem(product, quantity, customSpecs);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="space-y-12 text-[#1b1c1b]">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-xs text-[#747878] font-sans">
        <Link href="/" className="hover:text-[#000000] transition-colors">
          Inicio
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href="/productos" className="hover:text-[#000000] transition-colors">
          Productos
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#000000] font-semibold">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-white border border-[#e9e8e6] rounded-2xl p-6 sm:p-10 shadow-xs">
        {/* Left: Gallery (5 cols) */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square bg-[#f5f3f1] border border-[#e9e8e6] rounded-xl overflow-hidden relative">
            {selectedImage ? (
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[#747878]">
                <ShoppingBag className="w-16 h-16 text-[#c4c7c7]" />
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {product.images && product.images.length > 1 && (
            <div className="flex items-center space-x-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border bg-[#f5f3f1] shrink-0 transition-all ${
                    selectedImage === img
                      ? "border-[#000000] ring-2 ring-[#000000]/10"
                      : "border-[#e9e8e6] opacity-70 hover:opacity-100"
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Architectural Details (6 cols) */}
        <div className="lg:col-span-6 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              {product.category?.name && (
                <span className="px-3 py-1 rounded bg-[#e9e2d4] text-[#625e54] text-xs font-mono font-semibold uppercase tracking-wider">
                  {product.category.name}
                </span>
              )}
              <span className="text-xs font-mono text-[#747878]">
                SKU: SBX-{product.id.slice(0, 6).toUpperCase()}
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1b1c1b] tracking-tight">
              {product.name}
            </h1>

            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-bold font-sans text-[#1b1c1b]">
                ${product.price.toLocaleString("es-AR", { minimumFractionDigits: 2 })}
              </span>
              <span className="text-xs text-[#747878]">/ Unidad o m² base</span>
            </div>

            <p className="text-sm text-[#444748] leading-relaxed border-t border-[#efeeec] pt-4 whitespace-pre-line">
              {product.description || "Sistema textil de precisión diseñado para el control térmico y solar de grandes luces."}
            </p>

            {/* Variantes de Tela / Color */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-3 pt-3 border-t border-[#efeeec]">
                {product.variants.map((variant, vIdx) => (
                  <div key={vIdx} className="space-y-2">
                    <span className="text-xs font-mono font-semibold uppercase text-[#444748] tracking-wider">
                      {variant.name}:
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {variant.options.map((option, oIdx) => {
                        const isSelected = selectedVariants[variant.name] === option;
                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleVariantSelect(variant.name, option)}
                            className={`px-3 py-1.5 rounded-md text-xs font-medium font-sans border transition-all ${
                              isSelected
                                ? "bg-[#000000] text-white border-[#000000] shadow-sm"
                                : "bg-[#faf9f7] text-[#1b1c1b] border-[#c4c7c7] hover:border-[#000000]"
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Cotizador de Medidas Personalizadas */}
            <div className="space-y-3 pt-4 border-t border-[#efeeec] bg-[#faf9f7] p-4 rounded-xl border border-[#e9e8e6]">
              <div className="flex items-center space-x-2 text-xs font-mono font-semibold uppercase text-[#625e54]">
                <Ruler className="w-4 h-4" />
                <span>Configurar Medidas para Confección</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[11px] font-mono text-[#747878] block">Ancho (cm)</label>
                  <input
                    type="number"
                    value={widthCm}
                    onChange={(e) => setWidthCm(Number(e.target.value))}
                    className="w-full bg-white border border-[#c4c7c7] rounded-md px-3 py-1.5 text-xs text-[#1b1c1b]"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-[#747878] block">Alto (cm)</label>
                  <input
                    type="number"
                    value={heightCm}
                    onChange={(e) => setHeightCm(Number(e.target.value))}
                    className="w-full bg-white border border-[#c4c7c7] rounded-md px-3 py-1.5 text-xs text-[#1b1c1b]"
                  />
                </div>
              </div>
              <p className="text-[11px] text-[#747878]">
                Área estimada: <strong className="text-[#1b1c1b] font-mono">{((widthCm * heightCm) / 10000).toFixed(2)} m²</strong>
              </p>
            </div>
          </div>

          {/* Acciones */}
          <div className="space-y-4 pt-4 border-t border-[#efeeec]">
            <div className="flex items-center space-x-4">
              <span className="text-xs font-mono uppercase text-[#747878]">Cantidad:</span>
              <div className="inline-flex items-center space-x-2 bg-[#faf9f7] border border-[#c4c7c7] rounded-md px-3 py-1 font-mono">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={isOutOfStock || quantity <= 1}
                  className="text-[#747878] hover:text-[#000000] px-1 font-bold disabled:opacity-30"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-6 text-center text-xs font-bold text-[#1b1c1b]">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={isOutOfStock || quantity >= product.stock}
                  className="text-[#747878] hover:text-[#000000] px-1 font-bold disabled:opacity-30"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2.5">
              <button
                onClick={handleAddToCart}
                disabled={isOutOfStock}
                className={`w-full py-3.5 rounded-md font-semibold text-sm transition-all shadow-md flex items-center justify-center space-x-2 ${
                  added
                    ? "bg-emerald-700 text-white"
                    : isOutOfStock
                    ? "bg-[#efeeec] text-[#747878] cursor-not-allowed"
                    : "bg-[#000000] hover:bg-[#303130] text-white"
                }`}
              >
                {added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>¡Añadido a la Cotización!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>
                      {isOutOfStock ? "Producto Agotado" : `Añadir a Cotización • $${(product.price * quantity).toLocaleString("es-AR")}`}
                    </span>
                  </>
                )}
              </button>

              <a
                href={`https://wa.me/5492345665997?text=${encodeURIComponent(
                  `Hola! Quisiera consultar directamente sobre el producto: ${product.name} (SKU: SBX-${product.id.slice(0, 6).toUpperCase()})`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-md font-semibold text-xs transition-all border border-emerald-600/40 text-emerald-800 bg-emerald-50/70 hover:bg-emerald-100/80 flex items-center justify-center space-x-2"
              >
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Consulta Directa por WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
