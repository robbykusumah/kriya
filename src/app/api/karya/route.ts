import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const session = await getServerSession(authOptions);
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type");
  const visibility = searchParams.get("visibility");

  const isAdmin  = (session?.user as any)?.role === "ADMIN";
  const isMember = !!session?.user;

  const where: any = {};
  if (type) where.type = type.toUpperCase();
  if (!isAdmin) {
    where.visibility = isMember ? { in: ["PUBLIC", "MEMBER_ONLY"] } : "PUBLIC";
  }
  if (visibility) where.visibility = visibility;

  const posts = await prisma.post.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: { author: { select: { name: true, avatarUrl: true } } },
  });

  return NextResponse.json(posts);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userRole  = (session.user as any)?.role;
  const userId    = (session.user as any)?.id;

  // Check canUpload from DB for non-admin
  if (userRole !== "ADMIN") {
    const dbUser = await prisma.user.findUnique({ where: { id: userId } });
    if (!(dbUser as any)?.canUpload) {
      return NextResponse.json({ error: "Anda tidak memiliki izin upload karya" }, { status: 403 });
    }
  }

  try {
    const data = await req.json();
    const post = await prisma.post.create({
      data: { ...data, authorId: userId },
    });
    return NextResponse.json(post, { status: 201 });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
