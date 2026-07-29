"use client";

import React, { useState, useEffect } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

interface ProjectItem {
  img: string;
  alt: string;
}

interface ProjectsGridProps {
  items: ProjectItem[];
  aspectClass?: string;
}

export function ProjectsGrid({ items, aspectClass = "aspect-16/9" }: ProjectsGridProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  // Close lightbox on Escape key press and handle navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedIndex(null);
      } else if (e.key === "ArrowRight") {
        handleNext();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      }
    };

    if (selectedIndex !== null) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex]);

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev !== null ? (prev - 1 + items.length) % items.length : null));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % items.length : null));
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {items.map((project, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedIndex(idx)}
            className="group cursor-pointer bg-white border border-[#e9e8e6] hover:border-[#c4c7c7] rounded-xl overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-500 relative"
          >
            <div className={`${aspectClass} overflow-hidden bg-[#f5f3f1] relative`}>
              <img
                src={project.img}
                alt={project.alt}
                className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
              />
              {/* Subtle hover overlay to indicate it can be expanded */}
              <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/95 text-black p-3 rounded-full shadow-md transform scale-90 group-hover:scale-100 transition-transform duration-300">
                  <ZoomIn className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md transition-all duration-300"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Close Button */}
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all z-50 cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          {items.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              className="absolute left-4 md:left-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all z-50 cursor-pointer"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Next Button */}
          {items.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              className="absolute right-4 md:right-8 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all z-50 cursor-pointer"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          {/* Expanded Image Container */}
          <div
            className="relative max-w-5xl max-h-[90vh] p-4 md:p-8 flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={items[selectedIndex].img}
              alt={items[selectedIndex].alt}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl select-none"
            />
            {/* Image counter or caption */}
            {items[selectedIndex].alt && (
              <p className="mt-4 text-sm text-white/70 text-center max-w-lg font-medium">
                {items[selectedIndex].alt} — {selectedIndex + 1} de {items.length}
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
