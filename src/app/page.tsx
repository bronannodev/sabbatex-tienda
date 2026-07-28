import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { getProducts, getStoreSettings } from "./admin/actions";
import {
  ArrowRight,
  MapPin,
  Clock,
  ChevronRight,
} from "lucide-react";
import { LocationMap } from "@/components/location-map";
import { InstagramReelSection } from "@/components/instagram-reel";

export const revalidate = 300; // Cache ISR de 5 minutos para cero consumo de Egress en visitas repetidas

export default async function HomePage() {
  const products = await getProducts();
  const settings = await getStoreSettings();
  const activeProducts = products.filter((p) => p.is_active);

  const fabCards = [
    {
      title: "Cortinas Roller EJEMPLO 1",
      desc: "Descripcion 1",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1000&auto=format&fit=crop",
      link: "/productos",
    },
    {
      title: "Toldos EJEMPLO 2",
      desc: "Descripcion 2",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
      link: "/productos",
    },
    {
      title: "Cerramientos EJEMPLO 3",
      desc: "Descripcion 3",
      img: "https://images.unsplash.com/photo-1540518614846-7ede433c517a?q=80&w=1000&auto=format&fit=crop",
      link: "/productos",
    },
  ];

  const projectList = [
    {
      title: "Residencia San Isidro — Roller Blackout Motorizadas",
      desc: "Instalación de cortinas automatizadas para ventanales de doble altura.",
      img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000&auto=format&fit=crop",
    },
    {
      title: "Terraza Corporativa Puerto Madero — Toldos Proyectantes Soltis",
      desc: "Protección solar para terraza corporativa con sensor automático.",
      img: "https://images.unsplash.com/photo-1540518614846-7ede433c517a?q=80&w=1000&auto=format&fit=crop",
    },
    {
      title: "Galería Exterior Pilar Nord — Cerramientos de Vinilo Náutico",
      desc: "Acondicionamiento térmico de galería exterior para uso todo el año.",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
    },
    {
      title: "Hotel Boutique Recoleta — Cortinados Ignífugos a Medida",
      desc: "Confección y montado de cortinados textiles ignífugos.",
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop",
    },
  ];

  const whatsappPhone = (settings?.whatsapp_phone || "+5492345665997").replace(/\D/g, "");
  const whatsappQuoteUrl = `https://wa.me/${whatsappPhone}?text=${encodeURIComponent("Hola! Quisiera solicitar una cotización.")}`;

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <Navbar />

      {/* 1. HERO COMPLETO HORIZONTAL CON ILUMINACIÓN SUTIL */}
      <section className="relative w-full h-[82vh] min-h-[540px] flex items-center justify-center text-center overflow-hidden bg-[#faf9f7]">
        {/* Imagen de Fondo Full Width con animación suave de respiración */}
        <img
          src="/Hero.png"
          alt="Sabbatex Arquitectura Textil — Cortinas y Toldos"
          className="absolute inset-0 w-full h-full object-cover opacity-70 scale-102 transition-transform duration-1000"
        />

        {/* Layer de Iluminación Ambiental Sutil */}
        <div className="absolute inset-0 subtle-hero-glow z-1" />

        {/* Degradado suave de oscurecimiento superior a difuminado con #faf9f7 en la base */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-[#faf9f7] z-2" />

        {/* Contenido del Hero: Texto + SOLO 2 Botones */}
        <div className="relative z-20 max-w-4xl px-4 sm:px-8 space-y-6 pt-10">
          <span className="text-xs font-mono uppercase tracking-widest text-[#e9e2d4] font-semibold drop-shadow-xs">
            Fabricación a medida
          </span>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.1] drop-shadow-md">
            Toldos lonas y cortinas directo de fabrica
          </h1>

          <p className="text-base sm:text-lg text-[#c8c6c5] max-w-2xl mx-auto leading-relaxed drop-shadow-xs">
            Sistemas de arquitectura textil para control solar, privacidad y confort térmico en residencias y negocios.
          </p>

          {/* SOLO 2 BOTONES */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/productos"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-md bg-white hover:bg-[#efeeec] text-black font-semibold text-sm transition-all shadow-lg active:scale-98"
            >
              <span>Ver Catálogo de Productos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href={whatsappQuoteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-8 py-4 rounded-md bg-[#000000]/80 hover:bg-[#000000] border border-white/30 text-white font-semibold text-sm backdrop-blur-xs transition-all active:scale-98"
            >
              <span>Solicitanos una Cotización</span>
            </a>
          </div>
        </div>
      </section>

      <main className="flex-1 space-y-28 page-transition">
        {/* 2. SECCIÓN: LO QUE FABRICAMOS (3 TARJETAS CON DIFUMINADO) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#625e54]">
              Nuestra produccion
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1b1c1b]">
              Que fabricamos...
            </h2>
            <p className="text-sm text-[#444748]">
              Soluciones textiles de alta calidad confeccionadas en nuestra fabrica de Saladillo.
            </p>
          </div>

          {/* 3 Cards con imagen completa y texto superpuesto con difuminado */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {fabCards.map((card, idx) => (
              <Link
                key={idx}
                href={card.link}
                className="group relative aspect-4/5 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-[#e9e8e6] flex flex-col justify-end p-6"
              >
                {/* Imagen de fondo de tarjeta */}
                <img
                  src={card.img}
                  alt={card.title}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Difuminado y degradado inferior para legibilidad perfecta */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent group-hover:from-black/95 transition-colors" />

                {/* Contenido flotante con blur */}
                <div className="relative z-10 space-y-2 text-white bg-white/10 backdrop-blur-md p-5 rounded-xl border border-white/20">
                  <h3 className="font-serif text-xl font-semibold leading-snug group-hover:text-[#e9e2d4] transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-[#c8c6c5] leading-relaxed line-clamp-2">
                    {card.desc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. SECCIÓN PROYECTOS REALIZADOS */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#625e54]">
                Obras & proyectos instalados
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1b1c1b]">
                Nuestros trabajos terminados
              </h2>
            </div>
            <Link
              href="/proyectos"
              className="inline-flex items-center space-x-1.5 text-xs font-semibold text-[#000000] hover:text-[#625e54] transition-colors font-mono uppercase tracking-wider"
            >
              <span>Ver mas trabajos</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projectList.map((project, idx) => (
              <div
                key={idx}
                className="group bg-white border border-[#e9e8e6] hover:border-[#c4c7c7] rounded-xl overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-500"
              >
                <div className="aspect-16/9 overflow-hidden bg-[#f5f3f1]">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
                  />
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-serif text-lg font-semibold text-[#1b1c1b] group-hover:text-[#625e54] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[#444748] leading-relaxed">
                    {project.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* REEL DE INSTAGRAM DESTACADO EN VIVO */}
        <InstagramReelSection reelUrl={settings?.instagram_reel_url} />

        {/* 5. SECCIÓN DE UBICACIÓN & DEGRADADO FUSIÓN CON EL FOOTER */}
        <section className="relative pt-16 pb-24 bg-gradient-to-b from-[#faf9f7] via-[#efeeec] to-[#1c1b1b] text-[#1b1c1b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Info Ubicación */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#625e54] font-semibold">
                Sede & Fábrica
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1b1c1b]">
                Visitanos en Saladillo
              </h2>
              <p className="text-sm text-[#444748] leading-relaxed">
                Contamos con nuestra fábrica propia en Saladillo, Buenos Aires, para la confección y colocación a medida de cortinas roller (Blackout y Sunscreen), toldos (en lona acrílica) y cerramientos de lona cristal. Ofrecemos asesoramiento y presupuestos sin cargo.
              </p>

              <div className="space-y-4 pt-2 text-xs text-[#1b1c1b]">
                <div className="flex items-start space-x-3 p-3 bg-white/80 backdrop-blur-xs rounded-lg border border-[#e9e8e6]">
                  <MapPin className="w-4 h-4 text-[#625e54] shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Fábrica & Atelier</span>
                    <span className="text-[#444748]">Saladillo, Provincia de Buenos Aires</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-white/80 backdrop-blur-xs rounded-lg border border-[#e9e8e6]">
                  <Clock className="w-4 h-4 text-[#625e54] shrink-0" />
                  <div>
                    <span className="font-bold block">Contacto Directo & WhatsApp</span>
                    <span className="text-[#444748]">+54 9 2345 66-5997 — Presupuestos sin cargo</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Visual Ubicación Card / Mapa Interactivo */}
            <div className="lg:col-span-6">
              <LocationMap heightClassName="h-[400px]" />
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER SIMPLIFICADO */}
      <Footer />
    </div>
  );
}
