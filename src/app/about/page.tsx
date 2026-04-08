import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: "Tentang komunitas mahasiswa Kriya FSRD Institut Teknologi Bandung.",
};

export default function AboutPage() {
  const stats = [
    { number: "200+", label: "Mahasiswa Aktif" },
    { number: "500+", label: "Karya Terdokumentasi" },
    { number: "50+", label: "Pameran & Event" },
    { number: "2015", label: "Tahun Berdiri" },
  ];

  const values = [
    {
      title: "Eksplorasi Material",
      desc: "Kami percaya bahwa pemahaman mendalam terhadap material adalah fondasi dari setiap karya yang bermakna.",
    },
    {
      title: "Dialog Kontemporer",
      desc: "Tradisi kriya tidak berhenti pada masa lalu — kami mendialogkannya dengan konteks dan estetika kini.",
    },
    {
      title: "Proses Sebagai Karya",
      desc: "Setiap goresan, anyaman, dan pembentukan adalah bagian dari narasi yang tak kalah penting dari hasil akhir.",
    },
    {
      title: "Komunitas Terbuka",
      desc: "Ruang yang inklusif untuk ekspresike dan kolaborasi lintas disiplin dalam kriya.",
    },
  ];

  return (
    <>
      {/* Header */}
      <section style={{ paddingTop: "140px", paddingBottom: "5rem", paddingLeft: "3rem", paddingRight: "3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-label">Tentang</div>
          <h1 style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            lineHeight: 1,
            letterSpacing: "-0.03em",
            marginBottom: "2rem",
          }}>
            Terikat pada<br />
            <em style={{ color: "var(--maroon)" }}>Material</em> &amp;<br />
            Proses
          </h1>
          <p style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "1.3rem",
            color: "var(--offwhite-dim)",
            maxWidth: "560px",
            lineHeight: 1.8,
            fontStyle: "italic",
          }}>
            "Kriya bukan sekadar kerajinan — ia adalah bahasa yang paling jujur antara manusia dan material."
          </p>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: "var(--black-soft)", borderTop: "1px solid #222", borderBottom: "1px solid #222", padding: "3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "2rem" }}>
          {stats.map((s) => (
            <div key={s.label} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--maroon)", marginBottom: "0.5rem" }}>{s.number}</div>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gray-light)" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section style={{ padding: "6rem 3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>
          <div>
            <div className="section-label">Cerita Kami</div>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(1.8rem, 3vw, 2.5rem)", marginBottom: "2rem", lineHeight: 1.2 }}>
              Dari Bengkel ke<br /><em style={{ color: "var(--maroon)" }}>Galeri Digital</em>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
              {[
                "TERIKAT KRIYA ITB lahir dari kebutuhan akan ruang publikasi yang layak bagi karya mahasiswa Kriya FSRD ITB. Sebuah tempat di mana proses, material, dan keputusan artistik bisa dirayakan — bukan hanya hasil akhirnya.",
                "Komunitas ini tumbuh dari semangat kolektif mahasiswa yang percaya bahwa kriya adalah seni yang hidup, terus berevolusi, dan relevan dalam percakapan desain kontemporer Indonesia.",
                "Hari ini, kami hadir sebagai platform digital yang menghubungkan karya mahasiswa dengan apresiator, kolektor, dan sesama pegiat kriya dari seluruh Indonesia.",
              ].map((text, i) => (
                <p key={i} style={{ fontSize: "14px", color: "var(--gray-light)", lineHeight: 1.9 }}>{text}</p>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            <div style={{ position: "relative", paddingBottom: "140%", borderRadius: "2px", overflow: "hidden" }}>
              <Image src="https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600" alt="Proses kriya" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              <div style={{ position: "relative", paddingBottom: "100%", borderRadius: "2px", overflow: "hidden" }}>
                <Image src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400" alt="Keramik" fill style={{ objectFit: "cover" }} />
              </div>
              <div style={{ position: "relative", paddingBottom: "100%", borderRadius: "2px", overflow: "hidden" }}>
                <Image src="https://images.unsplash.com/photo-1550159930-40066082a4fc?w=400" alt="Logam" fill style={{ objectFit: "cover" }} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "var(--black-soft)", borderTop: "1px solid #222", padding: "6rem 3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-label">Nilai Kami</div>
          <h2 className="section-title" style={{ marginBottom: "3rem" }}>Yang Kami<br /><em>Percaya</em></h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "2rem" }}>
            {values.map((v, i) => (
              <div key={i} className="card-hover" style={{ padding: "2rem", border: "1px solid #222", borderRadius: "2px", background: "var(--black-muted)" }}>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", marginBottom: "0.8rem", color: "var(--offwhite)" }}>
                  <span style={{ color: "var(--maroon)", marginRight: "8px" }}>0{i + 1}</span>
                  {v.title}
                </div>
                <p style={{ fontSize: "13px", color: "var(--gray-light)", lineHeight: 1.8 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
