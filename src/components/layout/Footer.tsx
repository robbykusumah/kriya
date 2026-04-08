import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{
      borderTop: "1px solid #2a2a2a",
      padding: "4rem 3rem 2rem",
      marginTop: "6rem",
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto",
        display: "grid",
        gridTemplateColumns: "2fr 1fr 1fr",
        gap: "3rem",
        marginBottom: "3rem",
      }}>
        {/* Brand */}
        <div>
          <div style={{ fontFamily: "var(--font-serif)", fontSize: "1.4rem", marginBottom: "1rem", letterSpacing: "0.03em" }}>
            TER<span style={{ color: "var(--magenta)" }}>I</span>KAT <span style={{ color: "var(--magenta)" }}>KRIYA</span> ITB
          </div>
          <p style={{ fontSize: "13px", color: "var(--gray)", lineHeight: 1.8, maxWidth: "280px" }}>
            Komunitas mahasiswa Kriya FSRD Institut Teknologi Bandung. Galeri, portofolio, dan gateway kreatif.
          </p>
          <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem" }}>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
               style={{ color: "var(--gray-light)", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase" }}
               className="link-underline">
              Instagram
            </a>
            <span style={{ color: "var(--gray)" }}>·</span>
            <a href="https://shopee.co.id" target="_blank" rel="noopener noreferrer"
               style={{ color: "var(--gray-light)", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase" }}
               className="link-underline">
              Shopee
            </a>
          </div>
        </div>

        {/* Navigasi */}
        <div>
          <div style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "1.2rem" }}>
            Navigasi
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {[
              { href: "/about",       label: "About" },
              { href: "/karya",       label: "Karya" },
              { href: "/prestasi",    label: "Prestasi" },
              { href: "/marketplace", label: "Marketplace" },
            ].map((link) => (
              <Link key={link.href} href={link.href}
                className="link-underline"
                style={{ fontSize: "13px", color: "var(--gray-light)", display: "inline-block" }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Member */}
        <div>
          <div style={{ fontSize: "11px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "1.2rem" }}>
            Member
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
            {[
              { href: "/login",     label: "Masuk" },
              { href: "/register",  label: "Daftar" },
              { href: "/", label: "Dashboard" },
            ].map((link) => (
              <Link key={link.href} href={link.href}
                className="link-underline"
                style={{ fontSize: "13px", color: "var(--gray-light)", display: "inline-block" }}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        borderTop: "1px solid #1e1e1e",
        paddingTop: "1.5rem",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "1rem",
      }}>
        <span style={{ fontSize: "11px", color: "var(--gray)", letterSpacing: "0.05em" }}>
          © {year} TERIKAT KRIYA ITB. All rights reserved.
        </span>
        <span style={{ fontSize: "11px", color: "var(--gray)", letterSpacing: "0.05em" }}>
          FSRD · Institut Teknologi Bandung
        </span>
      </div>
    </footer>
  );
}
