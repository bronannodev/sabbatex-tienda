"use client";

import React from "react";
import { usePathname } from "next/navigation";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      className="page-slide-in flex-1 flex flex-col w-full"
    >
      {children}
    </div>
  );
}
