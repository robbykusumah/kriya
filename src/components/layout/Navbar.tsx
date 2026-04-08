"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

const navLinks = [
  { href: "/about",       label: "About" },
  { href: "/karya",       label: "Galeri Karya" },
  { href: "/prestasi",    label: "Prestasi" },
  { href: "/marketplace", label: "Pasar Seni" },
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

  return (
    <>
      <nav className={`fixed top-0 w-full z-[60] transition-all duration-300 ease-in-out ${
        menuOpen 
          ? "bg-transparent py-6 border-b border-transparent" 
          : scrolled 
            ? "bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#EAEAEA] py-4 shadow-sm" 
            : "bg-[#FAF9F5]/0 border-b border-transparent py-6"
      }`}>
        <div className="max-w-screen-xl mx-auto px-6 md:px-12 flex items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="group flex items-center gap-2">
            <span className="font-serif text-2xl tracking-tighter text-gray-900 group-hover:text-[#BC5E48] transition-colors duration-300">
              Terikat<span className="font-sans font-light text-gray-400 ml-1 tracking-normal text-lg">Kriya</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`font-sans text-sm tracking-wide transition-colors duration-300 ${pathname === link.href ? "text-[#BC5E48] font-medium" : "text-gray-600 hover:text-gray-900"}`}
              >
                {link.label}
              </Link>
            ))}

            {/* Auth Section */}
            <div className="ml-4 flex items-center gap-4">
              {session ? (
                <>
                  {isAdmin && (
                    <Link href="/admin" className="text-xs font-medium uppercase tracking-widest text-[#7B8C73] hover:text-gray-900 transition-colors">
                      Admin
                    </Link>
                  )}
                  <Link href="/" className="text-xs font-medium uppercase tracking-widest text-gray-500 hover:text-gray-900 transition-colors">
                    Dashboard
                  </Link>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="text-xs font-medium uppercase tracking-widest text-[#BC5E48] hover:text-gray-900 transition-colors"
                  >
                    Keluar
                  </button>
                </>
              ) : (
                <Link href="/login" className="px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded hover:bg-[#BC5E48] transition-colors duration-300">
                  Masuk Portal
                </Link>
              )}
            </div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="md:hidden text-gray-900 p-2 focus:outline-none relative z-[60]"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle Menu"
          >
            <div className="flex flex-col gap-1.5 items-end">
              <span className={`block h-[1.5px] bg-current transition-all duration-300 ${menuOpen ? "w-6 rotate-45 translate-y-[7.5px]" : "w-6"}`}/>
              <span className={`block h-[1.5px] bg-current transition-all duration-300 ${menuOpen ? "w-0 opacity-0" : "w-4"}`}/>
              <span className={`block h-[1.5px] bg-current transition-all duration-300 ${menuOpen ? "w-6 -rotate-45 -translate-y-[7.5px]" : "w-5"}`}/>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#FAF9F5] z-[55] flex flex-col items-center justify-center transition-all duration-300 ease-in-out ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}
      >
        <div className="flex flex-col items-center gap-8 w-full px-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`font-serif text-3xl transition-colors duration-300 ${pathname === link.href ? "text-[#BC5E48]" : "text-gray-900"}`}
            >
              {link.label}
            </Link>
          ))}
          
          <div className="w-12 h-px bg-gray-300 my-4" />

          {session ? (
            <div className="flex flex-col items-center gap-6">
              {isAdmin && <Link href="/admin" onClick={() => setMenuOpen(false)} className="font-sans text-sm tracking-widest uppercase text-[#7B8C73]">Panel Admin</Link>}
              <Link href="/" onClick={() => setMenuOpen(false)} className="font-sans text-sm tracking-widest uppercase text-gray-500">Dashboard</Link>
              <button onClick={() => { setMenuOpen(false); signOut({ callbackUrl: "/" }); }} className="font-sans text-sm tracking-widest uppercase text-[#BC5E48] font-bold mt-2">Keluar Sistem</button>
            </div>
          ) : (
            <Link href="/login" onClick={() => setMenuOpen(false)} className="px-8 py-3 bg-gray-900 text-white rounded mt-4">
              Masuk Portal
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
