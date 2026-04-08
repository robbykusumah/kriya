"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

type ContentType = "ALL" | "PHOTO" | "VIDEO" | "BLOG";

interface Post {
  id: string;
  title: string;
  slug: string;
  type: string;
  thumbnail: string | null;
  imageUrl: string | null;
  caption: string | null;
  artistName: string | null;
  year: number | null;
  visibility: string;
  category: string | null;
}

const TABS: { key: ContentType; label: string }[] = [
  { key: "ALL",   label: "Semua" },
  { key: "PHOTO", label: "Foto" },
  { key: "VIDEO", label: "Video" },
  { key: "BLOG",  label: "Blog" },
];

export default function KaryaPage() {
  const [posts, setPosts]   = useState<Post[]>([]);
  const [filter, setFilter] = useState<ContentType>("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const url = filter === "ALL" ? "/api/karya" : `/api/karya?type=${filter}`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => { setPosts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [filter]);

  return (
    <>
      {/* Header */}
      <section style={{ paddingTop: "140px", paddingBottom: "3rem", paddingLeft: "3rem", paddingRight: "3rem" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div className="section-label">Galeri</div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "2rem" }}>
            <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1, letterSpacing: "-0.03em" }}>
              Karya &amp;<br /><em style={{ color: "var(--maroon)" }}>Ekspresi</em>
            </h1>
            {/* Filter Tabs */}
            <div style={{ display: "flex", gap: "4px", background: "var(--black-soft)", padding: "4px", borderRadius: "3px", border: "1px solid #222" }}>
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setFilter(tab.key)}
                  style={{
                    padding: "8px 20px",
                    fontFamily: "var(--font-sans)",
                    fontSize: "12px",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    border: "none",
                    cursor: "pointer",
                    borderRadius: "2px",
                    transition: "all 0.2s",
                    background: filter === tab.key ? "var(--maroon)" : "transparent",
                    color: filter === tab.key ? "var(--offwhite)" : "var(--gray-light)",
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section style={{ padding: "0 3rem 6rem", maxWidth: "1200px", margin: "0 auto" }}>
        {loading ? (
          <div style={{ textAlign: "center", padding: "6rem", color: "var(--gray)" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}>Memuat karya...</div>
          </div>
        ) : posts.length === 0 ? (
          <div style={{ textAlign: "center", padding: "6rem", color: "var(--gray)" }}>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.2rem" }}>Belum ada karya</div>
          </div>
        ) : (
          <div className="masonry-grid">
            {posts.map((post, i) => {
              const imgSrc = post.thumbnail || post.imageUrl || `https://picsum.photos/seed/${post.id}/600/800`;
              const isMp4 = imgSrc.toLowerCase().endsWith(".mp4");
              const heights = ["120%", "80%", "100%", "140%", "90%"];
              const h = heights[i % heights.length];
              return (
                <div key={post.id} className="masonry-item animate-fadeInUp" style={{ animationDelay: `${(i % 6) * 0.07}s` }}>
                  <Link href={`/karya/${post.slug}`}>
                    <div className="gallery-card" style={{ borderRadius: "2px" }}>
                      <div style={{ position: "relative", paddingBottom: h, overflow: "hidden" }}>
                        {isMp4 ? (
                          <video src={imgSrc} autoPlay loop muted playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <Image src={imgSrc} alt={post.title} fill style={{ objectFit: "cover" }} />
                        )}
                        {post.visibility === "MEMBER_ONLY" && (
                          <div style={{
                            position: "absolute", top: "12px", right: "12px",
                            background: "rgba(17,17,17,0.85)", backdropFilter: "blur(6px)",
                            padding: "4px 10px", borderRadius: "2px",
                            fontFamily: "var(--font-sans)", fontSize: "9px",
                            letterSpacing: "0.12em", textTransform: "uppercase",
                            color: "var(--maroon)", border: "1px solid var(--maroon)",
                          }}>
                            🔒 Member
                          </div>
                        )}
                        {post.type === "VIDEO" && (
                          <div style={{
                            position: "absolute", inset: 0, display: "flex",
                            alignItems: "center", justifyContent: "center",
                            background: "rgba(17,17,17,0.3)",
                          }}>
                            <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: "rgba(255,255,255,0.15)", backdropFilter: "blur(4px)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                              <span style={{ fontSize: "18px", marginLeft: "3px" }}>▶</span>
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="gallery-card-overlay">
                        <div>
                          <div className="badge badge-maroon" style={{ marginBottom: "6px" }}>{post.type}</div>
                          <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", color: "var(--offwhite)" }}>{post.title}</div>
                          {post.artistName && (
                            <div style={{ fontSize: "11px", color: "var(--gray-light)", marginTop: "4px" }}>{post.artistName}{post.year ? ` · ${post.year}` : ""}</div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
