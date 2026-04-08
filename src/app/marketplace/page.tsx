import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Produk handmade eksklusif dari mahasiswa Kriya ITB. Setiap produk unik, tersedia di Shopee.",
};

export default async function MarketplacePage() {
  const session = await getServerSession(authOptions);
  const isAdmin = (session?.user as any)?.role === "ADMIN";
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      {/* Header */}
      <section style={{ paddingTop: "140px", paddingBottom: "4rem", paddingLeft: "3rem", paddingRight: "3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }}>
          <div>
            <div className="section-label">Marketplace</div>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem, 5vw, 4.5rem)", lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: "1.5rem" }}>
              Karya yang<br />Bisa Kamu<br />
              <em style={{ color: "var(--maroon)" }}>Bawa Pulang</em>
            </h1>
            <p style={{ fontSize: "14px", color: "var(--gray-light)", lineHeight: 1.9, maxWidth: "400px" }}>
              Semua produk adalah hasil karya tangan mahasiswa Kriya ITB. Setiap pembelian adalah dukungan langsung untuk seniman muda Indonesia.
            </p>
          </div>
          <div style={{
            background: "var(--black-soft)", border: "1px solid #222",
            padding: "2rem", borderRadius: "2px",
          }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "1rem" }}>Cara Berbelanja</div>
            {[
              { n: "01", t: "Pilih Produk", d: "Temukan produk yang kamu suka di galeri di bawah" },
              { n: "02", t: "Klik Beli di Shopee", d: "Kamu akan diarahkan ke toko resmi kami di Shopee" },
              { n: "03", t: "Transaksi Aman", d: "Pembayaran & pengiriman diproses oleh Shopee" },
            ].map((step) => (
              <div key={step.n} style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
                <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", color: "var(--maroon)", opacity: 0.4, lineHeight: 1, minWidth: "32px" }}>{step.n}</span>
                <div>
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", marginBottom: "4px" }}>{step.t}</div>
                  <p style={{ fontSize: "12px", color: "var(--gray-light)", lineHeight: 1.7 }}>{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admin Panel: Tambah Produk */}
      {isAdmin && (
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 3rem 2rem" }}>
          <Link href="/marketplace/tambah" className="btn btn-primary" style={{ fontSize: "12px" }}>
            + Tambah Produk Baru
          </Link>
        </div>
      )}

      {/* Products Grid */}
      <section style={{ padding: "0 3rem 6rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ borderTop: "1px solid #222", paddingTop: "3rem" }}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((p, i) => (
              <a
                key={p.id}
                href={p.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="card-hover"
                style={{
                  display: "block",
                  background: "var(--black-soft)",
                  border: "1px solid #222",
                  borderRadius: "2px",
                  overflow: "hidden",
                  textDecoration: "none",
                  animation: `fadeInUp 0.6s ease ${i * 0.07}s both`,
                }}
              >
                {/* Image */}
                <div style={{ position: "relative", paddingBottom: "100%", overflow: "hidden" }}>
                  <Image
                    src={p.imageUrl || `https://picsum.photos/seed/${p.id}/400/400`}
                    alt={p.name}
                    fill
                    style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                  />
                  {/* Labels */}
                  <div style={{ position: "absolute", top: "12px", left: "12px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {p.labels.map((label) => (
                      <span key={label} className={`badge ${label === "Handmade" ? "badge-maroon" : "badge-olive"}`}>{label}</span>
                    ))}
                  </div>
                  {/* Shopee overlay */}
                  <div style={{
                    position: "absolute", inset: 0,
                    background: "rgba(17,17,17,0.7)",
                    opacity: 0,
                    transition: "opacity 0.3s",
                    display: "flex", alignItems: "center", justifyContent: "center",
                  }} className="shopee-overlay">
                    <div style={{ padding: "10px 24px", background: "var(--maroon)", color: "var(--offwhite)", fontFamily: "var(--font-sans)", fontSize: "12px", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                      Beli di Shopee →
                    </div>
                  </div>
                </div>
                {/* Info */}
                <div style={{ padding: "1.2rem 1.5rem" }}>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.05rem", marginBottom: "6px", lineHeight: 1.3 }}>{p.name}</h3>
                  {p.description && (
                    <p style={{ fontSize: "12px", color: "var(--gray)", lineHeight: 1.6, marginBottom: "0.8rem", display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                      {p.description}
                    </p>
                  )}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", color: "var(--offwhite)" }}>
                      Rp {p.price.toLocaleString("id-ID")}
                    </span>
                    <span style={{ fontSize: "10px", color: "var(--maroon)", letterSpacing: "0.1em", textTransform: "uppercase" }}>Shopee →</span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        a:hover .shopee-overlay { opacity: 1 !important; }
      `}</style>
    </>
  );
}
