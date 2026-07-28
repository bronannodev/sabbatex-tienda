import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createPublicClient } from "@/lib/supabase/server";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import ProductDetailClient from "@/components/product-detail-client";
import { Product } from "@/types/database";

export const revalidate = 300;

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
    console.warn("Supabase env variables are missing during build. Skipping static page generation.");
    return [];
  }

  const supabase = createPublicClient();
  const { data } = await supabase
    .from("products")
    .select("id")
    .eq("is_active", true)
    .limit(100);

  return (data || []).map((p) => ({ id: p.id }));
}

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const productId = resolvedParams.id;

  const supabase = createPublicClient();
  const { data: product } = await supabase
    .from("products")
    .select("name, description, price, images")
    .eq("id", productId)
    .maybeSingle();

  if (!product) {
    return {
      title: "Producto no encontrado | Sabbatex",
      description: "El producto solicitado no está disponible en la tienda.",
    };
  }

  const title = `${product.name} | Sabbatex Toldos y Cortinas`;
  const description =
    product.description ||
    `Cotizá a medida ${product.name} directo de fábrica en Sabbatex Saladillo. Calidad premium y colocación a medida.`;
  const mainImage = product.images?.[0] || "/Hero.png";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: mainImage, width: 1200, height: 630, alt: product.name }],
      type: "website",
      locale: "es_AR",
      siteName: "Sabbatex",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [mainImage],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const resolvedParams = await params;
  const productId = resolvedParams.id;

  const supabase = createPublicClient();
  const { data: product, error } = await supabase
    .from("products")
    .select("*, category:categories(*)")
    .eq("id", productId)
    .single();

  if (error || !product) {
    notFound();
  }

  // Schema.org Product Structured Data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || "Sistema textil de precisión diseñado para el control térmico y solar.",
    image: product.images || [],
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "ARS",
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      seller: {
        "@type": "Organization",
        name: "Sabbatex Toldos, Lonas y Cortinas",
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-10 space-y-8">
        <ProductDetailClient product={product as Product} />
      </main>
      <Footer />
    </div>
  );
}
