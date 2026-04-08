import { NextRequest, NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import path from "path";

export async function POST(req: NextRequest) {
  try {
    const data = await req.formData();
    const file: File | null = data.get("file") as unknown as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Make filename safe (e.g. "My Video.mp4" -> "16901231_my-video.mp4")
    const safeName = file.name.replace(/[^a-zA-Z0-9.\-_]/g, "").toLowerCase();
    const uniqueName = `${Date.now()}_${safeName}`;
    
    // Save to public/uploads
    const uploadPath = path.join(process.cwd(), "public/uploads", uniqueName);
    
    await writeFile(uploadPath, buffer);
    console.log(`File saved to ${uploadPath}`);

    return NextResponse.json({ url: `/uploads/${uniqueName}` });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload file" }, { status: 500 });
  }
}
