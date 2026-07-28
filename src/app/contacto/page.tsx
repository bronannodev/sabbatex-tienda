import React from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Phone, MapPin, MessageSquare, Globe, ShieldCheck } from "lucide-react";
import { LocationMap } from "@/components/location-map";

export const revalidate = 300;

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-10 space-y-8 page-transition">
        {/* Header simple */}
        <div className="space-y-2 border-b border-[#e9e8e6] pb-6 text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-widest text-[#625e54]">
            Sabbatex — Toldos, Lonas y Cortinas
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#1b1c1b]">
            Contacto & Ubicación
          </h1>
          <p className="text-sm text-[#444748]">
            Asesoramiento y presupuestos sin cargo en Saladillo y la región.
          </p>
        </div>

        {/* Grid de 2 columnas: Información de Contacto + Mapa */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Tarjeta de Información de Contacto (5 columnas) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-white border border-[#e9e8e6] p-6 sm:p-8 rounded-2xl shadow-xs">
            <div className="space-y-6">
              <div className="space-y-1 border-b border-[#e9e8e6] pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-[#625e54] font-semibold">
                  Atención Directa
                </span>
                <h2 className="font-serif text-2xl font-semibold text-[#1b1c1b]">
                  Sabbatex Saladillo
                </h2>
              </div>

              <div className="space-y-4 text-sm text-[#1b1c1b]">
                {/* Teléfono / WhatsApp */}
                <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-[#faf9f7] border border-[#e9e8e6]">
                  <Phone className="w-5 h-5 text-[#625e54] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono uppercase text-[#747878] block">Teléfono / WhatsApp</span>
                    <span className="font-bold text-base">+54 9 2345 66-5997</span>
                  </div>
                </div>

                {/* Ubicación */}
                <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-[#faf9f7] border border-[#e9e8e6]">
                  <MapPin className="w-5 h-5 text-[#625e54] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono uppercase text-[#747878] block">Fábrica & Showroom</span>
                    <span className="font-semibold text-xs text-[#1b1c1b]">Saladillo, Provincia de Buenos Aires, Argentina</span>
                  </div>
                </div>

                {/* Facebook */}
                <div className="flex items-start space-x-3.5 p-3 rounded-xl bg-[#faf9f7] border border-[#e9e8e6]">
                  <Globe className="w-5 h-5 text-[#625e54] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-mono uppercase text-[#747878] block">Redes Sociales</span>
                    <a
                      href="https://www.facebook.com/p/Sabbatex-Cortinas-Y-Toldos-100064835688109/"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold text-xs text-[#1b1c1b] hover:underline"
                    >
                      Facebook Oficial Sabbatex
                    </a>
                  </div>
                </div>

                {/* Presupuestos Sin Cargo */}
                <div className="flex items-center space-x-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs font-medium">
                  <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Presupuestos y asesoramiento técnico sin cargo.</span>
                </div>
              </div>
            </div>

            {/* Botón Acción WhatsApp Directo */}
            <a
              href="https://wa.me/5492345665997?text=Hola%20Sabbatex!%20Quisiera%20recibir%20asesoramiento%20y%20presupuesto%20sin%20cargo."
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center space-x-2 bg-[#1c1b1b] hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-colors shadow-md mt-4"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Contactar por WhatsApp</span>
            </a>
          </div>

          {/* Mapa Interactivo (7 columnas) */}
          <div className="lg:col-span-7 flex flex-col">
            <LocationMap heightClassName="h-[460px] lg:h-full min-h-[420px]" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
