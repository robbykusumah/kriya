import type { Metadata } from "next";
import Image from "next/image";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Prestasi",
  description: "Pencapaian dan penghargaan komunitas TERIKAT KRIYA ITB.",
};

export default async function PrestasiPage() {
  const achievements = await prisma.achievement.findMany({
    orderBy: [{ year: "desc" }, { createdAt: "desc" }],
  });

  const byYear = achievements.reduce<Record<number, typeof achievements>>((acc, a) => {
    if (!acc[a.year]) acc[a.year] = [];
    acc[a.year].push(a);
    return acc;
  }, {});

  const years = Object.keys(byYear).map(Number).sort((a, b) => b - a);

  const categoryColors: Record<string, string> = {
    Kompetisi: "badge-maroon",
    Pameran:   "badge-olive",
    Beasiswa:  "badge-offwhite",
    Kolaborasi:"badge-olive",
    Publikasi: "badge-offwhite",
  };

  return (
    <>
      {/* Header */}
      <section style={{ paddingTop: "140px", paddingBottom: "4rem", paddingLeft: "3rem", paddingRight: "3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-label">Pencapaian</div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(3rem, 7vw, 5.5rem)", lineHeight: 1, letterSpacing: "-0.03em", marginBottom: "1.5rem" }}>
            Prestasi &amp;<br /><em style={{ color: "var(--maroon)" }}>Penghargaan</em>
          </h1>
          <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.2rem", color: "var(--offwhite-dim)", fontStyle: "italic", maxWidth: "480px" }}>
            Rekam jejak perjalanan komunitas TERIKAT KRIYA ITB dalam berbagai kompetisi, pameran, dan kolaborasi.
          </p>
        </div>
      </section>

      {/* Timeline by Year */}
      <section style={{ padding: "0 3rem 6rem", maxWidth: "1200px", margin: "0 auto" }}>
        {years.map((year) => (
          <div key={year} style={{ marginBottom: "5rem" }}>
            {/* Year header */}
            <div style={{
              display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "2.5rem",
              paddingBottom: "1rem", borderBottom: "1px solid #222",
            }}>
              <span style={{ fontFamily: "var(--font-serif)", fontSize: "4rem", color: "var(--maroon)", lineHeight: 1, opacity: 0.6 }}>{year}</span>
              <div style={{ flex: 1, height: "1px", background: "#222" }} />
              <span style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                {byYear[year].length} Prestasi
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "1.5rem" }}>
              {byYear[year].map((a) => (
                <div key={a.id} className="card-hover" style={{
                  background: "var(--black-soft)",
                  border: "1px solid #222",
                  borderRadius: "2px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                }}>
                  {a.imageUrl && (
                    <div style={{ position: "relative", height: "200px" }}>
                      <Image src={a.imageUrl} alt={a.title} fill style={{ objectFit: "cover" }} />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(17,17,17,0.6))" }} />
                    </div>
                  )}
                  <div style={{ padding: "1.5rem", flex: 1 }}>
                    <div style={{ marginBottom: "0.8rem" }}>
                      <span className={`badge ${categoryColors[a.category || ""] || "badge-offwhite"}`}>
                        {a.category || "Prestasi"}
                      </span>
                    </div>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", marginBottom: "0.8rem", lineHeight: 1.4 }}>
                      {a.title}
                    </h3>
                    {a.description && (
                      <p style={{ fontSize: "13px", color: "var(--gray-light)", lineHeight: 1.7 }}>
                        {a.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
