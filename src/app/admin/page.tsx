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
    { label: "Total Karya", value: karyaCount, href: "/admin/karya",       icon: "◉" },
    { label: "Prestasi",    value: prestasiCount, href: "/admin/prestasi",  icon: "◆" },
    { label: "Produk Seni", value: productCount, href: "/admin/marketplace", icon: "◇" },
    { label: "Anggota",     value: userCount,    href: "/admin/users",      icon: "○" },
  ];

  return (
    <div className="max-w-screen-xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="font-serif text-4xl text-gray-900 leading-tight">Ikhtisar Platform</h1>
        <p className="font-sans text-sm text-gray-500 mt-2">Ringkasan aktivitas dan karya di dalam komunitas Terikat Kriya.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className="group block bg-white border border-[#EAEAEA] hover:border-[#BC5E48] rounded-md p-6 transition-colors duration-300">
            <div className="flex justify-between items-start mb-6">
              <span className="text-xl text-[#7B8C73] group-hover:text-[#BC5E48] transition-colors">{s.icon}</span>
              <span className="font-sans text-[10px] uppercase tracking-widest text-gray-400 group-hover:text-[#BC5E48] font-semibold transition-colors">Buka &rarr;</span>
            </div>
            <div className="font-serif text-5xl text-gray-900 mb-2">{s.value}</div>
            <div className="font-sans text-xs uppercase tracking-widest text-gray-500 font-semibold">{s.label}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        {/* Recent Karya */}
        <div className="bg-white border border-[#EAEAEA] rounded-md p-8">
          <div className="flex justify-between items-center mb-6 border-b border-[#EAEAEA] pb-4">
            <h2 className="font-serif text-2xl text-gray-900">Arsip Terbaru</h2>
            <Link href="/admin/karya" className="font-sans text-[11px] uppercase tracking-widest text-[#7B8C73] hover:text-gray-900 font-semibold transition-colors">Lihat Semua</Link>
          </div>
          <div className="flex flex-col">
            {recentKarya.map((k) => (
              <div key={k.id} className="flex justify-between items-center py-4 border-b border-[#EAEAEA] last:border-0 hover:bg-gray-50 transition-colors px-2 -mx-2 rounded">
                <div>
                  <div className="font-sans text-sm font-medium text-gray-900 mb-1.5">{k.title}</div>
                  <div className="flex gap-2">
                    <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-[10px] uppercase tracking-widest font-semibold">{k.type}</span>
                    {k.visibility === "MEMBER_ONLY" && <span className="bg-[#BC5E48]/10 text-[#BC5E48] px-2 py-0.5 rounded text-[10px] uppercase tracking-widest font-semibold">Internal</span>}
                  </div>
                </div>
                <span className="font-sans text-xs text-gray-400">
                  {new Date(k.createdAt).toLocaleDateString("id-ID", { day: "2-digit", month: "short", year: "numeric" })}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Users */}
        <div className="bg-white border border-[#EAEAEA] rounded-md p-8">
          <div className="flex justify-between items-center mb-6 border-b border-[#EAEAEA] pb-4">
            <h2 className="font-serif text-2xl text-gray-900">Anggota Baru</h2>
            <Link href="/admin/users" className="font-sans text-[11px] uppercase tracking-widest text-[#7B8C73] hover:text-gray-900 font-semibold transition-colors">Lihat Semua</Link>
          </div>
          <div className="flex flex-col">
            {recentUsers.map((u) => (
              <div key={u.id} className="flex justify-between items-center py-4 border-b border-[#EAEAEA] last:border-0 hover:bg-gray-50 transition-colors px-2 -mx-2 rounded">
                <div>
                  <div className="font-sans text-sm font-medium text-gray-900 mb-1">{u.name}</div>
                  <div className="font-sans text-xs text-gray-500">{u.email}</div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] uppercase tracking-widest font-semibold ${u.role === "ADMIN" ? "bg-[#7B8C73]/10 text-[#7B8C73]" : "bg-gray-100 text-gray-600"}`}>
                  {u.role === "ADMIN" ? "Admin" : "Anggota"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-gray-50 rounded-md p-8 border border-[#EAEAEA]">
        <div className="font-sans text-[10px] uppercase tracking-widest text-gray-400 font-semibold mb-4">Aksi Eksekutif</div>
        <div className="flex flex-wrap gap-4">
          <Link href="/admin/karya" className="px-6 py-3 bg-gray-900 text-white font-sans text-xs uppercase tracking-widest font-semibold rounded shadow-sm hover:bg-[#BC5E48] transition-colors">
            + Unggah Karya
          </Link>
          <Link href="/admin/prestasi" className="px-6 py-3 bg-white border border-[#EAEAEA] text-gray-900 font-sans text-xs uppercase tracking-widest font-semibold rounded hover:border-gray-900 transition-colors">
            + Tambah Prestasi
          </Link>
          <Link href="/admin/marketplace" className="px-6 py-3 bg-white border border-[#EAEAEA] text-gray-900 font-sans text-xs uppercase tracking-widest font-semibold rounded hover:border-gray-900 transition-colors">
            + Rilis Produk
          </Link>
        </div>
      </div>
    </div>
  );
}
