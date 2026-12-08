import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portafolio-manuela.vercel.app"),
  title: "Manuela Henao Duque — Desarrolladora Full Stack",
  description:
    "Portafolio de Manuela Henao Duque, desarrolladora full stack en Medellín, Colombia. Proyectos con React, Next.js, Node.js, TypeScript e IA aplicada.",
  keywords: [
    "desarrolladora full stack",
    "frontend developer",
    "backend developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Medellín",
    "Colombia",
  ],
  authors: [{ name: "Manuela Henao Duque" }],
  openGraph: {
    title: "Manuela Henao Duque — Desarrolladora Full Stack",
    description:
      "Portafolio de Manuela Henao Duque, desarrolladora full stack en Medellín, Colombia. Proyectos con React, Next.js, Node.js, TypeScript e IA aplicada.",
    type: "website",
    locale: "es_CO",
    siteName: "Manuela Henao Duque",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="flex min-h-screen flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
