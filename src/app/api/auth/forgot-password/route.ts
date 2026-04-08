import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Return success even if user not found to prevent email scanning.
      return NextResponse.json({ success: true, message: "Jika email terdaftar, link reset telah dikirim." });
    }

    const token = crypto.randomBytes(32).toString("hex");
    const expires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutes
    
    await prisma.passwordResetToken.create({
      data: { email, token, expires },
    });

    const resetLink = `${process.env.NEXTAUTH_URL || "http://localhost:3000"}/reset-password?token=${token}`;
    
    // TODO: Connect to Nodemailer / Resend here when deployed.
    console.log("------------------------------------------------------------------");
    console.log(`[SIMULASI EMAIL] PENGIRIMAN LINK RESET PASSWORD UNTUK: ${email}`);
    console.log(`Klik link berikut untuk mereset: ${resetLink}`);
    console.log("------------------------------------------------------------------");

    return NextResponse.json({ success: true, message: "Link reset password telah dikirim ke email Anda. (Cek Terminal Server untuk Testing)" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
