import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: {
    default: "TERIKAT KRIYA ITB",
    template: "%s — TERIKAT KRIYA ITB",
  },
  description:
    "Galeri digital, portofolio, dan marketplace komunitas mahasiswa Kriya FSRD Institut Teknologi Bandung.",
  keywords: ["kriya", "ITB", "bandung", "seni", "kerajinan", "galeri", "mahasiswa"],
  openGraph: {
    title: "TERIKAT KRIYA ITB",
    description: "Galeri digital komunitas mahasiswa Kriya FSRD ITB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
