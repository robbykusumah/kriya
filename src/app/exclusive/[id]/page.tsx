import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

interface ExclusivePageProps {
  params: { id: string };
}

export default async function ExclusivePostPage({ params }: ExclusivePageProps) {
  const session = await getServerSession(authOptions);
  
  // Guard: Protect route from non-members
  if (!session?.user) {
    return (
      <div className="min-h-screen bg-[#FAF9F5] flex flex-col items-center justify-center pt-24 pb-12 px-6">
        <h1 className="font-serif text-4xl text-gray-900 mb-4">Area Tertutup</h1>
        <p className="font-sans text-gray-600 mb-8 max-w-sm text-center">Silakan masuk menggunakan akun Terikat Kriya Anda untuk melihat konten ini.</p>
        <Link href="/login" className="px-6 py-3 bg-gray-900 text-white text-sm uppercase tracking-widest font-semibold rounded hover:bg-[#BC5E48] transition-colors">
          Masuk Portal
        </Link>
      </div>
    );
  }

  const post = await prisma.exclusivePost.findUnique({
    where: { id: params.id },
    include: { author: { select: { name: true, angkatan: true } } }
  });

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-[#FAF9F5] min-h-screen pt-36 pb-24 text-[#1A1A1A]">
      <article className="max-w-screen-md mx-auto px-6 md:px-12 bg-white border border-[#EAEAEA] p-8 md:p-16 rounded-md shadow-sm">
        
        <header className="mb-12 border-b border-[#EAEAEA] pb-8 items-center flex flex-col text-center">
          <span className="inline-block px-3 py-1 bg-[#BC5E48]/10 text-[#BC5E48] text-[10px] uppercase tracking-widest font-bold rounded-sm mb-6 border border-[#BC5E48]/20">
            🔒 Konten Eksklusif Member
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-gray-900 leading-[1.1] mb-6">
            {post.title}
          </h1>
          <div className="font-sans text-xs uppercase tracking-widest text-[#7B8C73] font-semibold">
            {post.author.name} {post.author.angkatan ? `• ${post.author.angkatan}` : ""}
          </div>
          <time className="font-sans text-xs text-gray-400 mt-2 block">
            {new Date(post.createdAt).toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
        </header>

        {post.imageUrl && (
          <div className="relative w-full aspect-video mb-12 rounded bg-gray-100 overflow-hidden border border-[#EAEAEA]">
            <Image 
              src={post.imageUrl} 
              alt={post.title} 
              fill 
              className="object-contain md:object-cover" 
              priority
            />
          </div>
        )}

        <div className="prose prose-lg prose-p:font-sans prose-p:text-gray-600 prose-p:leading-relaxed prose-headings:font-serif prose-headings:text-gray-900 max-w-none">
          {post.content ? (
            <p className="whitespace-pre-line text-justify md:text-left">{post.content}</p>
          ) : (
            <p className="italic text-gray-400 text-center">Tidak ada deskripsi teks.</p>
          )}
        </div>

        <footer className="mt-16 pt-8 border-t border-[#EAEAEA] text-center">
          <Link href="/" className="font-sans text-xs font-semibold uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors">
            &larr; Kembali ke Dasbor
          </Link>
        </footer>

      </article>
    </div>
  );
}
