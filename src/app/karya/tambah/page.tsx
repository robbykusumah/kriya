"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { ImageUploader } from "@/components/ImageUploader";

export default function TambahKaryaPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    title: "",
    type: "PHOTO",
    visibility: "PUBLIC",
    artistName: "",
    year: new Date().getFullYear().toString(),
    media: "",
    category: "",
    caption: "",
    description: "",
    imageUrl: "",
    videoUrl: "",
    thumbnail: "",
  });

  if (status === "loading") return null;
  if (!session?.user) {
    router.replace("/login");
    return null;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function slugify(text: string) {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .trim()
      .replace(/\s+/g, "-")
      + "-" + Date.now();
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const payload = {
      ...form,
      slug: slugify(form.title),
      year: form.year ? parseInt(form.year) : null,
    };

    const res = await fetch("/api/karya", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    setLoading(false);
    if (res.ok) {
      setSuccess(true);
      setTimeout(() => router.push("/karya"), 1500);
    } else {
      const data = await res.json();
      setError(data.error || "Gagal menyimpan karya");
    }
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "10px 14px",
    background: "var(--black-soft)",
    border: "1px solid #2a2a2a",
    color: "var(--offwhite)",
    fontFamily: "var(--font-sans)",
    fontSize: "14px",
    outline: "none",
    borderRadius: "2px",
    transition: "border-color 0.2s",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "10px",
    letterSpacing: "0.15em",
    textTransform: "uppercase",
    color: "var(--gray-light)",
    marginBottom: "6px",
  };

  const fieldStyle: React.CSSProperties = { marginBottom: "1.5rem" };

  return (
    <div style={{ paddingTop: "100px", paddingBottom: "6rem", minHeight: "100vh", background: "var(--black)" }}>
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 2rem" }}>

        {/* Header */}
        <div style={{ marginBottom: "2.5rem" }}>
          <Link href="/" style={{ fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gray)", display: "inline-flex", alignItems: "center", gap: "6px", marginBottom: "1.5rem" }}>
            ← Kembali
          </Link>
          <div className="section-label">Upload Karya</div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.1 }}>
            Tambah <em style={{ color: "var(--magenta)" }}>Karya Baru</em>
          </h1>
          <p style={{ marginTop: "0.5rem", fontSize: "13px", color: "var(--gray-light)" }}>
            Isi formulir berikut untuk menambahkan karya ke galeri TERIKAT KRIYA.
          </p>
        </div>

        {success && (
          <div style={{ background: "rgba(30,204,111,0.1)", border: "1px solid var(--green)", color: "var(--green)", padding: "14px 18px", borderRadius: "2px", marginBottom: "1.5rem", fontSize: "14px" }}>
            ✓ Karya berhasil diunggah! Mengalihkan ke halaman karya...
          </div>
        )}

        {error && (
          <div style={{ background: "rgba(255,42,77,0.1)", border: "1px solid var(--magenta)", color: "var(--magenta)", padding: "14px 18px", borderRadius: "2px", marginBottom: "1.5rem", fontSize: "14px" }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ background: "var(--black-soft)", border: "1px solid #1e1e1e", borderRadius: "4px", padding: "2.5rem" }}>

          {/* Judul */}
          <div style={fieldStyle}>
            <label style={labelStyle}>Judul Karya *</label>
            <input name="title" value={form.title} onChange={handleChange} required placeholder="Judul karya Anda" style={inputStyle} />
          </div>

          {/* Tipe & Visibilitas */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
            <div>
              <label style={labelStyle}>Tipe Karya *</label>
              <select name="type" value={form.type} onChange={handleChange} style={inputStyle}>
                <option value="PHOTO">Foto / Gambar</option>
                <option value="VIDEO">Video</option>
                <option value="BLOG">Blog / Tulisan</option>
              </select>
            </div>
            <div>
              <label style={labelStyle}>Visibilitas *</label>
              <select name="visibility" value={form.visibility} onChange={handleChange} style={inputStyle}>
                <option value="PUBLIC">Publik</option>
                <option value="MEMBER_ONLY">Member Only</option>
              </select>
            </div>
          </div>

          {/* Seniman & Tahun */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
            <div>
              <label style={labelStyle}>Nama Seniman / Pembuat</label>
              <input name="artistName" value={form.artistName} onChange={handleChange} placeholder="Nama lengkap" style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Tahun Karya</label>
              <input name="year" type="number" value={form.year} onChange={handleChange} placeholder="2025" style={inputStyle} />
            </div>
          </div>

          {/* Media & Kategori */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.5rem" }}>
            <div>
              <label style={labelStyle}>Media / Material</label>
              <input name="media" value={form.media} onChange={handleChange} placeholder="Cat air, Keramik, Tekstil..." style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Kategori</label>
              <input name="category" value={form.category} onChange={handleChange} placeholder="Ilustrasi, Tenun, Ukir..." style={inputStyle} />
            </div>
          </div>

          {/* Gambar / Thumbnail */}
          <ImageUploader
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
            label="Foto / Thumbnail Karya *"
            accept={form.type === "VIDEO" ? "image/*,video/*" : "image/*"}
            hint="Upload gambar karya, poster, atau thumbnail"
          />

          {/* URL Video (kondisional) */}
          {form.type === "VIDEO" && (
            <ImageUploader
              value={form.videoUrl}
              onChange={(url) => setForm({ ...form, videoUrl: url })}
              label="File Video"
              accept="video/*"
              hint="Upload file video MP4, atau paste URL YouTube/Vimeo"
            />
          )}

          {/* Caption */}
          <div style={fieldStyle}>
            <label style={labelStyle}>Caption / Kutipan</label>
            <input name="caption" value={form.caption} onChange={handleChange} placeholder="Kalimat pendek yang mendeskripsikan karya..." style={inputStyle} />
          </div>

          {/* Deskripsi */}
          <div style={fieldStyle}>
            <label style={labelStyle}>Deskripsi / Artist Statement</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={5}
              placeholder="Ceritakan proses, ide, dan makna di balik karya ini..."
              style={{ ...inputStyle, resize: "vertical" }}
            />
          </div>

          {/* Submit */}
          <div style={{ display: "flex", gap: "1rem" }}>
            <button
              type="submit"
              disabled={loading || success}
              className="btn btn-primary"
              style={{ flex: 1, justifyContent: "center", padding: "13px" }}
            >
              {loading ? "Menyimpan..." : success ? "✓ Tersimpan!" : "Upload Karya"}
            </button>
            <Link href="/" className="btn btn-outline" style={{ padding: "13px 24px" }}>
              Batal
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
}
