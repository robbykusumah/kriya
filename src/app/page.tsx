import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { ProfileEditor } from "./ProfileEditor";

export default async function HomePage() {
  const session = await getServerSession(authOptions);

  const [recentKarya, achievements, products, exclusivePosts, memberKarya] = await Promise.all([
    prisma.post.findMany({
      where: { visibility: "PUBLIC" },
      orderBy: { createdAt: "desc" },
      take: 6,
      include: { author: { select: { name: true } } },
    }),
    prisma.achievement.findMany({ orderBy: { year: "desc" }, take: 3 }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" }, take: 3 }),
    session?.user ? prisma.exclusivePost.findMany({ orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } }) : Promise.resolve([]),
    session?.user ? prisma.post.findMany({ where: { visibility: "MEMBER_ONLY" }, orderBy: { createdAt: "desc" } }) : Promise.resolve([])
  ]);

  let dbUser = null;
  if (session?.user?.email) {
    dbUser = await prisma.user.findUnique({ where: { email: session.user.email } });
  }

  return (
    <>
      {/* ── HERO ATAU DASHBOARD ──────────────────────────────────────────────── */}
      {!dbUser ? (
        <section className="hero-section" style={{ minHeight: "100vh", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0 }}>
          <Image
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80"
            alt="Karya Kriya ITB"
            fill
            style={{ objectFit: "cover", objectPosition: "center" }}
            priority
          />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content" style={{ maxWidth: "1200px", width: "100%", margin: "0 auto" }}>
          <div className="animate-fadeInUp" style={{ marginBottom: "1rem" }}>
            <span style={{ fontFamily: "var(--font-sans)", fontSize: "12px", fontWeight: 800, padding: "5px 14px", background: "var(--yellow)", color: "var(--black)", textTransform: "uppercase", letterSpacing: "0.1em", transform: "rotate(-2deg)", display: "inline-block", boxShadow: "4px 4px 0px var(--magenta)" }}>
              FSRD · Institut Teknologi Bandung
            </span>
          </div>
          <h1 className="animate-fadeInUp delay-100" style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(4rem, 10vw, 9rem)",
            fontWeight: 400,
            lineHeight: 0.95,
            color: "var(--offwhite)",
            marginBottom: "1.5rem",
            letterSpacing: "0.03em",
            textTransform: "uppercase",
          }}>
            TERIKAT<br />
            <span style={{ color: "var(--magenta)", WebkitTextStroke: "2px var(--green)", display: "inline-block" }}>KRIYA</span><br />
            <span style={{ fontSize: "0.55em", letterSpacing: "0.15em", color: "var(--yellow)" }}>ITB</span>
          </h1>
          <p className="animate-fadeInUp delay-200" style={{
            fontFamily: "var(--font-sans)",
            fontSize: "15px",
            color: "var(--offwhite-dim)",
            maxWidth: "380px",
            marginBottom: "2.5rem",
            lineHeight: 1.8,
          }}>
            Galeri digital komunitas mahasiswa kriya. Karya, Prestasi, dan Identitas yang Terikat pada Material.
          </p>
          <div className="animate-fadeInUp delay-300" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <Link href="/karya" className="btn btn-primary">Jelajahi Karya</Link>
            <Link href="/marketplace" className="btn btn-outline">Marketplace</Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{
          position: "absolute", bottom: "2rem", right: "3rem",
          display: "flex", flexDirection: "column", alignItems: "center", gap: "8px",
          animation: "fadeIn 1s ease 0.8s both",
        }}>
          <span style={{ fontFamily: "var(--font-sans)", fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--gray-light)", writingMode: "vertical-rl" }}>
            Scroll
          </span>
          <div style={{ width: "2px", height: "60px", background: "linear-gradient(to bottom, var(--yellow), transparent)" }} />
        </div>
      </section>
      ) : (
      <section style={{ paddingTop: "120px", paddingBottom: "2rem", paddingLeft: "3rem", paddingRight: "3rem", background: "var(--black)", borderBottom: "1px solid #222" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          {/* Welcome Dashboard Profile */}
          <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "3rem", paddingBottom: "2rem", borderBottom: "1px solid #222" }}>
            {dbUser.avatarUrl && (
              <div style={{ width: "56px", height: "56px", borderRadius: "50%", overflow: "hidden", position: "relative", border: "2px solid var(--magenta)" }}>
                <Image src={dbUser.avatarUrl} alt={dbUser.name || ""} fill style={{ objectFit: "cover" }} />
              </div>
            )}
            <div>
              <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--magenta)", marginBottom: "4px" }}>
                {dbUser.role === "ADMIN" ? "Admin" : "Member"} {dbUser.angkatan ? `• ${dbUser.angkatan}` : ""}
              </div>
              <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", lineHeight: 1.2 }}>
                Selamat datang, <em>{dbUser.name}</em>
              </h1>
              <ProfileEditor initialUser={dbUser} />
            </div>
          </div>

          {/* Stats Bar */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "3rem" }}>
            {[
              { label: "Konten Eksklusif", value: exclusivePosts.length },
              { label: "Karya Member", value: memberKarya.length },
              { label: "Titel", value: dbUser.role },
            ].map((s) => (
              <div key={s.label} style={{ background: "var(--black-soft)", border: "1px solid #222", padding: "1.5rem", borderRadius: "2px" }}>
                <div style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "8px" }}>{s.label}</div>
                <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.8rem", color: "var(--offwhite)" }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Quick Actions (Upload Karya Limited) */}
          <div style={{ marginBottom: "3rem", display: "flex", gap: "1rem", flexWrap: "wrap", borderBottom: "1px solid #222", paddingBottom: "3rem" }}>
            {dbUser.role === "ADMIN" && (
              <>
                <Link href="/admin/users" className="btn btn-primary" style={{ flex: 1, textAlign: "center" }}>Dashboard Admin</Link>
                <Link href="/admin/karya" className="btn btn-outline" style={{ flex: 1, textAlign: "center" }}>Manajemen Karya</Link>
                <Link href="/admin/prestasi" className="btn btn-outline" style={{ flex: 1, textAlign: "center" }}>Manajemen Prestasi</Link>
              </>
            )}
            {dbUser.role !== "ADMIN" && (dbUser as any).canUpload && (
               <Link href="/karya/tambah" className="btn btn-outline" style={{ flex: 1, textAlign: "center", maxWidth: "250px" }}>Upload Karya Portofolio</Link>
            )}
          </div>

          {/* Exclusive Content Feed */}
          <div style={{ marginBottom: "3rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem" }}>
                🔒 Konten <em style={{ color: "var(--maroon)" }}>Eksklusif</em>
              </h2>
              <span className="badge badge-maroon">Member Only</span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
              {exclusivePosts.map((post) => (
                <div key={post.id} className="card-hover" style={{ background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px", overflow: "hidden" }}>
                  {post.imageUrl && (
                    <div style={{ position: "relative", height: "160px" }}>
                      <Image src={post.imageUrl} alt={post.title} fill style={{ objectFit: "cover" }} />
                      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, transparent, rgba(17,17,17,0.6))" }} />
                    </div>
                  )}
                  <div style={{ padding: "1.2rem" }}>
                    <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", marginBottom: "6px", lineHeight: 1.4 }}>{post.title}</h3>
                    {post.content && (
                      <p style={{ fontSize: "12px", color: "var(--gray-light)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                        {post.content}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Member-only Karya */}
          {memberKarya.length > 0 && (
            <div style={{ marginBottom: "3rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem" }}>
                  Karya <em style={{ color: "var(--maroon)" }}>Member Only</em>
                </h2>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" }}>
                {memberKarya.map((k) => (
                  <Link key={k.id} href={`/karya/${k.slug}`} className="card-hover" style={{ display: "block", background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px", overflow: "hidden", textDecoration: "none" }}>
                    <div style={{ position: "relative", paddingBottom: "70%" }}>
                      <Image src={k.thumbnail || k.imageUrl || "https://picsum.photos/300/200"} alt={k.title} fill style={{ objectFit: "cover" }} />
                    </div>
                    <div style={{ padding: "1rem" }}>
                      <div style={{ fontFamily: "var(--font-serif)", fontSize: "0.95rem", marginBottom: "4px" }}>{k.title}</div>
                      <div className="badge badge-maroon" style={{ fontSize: "9px" }}>{k.type}</div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}

        </div>
      </section>
      )}

      {/* ── KARYA TERBARU ─────────────────────────────────────── */}
      <section style={{ padding: "6rem 3rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem" }}>
          <div>
            <div className="section-label">Karya Terbaru</div>
            <h2 className="section-title">Eksplorasi &amp;<br /><em style={{ color: "var(--yellow)", fontStyle: "italic", fontWeight: 400 }}>Material</em></h2>
          </div>
          <Link href="/karya" className="btn btn-outline" style={{ alignSelf: "flex-end" }}>
            Lihat Semua →
          </Link>
        </div>

        <div className="masonry-grid">
          {recentKarya.map((karya, i) => (
            <div key={karya.id} className="masonry-item animate-fadeInUp" style={{ animationDelay: `${i * 0.08}s` }}>
              <Link href={`/karya/${karya.slug}`}>
                <div className="gallery-card" style={{ borderRadius: "2px" }}>
                  <div style={{ position: "relative", paddingBottom: i % 3 === 0 ? "130%" : i % 3 === 1 ? "80%" : "110%", overflow: "hidden" }}>
                    {(() => {
                      const src = karya.thumbnail || karya.imageUrl || "https://picsum.photos/600/400";
                      if (src.toLowerCase().endsWith(".mp4")) {
                        return <video src={src} autoPlay loop muted playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />;
                      }
                      return <Image src={src} alt={karya.title} fill style={{ objectFit: "cover" }} />;
                    })()}
                  </div>
                  <div className="gallery-card-overlay">
                    <div>
                      <div className="badge badge-maroon" style={{ marginBottom: "6px", background: "var(--yellow)", color: "var(--black)", border: "none" }}>{karya.type}</div>
                      <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", color: "var(--offwhite)" }}>{karya.title}</div>
                      {karya.artistName && (
                        <div style={{ fontFamily: "var(--font-sans)", fontSize: "11px", color: "var(--gray-light)", marginTop: "4px" }}>
                          {karya.artistName}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT STRIP ────────────────────────────────────────── */}
      <section style={{
        background: "var(--black-soft)",
        borderTop: "1px solid #222",
        borderBottom: "1px solid #222",
        padding: "5rem 3rem",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>
          <div>
            <div className="section-label">Tentang Kami</div>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2.5rem, 5vw, 3.5rem)", fontWeight: 700, lineHeight: 1.1, marginBottom: "1.5rem", textTransform: "uppercase", textShadow: "4px 4px 0px var(--green)" }}>
              Komunitas yang<br /><span style={{ color: "var(--magenta)" }}>Terikat</span> pada Proses
            </h2>
            <p style={{ fontSize: "15px", color: "var(--gray-light)", lineHeight: 1.9, marginBottom: "2rem" }}>
              TERIKAT KRIYA ITB adalah komunitas mahasiswa Program Studi Kriya, Fakultas Seni Rupa dan Desain, Institut Teknologi Bandung. Kami hadir untuk menjadi ruang eksplorasi, publikasi, dan apresiasi karya kriya kontemporer.
            </p>
            <Link href="/about" className="btn btn-outline">Selengkapnya →</Link>
          </div>
          <div style={{ position: "relative", height: "400px", borderRadius: "4px", overflow: "hidden", border: "3px solid var(--black)", boxShadow: "8px 8px 0px var(--magenta)", transform: "rotate(2deg)" }}>
            <Image
              src="https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800"
              alt="About Kriya"
              fill
              style={{ objectFit: "cover" }}
            />
          </div>
        </div>
      </section>

      {/* ── PRESTASI ───────────────────────────────────────────── */}
      <section style={{ padding: "6rem 3rem", maxWidth: "1200px", margin: "0 auto" }}>
        <div style={{ marginBottom: "3rem", display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div>
            <div className="section-label">Pencapaian</div>
            <h2 className="section-title">Prestasi &amp;<br /><span style={{ color: "var(--green)", textShadow: "4px 4px 0px var(--magenta)" }}>Penghargaan</span></h2>
          </div>
          <Link href="/prestasi" className="btn btn-outline" style={{ alignSelf: "flex-end" }}>Lihat Semua →</Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem" }}>
          {achievements.map((a, i) => (
            <div key={a.id} className="card-hover animate-fadeInUp" style={{
              animationDelay: `${i * 0.1}s`,
              background: "var(--black-soft)",
              border: "1px solid #222",
              padding: "2rem",
              borderRadius: "2px",
            }}>
              <div style={{ marginBottom: "1rem" }}>
                <span className="badge badge-maroon" style={{ background: "var(--orange)", color: "#fff", border: "2px solid #fff" }}>{a.category || "Prestasi"}</span>
                <span style={{ marginLeft: "8px", fontFamily: "var(--font-sans)", fontSize: "14px", fontWeight: 700, color: "var(--offwhite)" }}>{a.year}</span>
              </div>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem", marginBottom: "0.8rem", lineHeight: 1.4 }}>{a.title}</h3>
              <p style={{ fontSize: "13px", color: "var(--gray-light)", lineHeight: 1.7, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
                {a.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── MARKETPLACE PREVIEW ───────────────────────────────── */}
      <section style={{
        background: "var(--black-soft)",
        borderTop: "1px solid #222",
        padding: "6rem 3rem",
      }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
            <div className="section-label" style={{ textAlign: "center" }}>Dapatkan Karya</div>
            <h2 className="section-title" style={{ textAlign: "center" }}>
              Handmade &amp; <span style={{ color: "var(--yellow)", textShadow: "4px 4px 0px var(--blue)" }}>Limited</span>
            </h2>
            <p style={{ color: "var(--gray-light)", marginTop: "1rem", fontSize: "14px", maxWidth: "400px", margin: "1rem auto 0" }}>
              Produk handmade eksklusif dari mahasiswa Kriya ITB. Setiap produk adalah karya unik.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.5rem", marginBottom: "3rem" }}>
            {products.map((p, i) => (
              <a key={p.id} href={p.shopeeUrl} target="_blank" rel="noopener noreferrer"
                className="card-hover"
                style={{ display: "block", background: "var(--black-muted)", borderRadius: "2px", overflow: "hidden", border: "1px solid #222", textDecoration: "none" }}>
                <div style={{ position: "relative", paddingBottom: "100%" }}>
                  <Image
                    src={p.imageUrl || "https://picsum.photos/400/400"}
                    alt={p.name}
                    fill
                    style={{ objectFit: "cover" }}
                  />
                  <div style={{ position: "absolute", top: "12px", left: "12px", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {p.labels.map((label) => (
                      <span key={label} className={`badge ${label === "Handmade" ? "badge-maroon" : "badge-olive"}`}>{label}</span>
                    ))}
                  </div>
                </div>
                <div style={{ padding: "1.2rem" }}>
                  <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", marginBottom: "4px" }}>{p.name}</div>
                  <div style={{ fontFamily: "var(--font-sans)", fontSize: "13px", color: "var(--maroon)", fontWeight: 600 }}>
                    Rp {p.price.toLocaleString("id-ID")}
                  </div>
                </div>
              </a>
            ))}
          </div>
          <div style={{ textAlign: "center" }}>
            <Link href="/marketplace" className="btn btn-primary">Lihat Semua Produk →</Link>
          </div>
        </div>
      </section>

      {/* ── CTA JOIN / DASHBOARD ────────────────────────────── */}
      {!session?.user && (
        <section style={{ padding: "6rem 3rem", textAlign: "center" }}>
          <div style={{ maxWidth: "600px", margin: "0 auto" }}>
            <div className="section-label" style={{ textAlign: "center" }}>Bergabung</div>
            <h2 className="section-title" style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              Jadilah Bagian dari<br />Komunitas <em style={{ color: "var(--magenta)", fontStyle: "italic", fontWeight: 400 }}>Kriya</em>
            </h2>
            <p style={{ color: "var(--gray-light)", fontSize: "15px", marginBottom: "2.5rem", lineHeight: 1.8 }}>
              Daftar sebagai member dan dapatkan akses ke konten eksklusif, workshop, dan material kriya.
            </p>
            <Link href="/register" className="btn btn-primary" style={{ fontSize: "13px", padding: "14px 32px" }}>
              Daftar Sekarang
            </Link>
          </div>
        </section>
      )}
    </>
  );
}
