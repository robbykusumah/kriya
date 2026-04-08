import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session || (session.user as any).role !== "ADMIN") redirect("/");

  const [karyaCount, prestasiCount, productCount, userCount] = await Promise.all([
    prisma.post.count(),
    prisma.achievement.count(),
    prisma.product.count(),
    prisma.user.count(),
  ]);

  const navItems = [
    { href: "/admin",             label: "Overview",    icon: "◈" },
    { href: "/admin/karya",       label: "Karya",       icon: "◉", count: karyaCount },
    { href: "/admin/prestasi",    label: "Prestasi",    icon: "◆", count: prestasiCount },
    { href: "/admin/marketplace", label: "Marketplace", icon: "◇", count: productCount },
    { href: "/admin/users",       label: "Users",       icon: "○", count: userCount },
  ];

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div style={{ padding: "0 1.5rem", marginBottom: "2rem" }}>
          <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "4px" }}>Admin Panel</div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: "1rem" }}>TERIKAT KRIYA</div>
        </div>

        <nav>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              style={{
                display: "flex", alignItems: "center", justifyContent: "space-between",
                padding: "10px 1.5rem",
                fontFamily: "var(--font-sans)", fontSize: "13px",
                color: "var(--gray-light)",
                transition: "color 0.2s, background 0.2s",
                textDecoration: "none",
                borderLeft: "2px solid transparent",
              }}
              className="admin-nav-link"
            >
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ color: "var(--maroon)", fontSize: "14px" }}>{item.icon}</span>
                {item.label}
              </div>
              {item.count !== undefined && (
                <span style={{ fontSize: "11px", color: "var(--gray)", background: "#222", padding: "2px 8px", borderRadius: "10px" }}>
                  {item.count}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div style={{ padding: "1.5rem", marginTop: "2rem", borderTop: "1px solid #222" }}>
          <Link href="/" style={{ fontSize: "12px", color: "var(--gray)", textDecoration: "none", display: "flex", alignItems: "center", gap: "6px" }}>
            ← Kembali ke Website
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="admin-main">
        {children}
      </main>

      <style>{`
        .admin-nav-link:hover {
          color: var(--offwhite) !important;
          background: rgba(123,28,28,0.08);
          border-left-color: var(--maroon) !important;
        }
      `}</style>
    </div>
  );
}
