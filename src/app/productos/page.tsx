import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getProducts, getCategories } from "../admin/actions";
import CatalogClient from "@/components/catalog-client";

export const revalidate = 300;

export default async function ProductosPage() {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  const activeProducts = products.filter((p) => p.is_active);

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-10 space-y-8 page-transition">
        {/* Header Breadcrumb & Title */}
        <div className="space-y-3 border-b border-[#e9e8e6] pb-6">
          <span className="text-xs font-mono uppercase tracking-widest text-[#625e54]">
            Catálogo completo
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1b1c1b]">
            Descubri todos los productos que tenemos
          </h1>
          <p className="text-sm text-[#444748] max-w-2xl">
            Explora nuestra línea de productos o solicita la confección a medida de tu idea.
          </p>
        </div>

        <CatalogClient initialProducts={activeProducts} categories={categories} />
      </main>
      <Footer />
    </div>
  );
}
