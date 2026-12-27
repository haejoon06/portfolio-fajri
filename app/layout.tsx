import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { LoadingScreen } from "@/components/loading-screen";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans"
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-fajri.vercel.app"),
  title: {
    default: "Fajri Yanuar Shiddiq Juanda — Full Stack Developer & Quantum ML Researcher",
    template: "%s | Fajri Yanuar"
  },
  description:
    "Portofolio & profil riset Fajri Yanuar Shiddiq Juanda: Full Stack & Mobile Developer serta peneliti AI & Quantum Machine Learning (Hybrid Quantum-Classical Computing, Computer Vision, dan rekayasa perangkat lunak).",
  keywords: [
    "Fajri Yanuar Shiddiq Juanda",
    "Fajri Yanuar",
    "Quantum Machine Learning",
    "Hybrid Quantum-Classical Computing",
    "Computer Vision",
    "Full Stack Developer",
    "ORCID",
    "Google Scholar",
    "Universitas Buana Perjuangan Karawang"
  ],
  authors: [{ name: "Fajri Yanuar Shiddiq Juanda", url: "https://orcid.org/0009-0007-8894-0265" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "https://portfolio-fajri.vercel.app",
    title: "Fajri Yanuar Shiddiq Juanda — Full Stack Developer & Quantum ML Researcher",
    description:
      "Publikasi ilmiah, profil akademik ORCID & Google Scholar, serta portofolio proyek rekayasa perangkat lunak Full Stack, Mobile, dan AI.",
    images: ["/images/profile-fajri.png"]
  },
  twitter: {
    card: "summary",
    title: "Fajri Yanuar Shiddiq Juanda — Developer & Quantum ML Researcher",
    description:
      "Publikasi ilmiah dan portofolio proyek Full Stack, Mobile, Computer Vision, serta Quantum Machine Learning."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${plusJakarta.variable} ${spaceGrotesk.variable}`}>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var mode=localStorage.getItem('theme-mode')||'system';var resolved=mode==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):mode;document.documentElement.setAttribute('data-theme',resolved);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`
          }}
        />
        <LoadingScreen />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
