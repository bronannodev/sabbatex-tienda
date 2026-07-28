import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { getStoreSettings } from "@/app/admin/actions";
import { InstagramReelSection } from "@/components/instagram-reel";

export const revalidate = 300;

export default async function ProyectosPage() {
  const settings = await getStoreSettings();

  const projects = [
    {
      title: "Proyecto 1",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
      desc: "Instalación de cortinas automatizadas para ventanales de doble altura con integración domótica.",
    },
    {
      title: "Protecto 2",
      img: "https://images.unsplash.com/photo-1540518614846-7ede433c517a?q=80&w=1000&auto=format&fit=crop",
      desc: "Protección solar para terraza corporativa con sensor automático de viento y lluvia.",
    },
    {
      title: "Proyecto 3",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop",
      desc: "Acondicionamiento térmico de galería exterior para uso durante todo el año.",
    },
    {
      title: "Proyecto 4",
      img: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1000&auto=format&fit=crop",
      desc: "Confección y montado de cortinados textiles ignífugos para 24 habitaciones.",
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="group bg-white border border-[#e9e8e6] hover:border-[#c4c7c7] rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col"
            >
              <div className="aspect-16/10 overflow-hidden bg-[#f5f3f1]">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
              </div>

              <div className="p-6 space-y-2">
                <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1b1c1b] group-hover:text-[#625e54] transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-[#444748] leading-relaxed">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Sección Reel de Instagram Dinámico */}
        <InstagramReelSection reelUrl={settings?.instagram_reel_url} />
      </main>
      <Footer />
    </div>
  );
}
