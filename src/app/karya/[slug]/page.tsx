import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.post.findUnique({ where: { slug } });
  if (!post) return { title: "Karya tidak ditemukan" };
  return {
    title: post.title,
    description: post.caption || post.description || undefined,
  };
}

export default async function KaryaDetailPage({ params }: Props) {
  const { slug } = await params;
  const session = await getServerSession(authOptions);

  const post = await prisma.post.findUnique({
    where: { slug },
    include: { author: { select: { name: true, avatarUrl: true } } },
  });

  if (!post) notFound();

  const isMember = !!session?.user;
  if (post.visibility === "MEMBER_ONLY" && !isMember) {
    return (
      <div style={{ paddingTop: "140px", textAlign: "center", padding: "140px 3rem 6rem" }}>
        <div style={{ fontFamily: "var(--font-serif)", fontSize: "3rem", marginBottom: "1rem" }}>🔒</div>
        <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", marginBottom: "1rem" }}>Konten Member</h1>
        <p style={{ color: "var(--gray-light)", marginBottom: "2rem" }}>Karya ini hanya dapat diakses oleh member TERIKAT KRIYA ITB.</p>
        <Link href="/login" className="btn btn-primary">Masuk Sekarang</Link>
      </div>
    );
  }

  const relatedPosts = await prisma.post.findMany({
    where: { type: post.type, id: { not: post.id }, visibility: "PUBLIC" },
    take: 3,
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      {/* Hero Image */}
      {post.type !== "BLOG" && (
        <div style={{ position: "relative", height: "70vh", marginTop: "72px" }}>
          {(post.imageUrl || post.thumbnail || "").toLowerCase().endsWith(".mp4") ? (
            <video src={post.imageUrl || post.thumbnail || ""} controls style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", background: "#000" }} />
          ) : (
            <Image
              src={post.imageUrl || post.thumbnail || "https://picsum.photos/1200/800"}
              alt={post.title}
              fill
              style={{ objectFit: "cover" }}
              priority
            />
          )}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(17,17,17,0.2), rgba(17,17,17,0.8))" }} />
          {post.type === "VIDEO" && post.videoUrl && (
            <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <div style={{ width: "80px", height: "80px", borderRadius: "50%", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(6px)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", cursor: "pointer" }}>▶</div>
            </div>
          )}
        </div>
      )}

      {/* Content */}
      <article style={{ maxWidth: "840px", margin: "0 auto", padding: post.type === "BLOG" ? "140px 3rem 6rem" : "3rem" }}>
        {/* Breadcrumb & Back */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", fontFamily: "var(--font-sans)", fontSize: "12px", color: "var(--gray)" }}>
            <Link href="/" style={{ color: "var(--gray)", textDecoration: "none" }}>Beranda</Link>
            <span>→</span>
            <Link href="/karya" style={{ color: "var(--gray)", textDecoration: "none" }}>Karya</Link>
            <span>→</span>
            <span className="badge badge-maroon">{post.type}</span>
          </div>
          <Link href="/" className="btn btn-outline" style={{ padding: "6px 12px", fontSize: "10px" }}>
            ← Kembali
          </Link>
        </div>

        {/* Title */}
        <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 5vw, 3.5rem)", lineHeight: 1.1, marginBottom: "1.5rem", letterSpacing: "-0.02em" }}>
          {post.title}
        </h1>

        {/* Meta */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "1.5rem", marginBottom: "3rem", paddingBottom: "2rem", borderBottom: "1px solid #222" }}>
          {post.artistName && (
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "4px" }}>Seniman</div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem" }}>{post.artistName}</div>
            </div>
          )}
          {post.year && (
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "4px" }}>Tahun</div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem" }}>{post.year}</div>
            </div>
          )}
          {post.media && (
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "4px" }}>Media</div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem" }}>{post.media}</div>
            </div>
          )}
          {post.category && (
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "4px" }}>Kategori</div>
              <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem" }}>{post.category}</div>
            </div>
          )}
        </div>

        {/* Video Embed */}
        {post.type === "VIDEO" && post.videoUrl && (
          <div style={{ position: "relative", paddingBottom: "56.25%", margin: "2rem 0", borderRadius: "2px", overflow: "hidden", background: "#000" }}>
            {post.videoUrl.toLowerCase().endsWith(".mp4") ? (
              <video src={post.videoUrl} controls style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
            ) : (
              <iframe
                src={post.videoUrl}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
              />
            )}
          </div>
        )}

        {/* Caption / Description */}
        {post.caption && (
          <p style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.3rem", fontStyle: "italic", color: "var(--offwhite-dim)", lineHeight: 1.7, marginBottom: "2rem" }}>
            "{post.caption}"
          </p>
        )}

        {/* Blog Content */}
        {post.type === "BLOG" && post.content && (
          <div className="prose" style={{
            fontFamily: "var(--font-sans)",
            color: "var(--offwhite-dim)",
            lineHeight: 1.9,
            fontSize: "15px",
            maxWidth: "none",
          }}>
            {post.content.split("\n").map((line, i) => {
              if (line.startsWith("# ")) return <h1 key={i} style={{ fontFamily: "var(--font-serif)", fontSize: "2rem", color: "var(--offwhite)", margin: "2rem 0 1rem" }}>{line.slice(2)}</h1>;
              if (line.startsWith("## ")) return <h2 key={i} style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "var(--offwhite)", margin: "1.8rem 0 0.8rem" }}>{line.slice(3)}</h2>;
              if (line.startsWith("### ")) return <h3 key={i} style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem", color: "var(--offwhite)", margin: "1.5rem 0 0.6rem" }}>{line.slice(4)}</h3>;
              if (line === "") return <br key={i} />;
              return <p key={i} style={{ marginBottom: "1rem" }}>{line}</p>;
            })}
          </div>
        )}

        {/* Description */}
        {post.description && post.type !== "BLOG" && (
          <div>
            <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "1rem" }}>Artist Statement</div>
            <p style={{ fontFamily: "var(--font-sans)", fontSize: "15px", color: "var(--offwhite-dim)", lineHeight: 1.9 }}>{post.description}</p>
          </div>
        )}
      </article>

      {/* Related */}
      {relatedPosts.length > 0 && (
        <section style={{ padding: "4rem 3rem 6rem", borderTop: "1px solid #222" }}>
          <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
            <div className="section-label">Karya Lainnya</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem", marginTop: "2rem" }}>
              {relatedPosts.map((p) => (
                <Link key={p.id} href={`/karya/${p.slug}`} className="card-hover" style={{ display: "block" }}>
                  <div className="gallery-card" style={{ borderRadius: "2px" }}>
                    <div style={{ position: "relative", paddingBottom: "100%" }}>
                      <Image src={p.thumbnail || p.imageUrl || "https://picsum.photos/400"} alt={p.title} fill style={{ objectFit: "cover" }} />
                    </div>
                    <div className="gallery-card-overlay">
                      <div style={{ fontFamily: "var(--font-serif)", fontSize: "0.9rem" }}>{p.title}</div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
