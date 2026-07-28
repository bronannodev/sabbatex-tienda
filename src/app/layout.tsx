import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/context/cart-context";
import { ToastProvider } from "@/context/toast-context";
import { CartDrawer } from "@/components/cart-drawer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://sabbatex.vercel.app"
  ),
  title: "Sabbatex | Toldos Lonas y cortinas",
  description: "Fabricación, confección y colocación a medida de cortinas roller blackout/sunscreen, toldos en lona acrílica y cerramientos de lona cristal en Saladillo, Buenos Aires.",
  icons: {
    icon: [
      { url: "/favicon.webp", type: "image/webp" },
    ],
    apple: [
      { url: "/favicon.webp", type: "image/webp" },
    ],
  },
  openGraph: {
    title: "Sabbatex - Cortinas, Toldos y Cerramientos a Medida",
    description: "Presupuestos sin cargo. Asesoramiento técnico y colocación profesional en Saladillo y zona.",
    images: ["/Hero.png"],
    type: "website",
    locale: "es_AR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased" data-scroll-behavior="smooth">
      <body className="min-h-full flex flex-col bg-[#faf9f7] text-[#1b1c1b] font-sans">
        <ToastProvider>
          <CartProvider>
            <PageTransition>{children}</PageTransition>
            <CartDrawer />
            <WhatsAppFloat />
          </CartProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
