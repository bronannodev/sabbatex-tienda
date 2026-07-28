"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Product, Category } from "@/types/database";
import { useCart } from "@/context/cart-context";
import {
  Search,
  ShoppingCart,
  Share2,
  GitCompare,
  Heart,
  Trophy,
  ShieldCheck,
  Truck,
  Headphones,
  Check,
} from "lucide-react";

interface ProductCatalogClientProps {
  initialProducts: Product[];
  categories: Category[];
}

export default function ProductCatalogClient({
  initialProducts,
  categories,
}: ProductCatalogClientProps) {
  const { addItem } = useCart();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [addedId, setAddedId] = useState<string | null>(null);

  const filteredProducts = initialProducts.filter((p) => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat =
      selectedCategory === "all" || p.category_id === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const handleAddToCart = (product: Product, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (product.stock === 0) return;

    addItem(product, 1);
    setAddedId(product.id);
    setTimeout(() => setAddedId(null), 1500);
  };

  return (
    <div className="space-y-16">
      {/* 1. Hero Banner (Fondo estilo Furniro con tarjeta cálida #FFF3E3) */}
      <section className="relative w-full h-[520px] rounded-2xl overflow-hidden bg-cover bg-center flex items-center justify-end p-6 sm:p-12 shadow-sm"
        style={{
          backgroundImage: "url('/design-references/banner.png'), url('https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop')"
        }}
      >
        <div className="bg-[#FFF3E3] max-w-lg p-8 sm:p-12 rounded-xl shadow-lg space-y-4 text-[#3A3A3A]">
          <span className="text-xs font-bold tracking-widest uppercase text-[#3A3A3A] font-mono">
            Novedades Exclusivas
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#B88E2F] leading-tight">
            Descubre Nuestra Nueva Colección
          </h1>
          <p className="text-sm text-[#545454] leading-relaxed">
            Diseños elegantes, materiales de primera calidad y acabados superiores pensados para tu confort.
          </p>
          <div className="pt-2">
            <a
              href="#catalogo"
              className="inline-block bg-[#B88E2F] hover:bg-[#A07B27] text-white font-bold text-xs tracking-wider uppercase px-8 py-4 rounded-xs transition-colors shadow-md"
            >
              Comprar Ahora
            </a>
          </div>
        </div>
      </section>

      {/* 2. Categorías Principales */}
      <section className="space-y-8 text-center max-w-7xl mx-auto px-4">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#3A3A3A]">
            Explora las Categorías
          </h2>
          <p className="text-sm text-[#898989] mt-1">
            Encuentra exactamente lo que necesitas para tu espacio
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.slice(0, 3).map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="group space-y-4 text-center cursor-pointer"
            >
              <div className="aspect-3/4 rounded-xl overflow-hidden bg-[#F4F5F7] shadow-xs relative">
                <img
                  src={
                    idx === 0
                      ? "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=600&auto=format&fit=crop"
                      : idx === 1
                      ? "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=600&auto=format&fit=crop"
                      : "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=600&auto=format&fit=crop"
                  }
                  alt={cat.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg font-bold text-[#3A3A3A] group-hover:text-[#B88E2F] transition-colors">
                {cat.name}
              </h3>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Catálogo de Productos */}
      <section id="catalogo" className="space-y-8 max-w-7xl mx-auto px-4">
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#3A3A3A]">
            Nuestros Productos
          </h2>
        </div>

        {/* Barra de Búsqueda y Filtros de Categoría */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-[#FAF3EA] p-4 rounded-xl">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-[#898989] absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white border border-[#E8E8E8] rounded-lg pl-9 pr-4 py-2 text-sm text-[#3A3A3A] focus:outline-none focus:border-[#B88E2F]"
            />
          </div>

          <div className="flex items-center space-x-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedCategory === "all"
                  ? "bg-[#B88E2F] text-white"
                  : "bg-white text-[#3A3A3A] hover:bg-gray-100"
              }`}
            >
              Todos ({initialProducts.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  selectedCategory === cat.id
                    ? "bg-[#B88E2F] text-white"
                    : "bg-white text-[#3A3A3A] hover:bg-gray-100"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grilla de Tarjetas estilo Furniro (#F4F5F7 con hover overlay) */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 text-[#898989] space-y-2 bg-[#F4F5F7] rounded-xl">
            <p className="text-base font-semibold text-[#3A3A3A]">No hay productos disponibles</p>
            <p className="text-xs">Prueba seleccionando otra categoría o cambiando la búsqueda.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product) => {
              const isOutOfStock = product.stock === 0;
              const isJustAdded = addedId === product.id;

              return (
                <div
                  key={product.id}
                  className="group bg-[#F4F5F7] rounded-xs overflow-hidden flex flex-col justify-between relative shadow-xs hover:shadow-md transition-shadow"
                >
                  {/* Top Image Container */}
                  <Link
                    href={`/product/${product.id}`}
                    className="block relative aspect-square bg-[#E8E8E8] overflow-hidden"
                  >
                    {product.images && product.images.length > 0 ? (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#898989]">
                        <ShoppingCart className="w-12 h-12 text-gray-300" />
                      </div>
                    )}

                    {/* Circular Badge (-30% / Nuevo) */}
                    <div className="absolute top-4 right-4">
                      {isOutOfStock ? (
                        <span className="w-12 h-12 rounded-full bg-[#E97171] text-white text-[11px] font-bold flex items-center justify-center shadow-md">
                          Agotado
                        </span>
                      ) : (
                        <span className="w-12 h-12 rounded-full bg-[#2EC4B6] text-white text-[11px] font-bold flex items-center justify-center shadow-md">
                          Nuevo
                        </span>
                      )}
                    </div>

                    {/* Hover Overlay estilo Figma UI Kit */}
                    <div className="absolute inset-0 bg-[#3A3A3A]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 space-y-4">
                      <button
                        onClick={(e) => handleAddToCart(product, e)}
                        disabled={isOutOfStock}
                        className={`w-44 py-3 bg-white hover:bg-[#B88E2F] text-[#B88E2F] hover:text-white font-bold text-xs uppercase transition-colors shadow-md flex items-center justify-center space-x-2 ${
                          isOutOfStock ? "opacity-50 cursor-not-allowed" : ""
                        }`}
                      >
                        {isJustAdded ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600" />
                            <span>¡Agregado!</span>
                          </>
                        ) : (
                          <span>Añadir al Carrito</span>
                        )}
                      </button>

                      <div className="flex items-center space-x-4 text-white text-xs font-semibold">
                        <button className="flex items-center space-x-1 hover:text-[#B88E2F] transition-colors">
                          <Share2 className="w-3.5 h-3.5" />
                          <span>Compartir</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:text-[#B88E2F] transition-colors">
                          <GitCompare className="w-3.5 h-3.5" />
                          <span>Comparar</span>
                        </button>
                        <button className="flex items-center space-x-1 hover:text-[#B88E2F] transition-colors">
                          <Heart className="w-3.5 h-3.5" />
                          <span>Me gusta</span>
                        </button>
                      </div>
                    </div>
                  </Link>

                  {/* Bottom Product Info */}
                  <div className="p-4 space-y-1">
                    <Link
                      href={`/product/${product.id}`}
                      className="block font-bold text-lg text-[#3A3A3A] hover:text-[#B88E2F] truncate transition-colors"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-[#898989] truncate">
                      {product.description || product.category?.name || "Calidad Garantizada"}
                    </p>
                    <div className="pt-2 flex items-center justify-between">
                      <span className="text-base font-bold text-[#3A3A3A]">
                        ${product.price.toLocaleString("es-AR", { minimumFractionDigits: 2 })}
                      </span>
                      {product.stock > 0 && (
                        <span className="text-[10px] text-[#898989]">
                          Stock: {product.stock}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* 4. Features Bar (#FAF3EA exactamente como la plantilla de Figma) */}
      <section className="bg-[#FAF3EA] py-16 px-6 sm:px-12 border-t border-[#E8E8E8]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-center space-x-4">
            <Trophy className="w-12 h-12 text-[#242424] shrink-0" />
            <div>
              <h4 className="text-lg font-bold text-[#242424]">Alta Calidad</h4>
              <p className="text-xs text-[#898989]">Elaborado con los mejores materiales</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <ShieldCheck className="w-12 h-12 text-[#242424] shrink-0" />
            <div>
              <h4 className="text-lg font-bold text-[#242424]">Garantía Protegida</h4>
              <p className="text-xs text-[#898989]">Más de 2 años de cobertura</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Truck className="w-12 h-12 text-[#242424] shrink-0" />
            <div>
              <h4 className="text-lg font-bold text-[#242424]">Envíos Rápidos</h4>
              <p className="text-xs text-[#898989]">Coordinación directa por WhatsApp</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Headphones className="w-12 h-12 text-[#242424] shrink-0" />
            <div>
              <h4 className="text-lg font-bold text-[#242424]">Soporte 24/7</h4>
              <p className="text-xs text-[#898989]">Atención personalizada e inmediata</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
