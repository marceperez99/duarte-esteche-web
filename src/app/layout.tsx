import type { Metadata } from "next";
import { Playfair_Display, Raleway, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Duarte Esteche & Giménez — Abogados y Asociados",
  description:
    "Estudio jurídico paraguayo con experiencia en cobranzas, contratos, marcas, derecho de familia y procesos legales. Asesoramiento integral y cercano.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${raleway.variable} ${inter.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
