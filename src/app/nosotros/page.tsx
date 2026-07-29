import React from "react";
import Image from "next/image";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ShieldCheck, Award, Factory, Wrench, ArrowRight } from "lucide-react";
import Link from "next/link";

export const revalidate = 300;

export default function NosotrosPage() {
  return (
    <div className="min-h-screen bg-[#faf9f7] text-[#1b1c1b] flex flex-col font-sans antialiased">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-8 py-12 space-y-20 page-transition">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#625e54]">
              Saladillo, Buenos Aires — Argentina
            </span>
            <h1 className="font-serif text-4xl sm:text-6xl font-semibold text-[#1b1c1b] leading-[1.1]">
              Conocé SABBATEX
            </h1>
            <p className="text-base text-[#444748] leading-relaxed">
              En <strong>Sabbatex</strong> somos fabricantes de cortinas y sistemas de protección solar, creando soluciones a medida para hogares, oficinas y comercios desde nuestra sede en <strong>Saladillo, Buenos Aires</strong>.
            </p>
            <p className="text-sm text-[#625e54] leading-relaxed">
              Transformamos tus espacios con diseño, confort y calidad a medida. Nos especializamos en la fabricación e instalación de cortinas roller (Blackout y Screen), cortinados textiles en todos los estilos, toldos para exterior y cerramientos en nailon cristal. Brindamos asesoramiento y presupuestos sin cargo.
            </p>
          </div>

          <div className="lg:col-span-5 aspect-4/3 rounded-2xl overflow-hidden border border-[#e9e8e6] shadow-lg relative">
            <Image
              src="/nosotros.webp"
              alt="Planta de producción Sabbatex en Saladillo"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 pt-8 border-t border-[#e9e8e6]">
          {[
            {
              icon: Factory,
              title: "Fabricación a Medida",
              desc: "Cortinas roller, toldos fijos o rebatibles y cerramientos para galerías, balcones y quinchos.",
            },
            {
              icon: Award,
              title: "Materiales de Calidad",
              desc: "Confección en lonas plásticas, lona cristal resistente y telas para cortinado premium.",
            },
            {
              icon: Wrench,
              title: "Colocación Especializada",
              desc: "Equipo técnico dedicado a la instalación precisa y duradera en Saladillo y la región.",
            },
            {
              icon: ShieldCheck,
              title: "Presupuestos Sin Cargo",
              desc: "Asesoramiento directo y presupuestos personalizados sin costo alguno.",
            },
          ].map((pillar, idx) => (
            <div
              key={idx}
              className="bg-white border border-[#e9e8e6] p-6 rounded-xl space-y-3 shadow-xs"
            >
              <pillar.icon className="w-8 h-8 text-[#625e54]" />
              <h3 className="font-serif text-lg font-semibold text-[#1b1c1b]">
                {pillar.title}
              </h3>
              <p className="text-xs text-[#444748] leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="bg-[#1c1b1b] text-white rounded-2xl p-10 sm:p-14 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold max-w-xl mx-auto">
            ¿Tenés un proyecto o querés renovar tus espacios?
          </h2>
          <p className="text-sm text-[#c8c6c5] max-w-lg mx-auto">
            Contactanos directamente por WhatsApp (+54 9 2345 66-5997) o Facebook Oficial para recibir asesoramiento y tu presupuesto sin cargo.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href="https://wa.me/5492345665997?text=Hola%20Sabbatex!%20Quisiera%20recibir%20asesoramiento%20y%20presupuesto%20sin%20cargo."
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center space-x-2 px-8 py-4 rounded-md bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition-colors shadow-md"
            >
              <span>Chat Directo WhatsApp</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/contacto"
              className="inline-flex items-center space-x-2 px-8 py-4 rounded-md bg-white text-black font-semibold text-sm hover:bg-[#efeeec] transition-colors"
            >
              <span>Enviar Formulario</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
