"use client";

import React from "react";
import { MapPin, Navigation, ExternalLink } from "lucide-react";

interface LocationMapProps {
  heightClassName?: string;
}

export function LocationMap({
  heightClassName = "h-[380px]",
}: LocationMapProps) {
  const latitude = -35.625252636828215;
  const longitude = -59.77741075282784;
  const mapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
  const iframeSrc = `https://maps.google.com/maps?q=${latitude},${longitude}&z=16&output=embed`;

  return (
    <div className={`relative w-full ${heightClassName} rounded-2xl overflow-hidden border border-[#c4c7c7] shadow-lg bg-[#efeeec] group`}>
      <iframe
        title="Ubicación Sabbatex - Saladillo, Buenos Aires"
        src={iframeSrc}
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full grayscale-[15%] contrast-[1.02] group-hover:grayscale-0 transition-all duration-300"
      />

      {/* Floating Action Button / Badge */}
      <div className="absolute bottom-4 left-4 right-4 sm:left-auto sm:right-4 z-10 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-md p-3 sm:px-4 sm:py-3 rounded-xl border border-[#e9e8e6] shadow-md">
        <div className="flex items-center space-x-2 text-xs font-medium text-[#1b1c1b]">
          <MapPin className="w-4 h-4 text-[#625e54] shrink-0" />
          <span className="truncate font-semibold">Saladillo, Buenos Aires</span>
        </div>

        <a
          href={mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#1b1c1b] hover:bg-[#303130] text-white text-xs font-semibold shrink-0 transition-colors shadow-2xs"
        >
          <Navigation className="w-3.5 h-3.5" />
          <span>Cómo Llegar</span>
          <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
        </a>
      </div>
    </div>
  );
}
