import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-24 bg-gray-900 text-white text-center">
      <div className="max-w-screen-xl mx-auto px-6">
        <h2 className="font-serif text-4xl mb-4 tracking-tight">
          Terikat Kriya <span className="font-sans tracking-[0.2em] text-[10px] align-top relative top-2 ml-2 opacity-50">EST. {year}</span>
        </h2>
        <p className="font-sans text-sm text-gray-400 font-light max-w-sm mx-auto mb-12">
          Merangkai masa lalu, membentuk masa kini, mengkristalkan estetika di masa depan.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 font-sans text-xs tracking-widest uppercase text-gray-500">
          <Link href="/about" className="hover:text-white transition-colors">Tentang Kami</Link>
          <Link href="/karya" className="hover:text-white transition-colors">Galeri</Link>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
