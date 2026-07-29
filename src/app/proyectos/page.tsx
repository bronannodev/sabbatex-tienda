import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getStoreSettings } from "@/app/admin/actions";
import { InstagramReelSection } from "@/components/instagram-reel";
import { ProjectsGrid } from "@/components/projects-grid";

export const revalidate = 300;

export default async function ProyectosPage() {
  const settings = await getStoreSettings();

  const projects = [
    {
      alt: "Trabajo realizado de cerramientos y toldos por Sabbatex",
      img: "/trabajos/Trabajos1.webp",
    },
    {
      alt: "Instalación de cortinas y control solar por Sabbatex",
      img: "/trabajos/Trabajos2.webp",
    },
    {
      alt: "Confección e instalación de toldos a medida por Sabbatex",
      img: "/trabajos/Trabajos3.webp",
    },
    {
      alt: "Proyecto de arquitectura textil y protección solar por Sabbatex",
      img: "/trabajos/Trabajos4.webp",
    },
    {
      alt: "Cortinas y toldos de la línea hogar por Sabbatex",
      img: "/trabajos/Linea hogar.webp",
    },
    {
      alt: "Toldos de brazos invisibles instalados por Sabbatex",
      img: "/trabajos/Toldos brazos invisibles 2.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-12 space-y-12 page-transition">
        {/* Header */}
        <div className="space-y-4 border-b border-[#e9e8e6] pb-8 text-center max-w-3xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[#625e54]">
            Portfolio de instalaciones
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#1b1c1b]">
            Conoce nuestra forma de trabajar
          </h1>
          <p className="text-sm text-[#444748]">
            Proyectos residenciales y comerciales donde la arquitectura y los sistemas textiles Sabbatex conviven en armonía.
          </p>
        </div>

        <ProjectsGrid items={projects} aspectClass="aspect-16/10" />

        {/* Sección Reel de Instagram Dinámico */}
        <InstagramReelSection reelUrl={settings?.instagram_reel_url} />
      </main>
      <Footer />
    </div>
  );
}
