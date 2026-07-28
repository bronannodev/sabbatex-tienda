"use client";

import React from "react";
import { ExternalLink, Video } from "lucide-react";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function getInstagramEmbedUrl(inputUrl?: string | null): string {
  const fallback = "https://www.instagram.com/reel/DbItzPzxiWs/embed/";
  if (!inputUrl || !inputUrl.trim()) return fallback;

  let urlStr = inputUrl.trim();

  // Si se pegó todo el HTML de blockquote de Instagram, extraer el enlace
  const permalinkMatch = urlStr.match(/data-instgrm-permalink="([^"]+)"/);
  if (permalinkMatch) {
    urlStr = permalinkMatch[1];
  } else {
    const hrefMatch = urlStr.match(/href="([^"]+)"/);
    if (hrefMatch) {
      urlStr = hrefMatch[1];
    }
  }

  // Decodificar HTML entities si existieran (&amp;)
  urlStr = urlStr.replace(/&amp;/g, "&");

  // Limpiar parámetros de query (como ?utm_source=...)
  urlStr = urlStr.split("?")[0];

  if (!urlStr.endsWith("/")) {
    urlStr += "/";
  }

  if (!urlStr.endsWith("embed/")) {
    urlStr += "embed/";
  }

  return urlStr;
}

interface InstagramReelProps {
  reelUrl?: string | null;
  title?: string;
  subtitle?: string;
}

export function InstagramReelSection({
  reelUrl,
  title = "Ultimos trabajos"
}: InstagramReelProps) {
  const embedSrc = getInstagramEmbedUrl(reelUrl);
  const rawPermalink = reelUrl
    ? reelUrl.replace(/embed\/?$/, "").split("?")[0]
    : "https://www.instagram.com/reel/DbItzPzxiWs/";

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 py-12">
      <div className="bg-white border border-[#e9e8e6] rounded-2xl p-6 sm:p-10 shadow-xs flex flex-col items-center space-y-8">
        {/* Encabezado de la Sección */}
        <div className="text-center space-y-2 max-w-2xl">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#f5f3f1] text-[#000000] text-xs font-mono uppercase tracking-wider font-semibold border border-[#e9e8e6]">
            <InstagramIcon className="w-4 h-4 text-[#e1306c]" />
            <span>@sabbatex_cortinastoldos</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1b1c1b]">
            {title}
          </h2>
        </div>

        {/* Iframe del Reel de Instagram Responsivo */}
        <div className="w-full max-w-[420px] aspect-[9/16] min-h-[500px] max-h-[700px] rounded-xl overflow-hidden border border-[#e9e8e6] shadow-md bg-[#faf9f7] relative">
          <iframe
            src={embedSrc}
            className="w-full h-full border-0 rounded-xl"
            allow="encrypted-media"
            scrolling="no"
            title="Sabbatex Instagram Reel"
          />
        </div>

        {/* Botón directo a Instagram */}
        <div className="pt-2">
          <a
            href={rawPermalink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2.5 px-6 py-3 rounded-xl bg-[#000000] hover:bg-[#303130] text-white text-xs font-semibold font-sans shadow-xs transition-all active:scale-98"
          >
            <InstagramIcon className="w-4 h-4" />
            <span>Ver este Reel en Instagram</span>
            <ExternalLink className="w-3.5 h-3.5 opacity-70" />
          </a>
        </div>
      </div>
    </section>
  );
}
