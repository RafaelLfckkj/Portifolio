import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import AosInit from "./components/AosInit";

import Sidebar from "./components/sidebar";
import Footer from "./components/footer";

import ParticlesBackground from "./components/ParticlesBackground";
import CustomCursor from "./components/CustomCursor";
import FloatingAssistant from "./components/FloatingAssistant";
import { LanguageProvider } from "./components/LanguageContext";

import "@fortawesome/fontawesome-svg-core/styles.css";
import { config } from "@fortawesome/fontawesome-svg-core";
config.autoAddCss = false;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rafael | Full Stack | Portifolio",
  description: "Portifolio do Rafael, Desenvolvedor full stack",
};

import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  display: "swap", // Melhora o carregamento evitando texto invisível
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-shadow-lg text-white">
        <LanguageProvider>
          <div className="fixed inset-0 -z-10 bg-gradient-portfolio">
            <ParticlesBackground />
          </div>

          

          <main className="relative z-10 flex-1">
            <Sidebar />
            <AosInit />
            {children}
          </main>

          <CustomCursor />
          <FloatingAssistant />

          <div className="relative z-10">
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
