import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await getServerSession(authOptions);
  if ((session?.user as any)?.role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, canUpload: true, createdAt: true },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(users);
}

export async function PATCH(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if ((session?.user as any)?.role !== "ADMIN") return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
  const { id, role, canUpload } = await req.json();
  
  const updateData: any = {};
  if (role !== undefined) updateData.role = role;
  if (canUpload !== undefined) updateData.canUpload = canUpload;
  
  const user = await prisma.user.update({ where: { id }, data: updateData });
  return NextResponse.json({ id: user.id, role: user.role, canUpload: user.canUpload });
}
