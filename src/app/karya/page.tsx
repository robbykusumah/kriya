"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

type ContentType = "ALL" | "PHOTO" | "VIDEO" | "BLOG";

interface Post {
  id: string;
  title: string;
  slug: string;
  type: string;
  thumbnail: string | null;
  imageUrl: string | null;
  caption: string | null;
  artistName: string | null;
  year: number | null;
  visibility: string;
  category: string | null;
}

const TABS: { key: ContentType; label: string }[] = [
  { key: "ALL",   label: "Semua" },
  { key: "PHOTO", label: "Foto" },
  { key: "VIDEO", label: "Video" },
  { key: "BLOG",  label: "Blog" },
];

export default function KaryaPage() {
  const [posts, setPosts]   = useState<Post[]>([]);
  const [filter, setFilter] = useState<ContentType>("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const url = filter === "ALL" ? "/api/karya" : `/api/karya?type=${filter}`;
    fetch(url)
      .then((r) => r.json())
      .then((data) => { setPosts(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, [filter]);

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-[#1A1A1A]">
      {/* ── HEADER ────────────────────────────────────────── */}
      <section className="pt-36 pb-20 px-6 md:px-12 max-w-screen-xl mx-auto">
        <span className="font-sans text-[11px] font-semibold tracking-widest uppercase text-gray-400 mb-6 block">Koleksi Terbuka</span>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-12 border-b border-[#EAEAEA] pb-12">
          <h1 className="font-serif text-5xl md:text-7xl leading-none text-gray-900 tracking-tight">
            Karya &amp;<br />
            <em className="text-[#BC5E48] font-normal not-italic">Ekspresi</em>
          </h1>
          
          {/* FSRD Elegant Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setFilter(tab.key)}
                className={`px-5 py-2 rounded-sm font-sans text-xs tracking-widest uppercase transition-all duration-300 ${
                  filter === tab.key 
                    ? "bg-[#7B8C73] text-white font-medium" 
                    : "bg-transparent text-gray-500 hover:text-gray-900"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MASONRY GALLERY ────────────────────────────────────────── */}
      <section className="px-6 md:px-12 pb-32 max-w-screen-xl mx-auto">
        {loading ? (
          <div className="py-32 flex justify-center items-center">
            <span className="font-serif text-2xl text-gray-400 italic">Membuka arsip seni...</span>
          </div>
        ) : posts.length === 0 ? (
          <div className="py-32 flex justify-center items-center">
            <span className="font-serif text-2xl text-gray-400 italic">Belum ada karya untuk label ini.</span>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
            {posts.map((post, i) => {
              const imgSrc = post.thumbnail || post.imageUrl || `https://picsum.photos/seed/${post.id}/600/800`;
              const isMp4 = imgSrc.toLowerCase().endsWith(".mp4");
              
              // Dynamic pseudo-random heights to guarantee masonry staggered look
              const aspectRatios = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]", "aspect-[2/3]", "aspect-[3/5]"];
              const ratioClass = aspectRatios[i % aspectRatios.length];

              return (
                <div key={post.id} className="break-inside-avoid">
                  <Link href={`/karya/${post.slug}`} className="group relative block rounded-md overflow-hidden bg-gray-100 shadow-sm hover:shadow-xl transition-shadow duration-500">
                    
                    <div className={`relative w-full ${ratioClass} overflow-hidden`}>
                      {isMp4 ? (
                        <video src={imgSrc} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                      ) : (
                        <Image src={imgSrc} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" />
                      )}

                      {/* Video Indicator */}
                      {post.type === "VIDEO" && (
                        <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white z-10">
                          <span className="text-sm ml-1">▶</span>
                        </div>
                      )}
                      
                      {/* Security / Member Area Badge */}
                      {post.visibility === "MEMBER_ONLY" && (
                        <div className="absolute top-4 right-4 px-3 py-1.5 bg-[#1A1A1A]/80 backdrop-blur-sm rounded text-[9px] tracking-widest uppercase font-semibold text-[#BC5E48] border border-[#BC5E48]/30 z-10">
                          🔒 Internal
                        </div>
                      )}

                      {/* Elaborate Aesthetic Hover Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6">
                        <span className="inline-block px-2 py-1 bg-[#BC5E48] text-white text-[9px] uppercase tracking-widest font-semibold rounded-sm mb-3 w-max">
                          {post.type}
                        </span>
                        <h3 className="font-serif text-2xl text-white mb-1 leading-tight drop-shadow-sm">{post.title}</h3>
                        {post.artistName && (
                          <p className="font-sans text-sm text-gray-200 font-light drop-shadow-sm">
                            {post.artistName}{post.year ? ` • ${post.year}` : ""}
                          </p>
                        )}
                      </div>
                    </div>

                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
