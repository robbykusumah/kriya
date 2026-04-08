import { PrismaClient, Role, ContentType, Visibility } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.exclusivePost.deleteMany();
  await prisma.post.deleteMany();
  await prisma.achievement.deleteMany();
  await prisma.product.deleteMany();
  await prisma.user.deleteMany();

  // ─── USERS ────────────────────────────────────────────────────────
  const adminPassword = await bcrypt.hash("admin123", 10);
  const memberPassword = await bcrypt.hash("member123", 10);

  const admin = await prisma.user.create({
    data: {
      name: "Admin Terikat",
      email: "admin@terikatkriya.id",
      password: adminPassword,
      role: Role.ADMIN,
      bio: "Tim Publikasi TERIKAT KRIYA ITB",
      avatarUrl: "https://i.pravatar.cc/150?img=1",
    },
  });

  const member = await prisma.user.create({
    data: {
      name: "Bumi Prasetya",
      email: "bumi@terikatkriya.id",
      password: memberPassword,
      role: Role.MEMBER,
      bio: "Mahasiswa Kriya Tekstil angkatan 2022",
      avatarUrl: "https://i.pravatar.cc/150?img=2",
    },
  });

  console.log("✅ Users created");

  // ─── POSTS (KARYA) ─────────────────────────────────────────────────
  const posts = [
    {
      title: "Costume Karya Nusantara",
      slug: "costume-karya-nusantara",
      type: ContentType.PHOTO,
      thumbnail: "/uploads/dummy1_mannequins.jpg",
      imageUrl: "/uploads/dummy1_mannequins.jpg",
      caption: "Karya busana teaterikal memadukan kain beludru dan budaya",
      category: "Tekstil",
      description: "Desain kostum yang sangat dramatis ini merupakan buah karya mahasiswa Kriya dalam mengeksplorasi penggunaan bahan tekstil beludru merah dan jubah etnik Nusantara. Cocok digunakan untuk pertunjukan atau pameran instalasi seni yang berkarakter.",
      artistName: "Bumi Prasetya",
      year: 2024,
      media: "Beludru, Bulu Sintetis, Tenun",
      visibility: Visibility.PUBLIC,
      authorId: admin.id,
    },
    {
      title: "Eksibisi Pameran Tas Tenun",
      slug: "eksibisi-pameran-tas-tenun",
      type: ContentType.PHOTO,
      thumbnail: "/uploads/dummy2_bags.png",
      imageUrl: "/uploads/dummy2_bags.png",
      caption: "Pameran sudut kriya tekstil menampilkan corak neon meriah",
      category: "Tekstil",
      description: "Suasana booth pameran karya mahasiswa yang memamerkan produk-produk tas mini, tas selempang, dan kain gulung yang semuanya direkatkan dengan warna pop-art. Sentuhan gaya zine pada display menegaskan keberanian estetik para pencipta.",
      artistName: "Sari Dewi",
      year: 2024,
      media: "Benang Katun, Tinta Warna",
      visibility: Visibility.PUBLIC,
      authorId: admin.id,
    },
    {
      title: "Avant-Garde Futuristik",
      slug: "avant-garde-futuristik",
      type: ContentType.PHOTO,
      thumbnail: "/uploads/dummy3_fashion.jpg",
      imageUrl: "/uploads/dummy3_fashion.jpg",
      caption: "Paduan plastik dan warna holografik di manekin display",
      category: "Fashion Kontemporer",
      description: "Karya instalasi pakaian modern bertemakan 'Masa Depan Silau'. Memanfaatkan serat kain holografik, pembungkus plastik transparan (PVC), latar belakang tirai foil ungu muda yang memperlihatkan distorsi pantulan cahaya.",
      artistName: "Reza Firmansyah",
      year: 2023,
      media: "PVC Transparan, Kain Foil",
      visibility: Visibility.PUBLIC,
      authorId: admin.id,
    },
    {
      title: "Seni Kolase Pigura Campuran",
      slug: "seni-kolase-pigura-campuran",
      type: ContentType.PHOTO,
      thumbnail: "/uploads/dummy4_artgallery.jpg",
      imageUrl: "/uploads/dummy4_artgallery.jpg",
      caption: "Dinding galeri yang dipenuhi beragam lukisan berbingkai",
      category: "Lukis & Campur",
      description: "Setiap seniman mahasiswa menyumbangkan setidaknya satu bingkai dalam instalasi dinding yang dikumpulkan acak ini. Ada gaya surealis manusia dengan mata tiga, seni gaya pop art bergambar tokoh klasik, dan aneka corak ekspresionis naif.",
      artistName: "Kolaborasi Kriya",
      year: 2024,
      media: "Kanvas, Pigura Kayu",
      visibility: Visibility.PUBLIC,
      authorId: admin.id,
    },
    {
      title: "Headpiece Parade Busa Merah",
      slug: "headpiece-parade-busa-merah",
      type: ContentType.PHOTO,
      thumbnail: "/uploads/dummy5_headpiece.jpg",
      imageUrl: "/uploads/dummy5_headpiece.jpg",
      caption: "Topeng mahkota berbahan dasar eva sponge untuk karnaval",
      category: "Properti",
      description: "Detail tata rias wajah (face painting) disatukan dengan sebuah headpiece raksasa yang dibentuk dengan bahan busa hati (Eva Sponge). Mahkota berwarna merah api ini dibuat untuk karnaval arak-arakan kota.",
      artistName: "Layla Nuraini",
      year: 2024,
      media: "Eva Sponge (Busa Hati)",
      visibility: Visibility.PUBLIC,
      authorId: admin.id,
    },
    {
      title: "Tutorial Merakit Busa Hati",
      slug: "tutorial-merakit-busa-hati",
      type: ContentType.BLOG,
      thumbnail: "/uploads/dummy5_headpiece.jpg",
      content: "# Proses Karya Busa Hati\\n\\nUntuk para kawan di Kriya, membuat mahkota raksasa seperti pada foto karnaval tersebut sangat menantang tapi murah meriah. Kalian hanya butuh lem kuning, *cutter* memanjang, dan cat semprot.\\n\\nJangan lupa perhatikan lekukan kepala.",
      artistName: "Layla Nuraini",
      year: 2024,
      visibility: Visibility.MEMBER_ONLY,
      authorId: admin.id,
    }
  ];

  for (const post of posts) {
    await prisma.post.create({ data: post });
  }

  console.log("✅ Posts (Karya) created");

  // ─── ACHIEVEMENTS ───────────────────────────────────────────────────
  const achievements = [
    {
      title: "Juara 1 — Kompetisi Kriya Nasional 2024",
      description: "Meraih juara pertama dalam Kompetisi Kriya Nasional yang diselenggarakan oleh Kementerian Pendidikan dan Kebudayaan. Karya 'Tenun Tak Bertepi' berhasil menyisihkan 200+ peserta dari seluruh Indonesia.",
      year: 2024,
      category: "Kompetisi",
      imageUrl: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=800",
    },
    {
      title: "Pameran — Jakarta Design Week 2024",
      description: "Terpilih sebagai salah satu dari 10 komunitas mahasiswa untuk berpartisipasi dalam Jakarta Design Week 2024. Menampilkan 15 karya terpilih dari mahasiswa Kriya ITB.",
      year: 2024,
      category: "Pameran",
      imageUrl: "https://images.unsplash.com/photo-1518998053901-5348d3961a04?w=800",
    },
    {
      title: "Grant — Beasiswa Kreatif Tanoto Foundation",
      description: "3 mahasiswa Kriya ITB berhasil mendapatkan beasiswa penelitian dari Tanoto Foundation untuk mengeksplorasi material lokal Indonesia dalam karya kriya kontemporer.",
      year: 2024,
      category: "Beasiswa",
      imageUrl: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?w=800",
    },
    {
      title: "Kolaborasi — Batik Keris x Kriya ITB",
      description: "Kolaborasi eksklusif dengan Batik Keris untuk mengembangkan koleksi batik kontemporer yang terinspirasi dari riset mahasiswa Kriya ITB tentang motif daerah.",
      year: 2023,
      category: "Kolaborasi",
      imageUrl: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=800",
    },
    {
      title: "Publikasi — Majalah Craft & Design Asia",
      description: "Karya mahasiswa Kriya ITB diliput dalam edisi khusus majalah Craft & Design Asia sebagai representasi generasi baru pengrajin Indonesia.",
      year: 2023,
      category: "Publikasi",
      imageUrl: "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800",
    },
  ];

  for (const achievement of achievements) {
    await prisma.achievement.create({ data: achievement });
  }

  console.log("✅ Achievements created");

  // ─── PRODUCTS ───────────────────────────────────────────────────────
  const products = [
    {
      name: "Tas Tenun Dayak",
      description: "Tas tangan handmade dengan motif tenun Dayak. Dibuat dari benang sutra alam dengan pewarna alami. Setiap tas adalah satu-satunya.",
      price: 850000,
      imageUrl: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600",
      shopeeUrl: "https://shopee.co.id",
      labels: ["Handmade", "Limited"],
    },
    {
      name: "Tote Bag Batik Kontemporer",
      description: "Tote bag kanvas dengan motif batik hasil kolaborasi mahasiswa Kriya ITB. Design eksklusif, tersedia dalam 3 motif berbeda.",
      price: 250000,
      imageUrl: "https://images.unsplash.com/photo-1594938298603-c8148c4b984f?w=600",
      shopeeUrl: "https://shopee.co.id",
      labels: ["Handmade"],
    },
    {
      name: "Gelang Tembaga — Seri Flora",
      description: "Gelang tembaga handcrafted dengan teknik repousse. Terinspirasi dari flora Jawa Barat. Tersedia dalam ukuran S, M, L.",
      price: 350000,
      imageUrl: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600",
      shopeeUrl: "https://shopee.co.id",
      labels: ["Handmade", "Limited"],
    },
    {
      name: "Wadah Keramik Mini Set",
      description: "Set 3 wadah keramik dengan tekstur tanah alam. Cocok sebagai organizer meja atau dekorasi rumah. Food-safe glazing.",
      price: 480000,
      imageUrl: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=600",
      shopeeUrl: "https://shopee.co.id",
      labels: ["Handmade"],
    },
    {
      name: "Poster Art Print — Kriya Series",
      description: "Art print A3 dengan motif karya pilihan mahasiswa Kriya ITB. Dicetak di kertas archival 250gsm. Tersedia dalam 5 desain.",
      price: 150000,
      imageUrl: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600",
      shopeeUrl: "https://shopee.co.id",
      labels: ["Limited"],
    },
    {
      name: "Lilin Aroma Beeswax",
      description: "Lilin lebah handmade dengan campuran minyak esensial bunga-bunga lokal Indonesia. Setiap lilin didesain dengan ukiran motif batik.",
      price: 200000,
      imageUrl: "https://images.unsplash.com/photo-1602874801007-bd458bb1b8b5?w=600",
      shopeeUrl: "https://shopee.co.id",
      labels: ["Handmade"],
    },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log("✅ Products created");

  // ─── EXCLUSIVE POSTS ────────────────────────────────────────────────
  await prisma.exclusivePost.createMany({
    data: [
      {
        title: "Tutorial: Teknik Shibori Tingkat Lanjut",
        content: "Panduan lengkap teknik shibori yang hanya tersedia untuk member komunitas...",
        imageUrl: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=800",
        authorId: admin.id,
      },
      {
        title: "Akses Rekaman Workshop — Natural Dyeing 2024",
        content: "Rekaman lengkap workshop pewarnaan alam selama 3 hari...",
        imageUrl: "https://images.unsplash.com/photo-1562157873-818bc0726f68?w=800",
        authorId: admin.id,
      },
      {
        title: "Template Brief: Proposal Pameran",
        content: "Template resmi untuk pengajuan proposal pameran komunitas...",
        imageUrl: "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=800",
        authorId: admin.id,
      },
    ],
  });

  console.log("✅ Exclusive posts created");
  console.log("\n🎉 Seeding selesai! Database siap digunakan.");
  console.log("\n📧 Login credentials:");
  console.log("   Admin  → admin@terikatkriya.id / admin123");
  console.log("   Member → bumi@terikatkriya.id / member123");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
