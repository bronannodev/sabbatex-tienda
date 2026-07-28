"use client";

import React, { useState } from "react";
import { Product, Category } from "@/types/database";
import { ProductCard } from "@/components/product-card";
import { Search, Filter, SlidersHorizontal, Package } from "lucide-react";

interface CatalogClientProps {
  initialProducts: Product[];
  categories: Category[];
}

export default function CatalogClient({
  initialProducts,
  categories,
}: CatalogClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("default");

  const filteredProducts = initialProducts
    .filter((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCat =
        selectedCategory === "all" || p.category_id === selectedCategory;
      return matchesSearch && matchesCat;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      return 0;
    });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Sidebar de Filtros (Fijado en escritorio) */}
      <aside className="lg:col-span-3 space-y-6 bg-white border border-[#e9e8e6] rounded-xl p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-[#efeeec] pb-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#000000]" />
            <h3 className="font-serif text-lg font-semibold text-[#1b1c1b]">Filtros</h3>
          </div>
          {(selectedCategory !== "all" || searchTerm) && (
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchTerm("");
              }}
              className="text-xs text-[#625e54] underline hover:text-[#000000]"
            >
              Limpiar
            </button>
          )}
        </div>

        {/* Buscador */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#444748] font-mono">
            Buscar Producto
          </label>
          <div className="relative">
            <Search className="w-4 h-4 text-[#747878] absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Buscar cortinas, toldos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#faf9f7] border border-[#c4c7c7] focus:border-[#000000] rounded-md pl-9 pr-3 py-2 text-xs text-[#1b1c1b] focus:outline-none"
            />
          </div>
        </div>

        {/* Categorías */}
        <div className="space-y-2">
          <label className="text-xs font-semibold uppercase tracking-wider text-[#444748] font-mono">
            Categorías
          </label>
          <div className="space-y-1">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                selectedCategory === "all"
                  ? "bg-[#e9e2d4] text-[#000000] font-semibold"
                  : "text-[#444748] hover:bg-[#efeeec] hover:text-[#000000]"
              }`}
            >
              <span>Todas las Categorías</span>
              <span className="font-mono text-[10px] text-[#747878]">{initialProducts.length}</span>
            </button>

            {categories.map((cat) => {
              const count = initialProducts.filter((p) => p.category_id === cat.id).length;
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-xs font-medium transition-colors ${
                    isSelected
                      ? "bg-[#e9e2d4] text-[#000000] font-semibold"
                      : "text-[#444748] hover:bg-[#efeeec] hover:text-[#000000]"
                  }`}
                >
                  <span className="truncate">{cat.name}</span>
                  <span className="font-mono text-[10px] text-[#747878]">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="lg:col-span-9 space-y-6">
        {/* Sorting & Stats Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-white border border-[#e9e8e6] rounded-xl p-4 shadow-xs">
          <span className="text-xs text-[#444748]">
            Mostrando <strong className="text-[#1b1c1b] font-bold">{filteredProducts.length}</strong> de {initialProducts.length} productos
          </span>

          <div className="flex items-center space-x-2">
            <SlidersHorizontal className="w-4 h-4 text-[#747878]" />
            <span className="text-xs text-[#444748] font-mono">Ordenar por:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-[#faf9f7] border border-[#c4c7c7] rounded-md px-3 py-1.5 text-xs text-[#1b1c1b] focus:outline-none"
            >
              <option value="default">Relevancia / Destacados</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#e9e8e6] rounded-xl p-16 text-center text-[#747878] space-y-3 shadow-xs">
            <Package className="w-12 h-12 mx-auto text-[#c4c7c7]" />
            <p className="text-base font-serif text-[#1b1c1b]">No se encontraron productos</p>
            <p className="text-xs">Intenta modificar los términos de búsqueda o los filtros seleccionados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
