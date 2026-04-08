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
    <div className="flex flex-col md:flex-row min-h-screen pt-24 bg-[#FAF9F5]">
      {/* Sidebar FSRD Style */}
      <aside className="w-full md:w-64 shrink-0 bg-white border-b md:border-b-0 md:border-r border-[#EAEAEA] py-6 md:sticky md:top-24 h-auto md:h-[calc(100vh-6rem)] overflow-y-auto">
        <div className="px-6 mb-8 hidden md:block">
          <div className="font-sans text-[10px] tracking-widest uppercase text-[#BC5E48] mb-1 font-semibold">Ruang Kontrol</div>
          <div className="font-serif text-xl text-gray-900 border-b border-[#EAEAEA] pb-4">Dasbor Admin</div>
        </div>

        <nav className="flex md:flex-col overflow-x-auto md:overflow-visible px-4 md:px-0 w-full whitespace-nowrap hide-scrollbar pb-2 md:pb-0">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center justify-between px-4 md:px-6 py-3 font-sans text-sm text-gray-600 transition-all duration-300 border-b-2 md:border-b-0 md:border-l-2 border-transparent hover:bg-gray-50 hover:text-gray-900 hover:border-[#BC5E48]"
            >
              <div className="flex items-center gap-3">
                <span className="text-[#BC5E48] text-[10px]">{item.icon}</span>
                <span className="font-medium tracking-wide">{item.label}</span>
              </div>
              {item.count !== undefined && (
                <span className="ml-4 text-[10px] font-bold text-[#7B8C73] bg-[#7B8C73]/10 px-2 py-0.5 rounded-full">
                  {item.count}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="px-6 mt-8 pt-6 border-t border-[#EAEAEA] hidden md:block">
          <Link href="/" className="font-sans text-xs font-semibold tracking-widest uppercase text-gray-400 hover:text-gray-900 transition-colors flex items-center gap-2">
            &larr; Beranda Publik
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-12 overflow-x-auto bg-white">
        {children}
      </main>
    </div>
  );
}
