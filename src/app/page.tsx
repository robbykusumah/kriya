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
      take: 8,
      include: { author: { select: { name: true } } },
    }),
    prisma.achievement.findMany({ orderBy: { year: "desc" }, take: 4 }),
    prisma.product.findMany({ orderBy: { createdAt: "desc" }, take: 4 }),
    session?.user ? prisma.exclusivePost.findMany({ orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } }) : Promise.resolve([]),
    session?.user ? prisma.post.findMany({ where: { visibility: "MEMBER_ONLY" }, orderBy: { createdAt: "desc" } }) : Promise.resolve([])
  ]);

  let dbUser = null;
  if (session?.user?.email) {
    dbUser = await prisma.user.findUnique({ where: { email: session.user.email } });
  }

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-[#1A1A1A]">
      
      {/* ── GUEST HERO / DASHBOARD LAYOUT ────────────────────────────────────── */}
      {!dbUser ? (
        <section className="min-h-screen pt-24 pb-12 flex items-center">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            
            <div className="md:col-span-5 flex flex-col items-start z-10">
               <span className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#7B8C73] mb-8 border-b border-[#EAEAEA] pb-3 w-full">FSRD • Institut Teknologi Bandung</span>
               <h1 className="font-serif text-6xl md:text-[5.5rem] leading-[0.95] text-gray-900 mb-8">
                 Terikat<br/>
                 <em className="text-[#BC5E48] font-normal not-italic">Kriya</em>
               </h1>
               <p className="font-sans text-gray-600 mb-10 max-w-sm leading-relaxed text-base">
                 Galeri kurasi digital komunitas seni rupa Kriya. Mengeksplorasi batas material, cipta karya, dan jejak estetik mahasiswa rupa ITB.
               </p>
               <div className="flex flex-wrap gap-4">
                 <Link href="/karya" className="px-8 py-3 bg-gray-900 text-white text-sm font-medium rounded hover:bg-[#BC5E48] transition-colors duration-400">
                   Jelajahi Galeri
                 </Link>
                 <Link href="/marketplace" className="px-8 py-3 bg-transparent border border-gray-300 text-gray-900 text-sm font-medium rounded hover:border-gray-900 transition-colors duration-400">
                   Pasar Seni
                 </Link>
               </div>
            </div>

            <div className="md:col-span-7 h-[50vh] md:h-[75vh] w-full relative rounded-sm overflow-hidden group">
              <Image 
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&q=80" 
                alt="Karya Kriya ITB" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-[1200ms] ease-out mix-blend-multiply opacity-90" 
                priority
              />
            </div>
            
          </div>
        </section>
      ) : (
        /* DYNAMIC USER DASHBOARD (REFACTORED TO FSRD AESTHETIC) */
        <section className="pt-32 pb-20 px-6 md:px-12 bg-white border-b border-[#EAEAEA]">
          <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-start gap-12">
            
            {/* Dashboard Welcome */}
            <div className="flex-1">
              <div className="flex items-center gap-6 mb-8">
                {dbUser.avatarUrl && (
                  <div className="w-20 h-20 rounded-full overflow-hidden relative border border-[#EAEAEA]">
                    <Image src={dbUser.avatarUrl} alt={dbUser.name || ""} fill className="object-cover" />
                  </div>
                )}
                <div>
                  <div className="font-sans text-[10px] font-semibold tracking-widest uppercase text-[#BC5E48] mb-1">
                    {dbUser.role === "ADMIN" ? "Administrator" : "Member"} {dbUser.angkatan ? `• ${dbUser.angkatan}` : ""}
                  </div>
                  <h1 className="font-serif text-4xl text-gray-900">
                    Selamat datang, <em className="not-italic text-[#7B8C73]">{dbUser.name}</em>
                  </h1>
                </div>
              </div>
              <ProfileEditor initialUser={dbUser} />
            </div>

            {/* Admin/Member Actions */}
            <div className="w-full md:w-80 shrink-0 flex flex-col gap-3">
              <div className="font-sans text-[10px] font-semibold tracking-widest uppercase text-gray-400 mb-2 border-b border-gray-100 pb-2">Aksi Cepat</div>
              {dbUser.role === "ADMIN" && (
                <>
                  <Link href="/admin/users" className="block w-full px-5 py-3 text-center bg-gray-900 text-white text-xs font-semibold tracking-widest uppercase rounded hover:bg-[#BC5E48] transition-colors">Dasbor Admin</Link>
                  <Link href="/admin/karya" className="block w-full px-5 py-3 text-center bg-transparent border border-gray-200 text-gray-900 text-xs font-semibold tracking-widest uppercase rounded hover:border-gray-900 transition-colors">Manajemen Karya</Link>
                </>
              )}
              {dbUser.role !== "ADMIN" && (dbUser as any).canUpload && (
                 <Link href="/karya/tambah" className="block w-full px-5 py-3 text-center bg-[#BC5E48] text-white text-xs font-semibold tracking-widest uppercase rounded hover:bg-gray-900 transition-colors">Upload Karya Baru</Link>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ── KARYA TERBARU (MASONRY LAYOUT) ─────────────────────────────────── */}
      <section className="py-24 max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-[#EAEAEA] pb-8">
          <div>
            <span className="font-sans text-[11px] font-semibold tracking-widest uppercase text-gray-400 mb-4 block">Eksibisi Publik</span>
            <h2 className="font-serif text-4xl md:text-5xl text-gray-900">Kurasi Karya Terbaru</h2>
          </div>
          <Link href="/karya" className="text-xs font-semibold uppercase tracking-widest text-[#7B8C73] hover:text-gray-900 transition-all mb-2">
            Lihat Arsip Lengkap &rarr;
          </Link>
        </div>

        {/* Masonry Columns Implementation */}
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6">
          {recentKarya.map((karya) => {
            const src = karya.thumbnail || karya.imageUrl || "https://picsum.photos/600/400";
            const isVideo = src.toLowerCase().endsWith(".mp4");
            
            return (
              <div key={karya.id} className="break-inside-avoid mb-6">
                <Link href={`/karya/${karya.slug}`} className="group relative block rounded overflow-hidden bg-gray-100">
                  {isVideo ? (
                    <video src={src} autoPlay loop muted playsInline className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                  ) : (
                    <Image src={src} alt={karya.title} width={600} height={800} className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                  )}
                  
                  {/* Subtle Aesthetic Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[9px] uppercase tracking-widest font-semibold rounded-sm mb-3 w-max">
                      {karya.type}
                    </span>
                    <h3 className="font-serif text-2xl text-white mb-1 leading-tight">{karya.title}</h3>
                    {karya.author?.name && (
                      <p className="font-sans text-sm text-gray-300 font-light">oleh {karya.author.name}</p>
                    )}
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── PRIVATE USER SECTIONS (Only visible to logged in users) ─────── */}
      {dbUser && (
        <section className="py-20 bg-white border-y border-[#EAEAEA]">
          <div className="max-w-screen-xl mx-auto px-6 md:px-12 space-y-24">
            
            {/* Exclusive Feed Grid */}
            {exclusivePosts.length > 0 && (
              <div>
                <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4 mb-8">
                  <h2 className="font-serif text-3xl text-gray-900">Konten <em className="text-[#BC5E48]">Eksklusif</em></h2>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Member Area</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {exclusivePosts.map((post) => (
                    <Link key={post.id} href={`/exclusive/${post.id}`} className="group block border border-[#EAEAEA] rounded overflow-hidden hover:border-[#BC5E48] transition-colors duration-300">
                      {post.imageUrl && (
                        <div className="relative w-full h-48 overflow-hidden bg-gray-100">
                          <Image src={post.imageUrl} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                        </div>
                      )}
                      <div className="p-6">
                        <h3 className="font-serif text-xl text-gray-900 mb-2 group-hover:text-[#BC5E48] transition-colors">{post.title}</h3>
                        <p className="font-sans text-sm text-gray-600 line-clamp-2 leading-relaxed">{post.content}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Member Internal Works */}
            {memberKarya.length > 0 && (
              <div>
                <div className="border-b border-[#EAEAEA] pb-4 mb-8">
                  <h2 className="font-serif text-3xl text-gray-900">Arsip <em className="text-[#7B8C73]">Internal</em></h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-5 gap-4">
                  {memberKarya.map((k) => (
                    <Link key={k.id} href={`/karya/${k.slug}`} className="group block relative overflow-hidden rounded bg-gray-100 aspect-[3/4]">
                      <Image src={k.thumbnail || k.imageUrl || "https://picsum.photos/300/400"} alt={k.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gray-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                        <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <h4 className="font-serif text-lg text-white mb-2">{k.title}</h4>
                          <span className="text-[9px] uppercase tracking-widest font-bold text-[#EAEAEA]">{k.type}</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

    </div>
  );
}
