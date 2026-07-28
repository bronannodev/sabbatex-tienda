"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getStoreSettings } from "@/app/admin/actions";

export function WhatsAppFloat() {
  const pathname = usePathname();
  const [phone, setPhone] = useState("5492345665997");

  useEffect(() => {
    // Solo cargar ajustes si no está en admin
    if (!pathname?.startsWith("/admin")) {
      getStoreSettings()
        .then((settings) => {
          if (settings?.whatsapp_phone) {
            const clean = settings.whatsapp_phone.replace(/\D/g, "");
            if (clean) setPhone(clean);
          }
        })
        .catch(() => {});
    }
  }, [pathname]);

  // Ocultar botón flotante de WhatsApp dentro del panel de administración
  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(
    "Hola! Quisiera realizar una consulta sobre cortinas, toldos o cerramientos."
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contactar por WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 sm:px-4 sm:py-3 rounded-full shadow-xl transition-all duration-300 hover:scale-105 group border border-emerald-400/30"
    >
      <MessageCircle className="w-6 h-6 shrink-0 fill-current" />
      <span className="hidden sm:inline text-xs font-bold font-sans tracking-wide">
        Consulta por WhatsApp
      </span>
    </a>
  );
}
