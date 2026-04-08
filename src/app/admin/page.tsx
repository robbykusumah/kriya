import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminPage() {
  const [karyaCount, prestasiCount, productCount, userCount, recentKarya, recentUsers] = await Promise.all([
    prisma.post.count(),
    prisma.achievement.count(),
    prisma.product.count(),
    prisma.user.count(),
    prisma.post.findMany({ take: 5, orderBy: { createdAt: "desc" }, select: { id: true, title: true, type: true, createdAt: true, visibility: true } }),
    prisma.user.findMany({ take: 5, orderBy: { createdAt: "desc" }, select: { id: true, name: true, email: true, role: true, createdAt: true } }),
  ]);

  const stats = [
    { label: "Total Karya", value: karyaCount, href: "/admin/karya",       icon: "◉", color: "var(--maroon)" },
    { label: "Prestasi",    value: prestasiCount, href: "/admin/prestasi",  icon: "◆", color: "var(--olive-light)" },
    { label: "Produk",      value: productCount, href: "/admin/marketplace", icon: "◇", color: "var(--maroon)" },
    { label: "Users",       value: userCount,    href: "/admin/users",      icon: "○", color: "var(--olive-light)" },
  ];

  return (
    <div>
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "6px" }}>Dashboard</div>
        <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2.2rem", lineHeight: 1.2 }}>Overview</h1>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1rem", marginBottom: "2.5rem" }}>
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="card-hover" style={{
            display: "block", background: "var(--black-soft)", border: "1px solid #222",
            padding: "1.5rem", borderRadius: "2px", textDecoration: "none",
          }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
              <span style={{ fontSize: "20px", color: s.color }}>{s.icon}</span>
              <span style={{ fontSize: "10px", color: "var(--gray)", letterSpacing: "0.1em", textTransform: "uppercase" }}>View →</span>
            </div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "2.5rem", color: "var(--offwhite)", lineHeight: 1 }}>{s.value}</div>
            <div style={{ fontSize: "11px", color: "var(--gray-light)", marginTop: "6px", letterSpacing: "0.05em" }}>{s.label}</div>
          </Link>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
        {/* Recent Karya */}
        <div style={{ background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px", padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>Karya Terbaru</h2>
            <Link href="/admin/karya" style={{ fontSize: "11px", color: "var(--maroon)", textDecoration: "none" }}>Lihat semua →</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {recentKarya.map((k) => (
              <div key={k.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "0.8rem", borderBottom: "1px solid #1e1e1e" }}>
                <div>
                  <div style={{ fontSize: "13px", color: "var(--offwhite)", marginBottom: "2px" }}>{k.title}</div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <span className="badge badge-maroon" style={{ fontSize: "9px" }}>{k.type}</span>
                    {k.visibility === "MEMBER_ONLY" && <span className="badge badge-olive" style={{ fontSize: "9px" }}>Member</span>}
                  </div>
                </div>
                <span style={{ fontSize: "11px", color: "var(--gray)" }}>
                  {new Date(k.createdAt).toLocaleDateString("id-ID")}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
        <div style={{ background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px", padding: "1.5rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.2rem" }}>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.1rem" }}>User Terbaru</h2>
            <Link href="/admin/users" style={{ fontSize: "11px", color: "var(--maroon)", textDecoration: "none" }}>Lihat semua →</Link>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {recentUsers.map((u) => (
              <div key={u.id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: "0.8rem", borderBottom: "1px solid #1e1e1e" }}>
                <div>
                  <div style={{ fontSize: "13px", color: "var(--offwhite)", marginBottom: "2px" }}>{u.name}</div>
                  <div style={{ fontSize: "11px", color: "var(--gray)" }}>{u.email}</div>
                </div>
                <span className={`badge ${u.role === "ADMIN" ? "badge-maroon" : "badge-offwhite"}`} style={{ fontSize: "9px" }}>{u.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick actions */}
      <div style={{ marginTop: "2rem", padding: "1.5rem", background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px" }}>
        <div style={{ fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "1rem" }}>Aksi Cepat</div>
        <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link href="/admin/karya" className="btn btn-primary" style={{ fontSize: "12px", padding: "8px 20px" }}>+ Upload Karya</Link>
          <Link href="/admin/prestasi" className="btn btn-outline" style={{ fontSize: "12px", padding: "8px 20px" }}>+ Tambah Prestasi</Link>
          <Link href="/admin/marketplace" className="btn btn-outline" style={{ fontSize: "12px", padding: "8px 20px" }}>+ Tambah Produk</Link>
        </div>
      </div>
    </div>
  );
}
