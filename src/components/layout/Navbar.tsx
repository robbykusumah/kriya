"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

const navLinks = [
  { href: "/about",       label: "About" },
  { href: "/karya",       label: "Karya" },
  { href: "/prestasi",    label: "Prestasi" },
  { href: "/marketplace", label: "Marketplace" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = useSession();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isAdmin  = (session?.user as any)?.role === "ADMIN";
  const isMember = !!session?.user;

  return (
    <>
      <nav className={`navbar ${scrolled || menuOpen ? "scrolled" : ""}`}>
        {/* Logo */}
        <Link href="/" style={{ display: "flex", flexDirection: "column", gap: "2px", background: "#fff", padding: "8px 12px", borderRadius: "50%", transform: "scale(0.9)", textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ color: "var(--magenta)", fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "20px", lineHeight: 1, letterSpacing: "-0.05em" }}>ter</span>
            <div style={{ width: "20px", height: "2.5px", background: "var(--magenta)", marginTop: "4px" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center" }}>
            <span style={{ color: "var(--green)", fontFamily: "var(--font-sans)", fontWeight: 800, fontSize: "20px", lineHeight: 1, letterSpacing: "-0.05em" }}>ikat</span>
            <div style={{ width: "28px", height: "2.5px", background: "var(--green)", marginTop: "4px" }} />
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-underline"
              style={{
                fontFamily: "var(--font-sans)",
                fontSize: "12px",
                fontWeight: 500,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: pathname === link.href ? "var(--magenta)" : "var(--offwhite)",
                transition: "color 0.2s",
              }}
            >
              {link.label}
            </Link>
          ))}

          {/* Auth section */}
          {session ? (
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              {isAdmin && (
                <Link href="/admin" className="btn btn-outline" style={{ padding: "6px 16px", fontSize: "11px" }}>
                  Admin
                </Link>
              )}
              <Link href="/" className="btn btn-outline" style={{ padding: "6px 16px", fontSize: "11px" }}>
                Dashboard
              </Link>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="btn btn-ghost"
                style={{ padding: "6px 16px", fontSize: "11px" }}
              >
                Keluar
              </button>
            </div>
          ) : (
            <Link href="/login" className="btn btn-primary" style={{ padding: "8px 20px", fontSize: "11px" }}>
              Masuk
            </Link>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: "8px" }}
          aria-label="Menu"
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <span style={{
              display: "block", width: "22px", height: "1.5px",
              background: "var(--offwhite)",
              transition: "transform 0.2s",
              transform: menuOpen ? "rotate(45deg) translate(4px, 4px)" : "none"
            }}/>
            <span style={{
              display: "block", width: "22px", height: "1.5px",
              background: "var(--offwhite)",
              opacity: menuOpen ? 0 : 1,
              transition: "opacity 0.2s"
            }}/>
            <span style={{
              display: "block", width: "22px", height: "1.5px",
              background: "var(--offwhite)",
              transition: "transform 0.2s",
              transform: menuOpen ? "rotate(-45deg) translate(4px, -4px)" : "none"
            }}/>
          </div>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{
          position: "fixed", inset: 0, zIndex: 99,
          background: "var(--black)",
          paddingTop: "72px",
          display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: "2.5rem",
          animation: "fadeIn 0.2s ease"
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "2rem",
                color: pathname === link.href ? "var(--magenta)" : "var(--offwhite)",
              }}
            >
              {link.label}
            </Link>
          ))}
          {session ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem", marginTop: "2rem", borderTop: "1px solid #333", paddingTop: "2rem", width: "100%" }}>
              {isAdmin && <Link href="/admin" onClick={() => setMenuOpen(false)} style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "var(--gray-light)" }}>Panel Admin</Link>}
              <Link href="/" onClick={() => setMenuOpen(false)} style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "var(--gray-light)" }}>Dashboard</Link>
              <button onClick={() => { setMenuOpen(false); signOut({ callbackUrl: "/" }); }} style={{ fontFamily: "var(--font-sans)", fontSize: "14px", fontWeight: "bold", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--magenta)", background: "none", border: "none", cursor: "pointer", marginTop: "1rem" }}>Keluar Sistem</button>
            </div>
          ) : (
            <Link href="/login" onClick={() => setMenuOpen(false)} className="btn btn-primary" style={{ marginTop: "2rem" }}>Masuk</Link>
          )}
        </div>
      )}
    </>
  );
}
