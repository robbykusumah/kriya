"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ImageUploader } from "@/components/ImageUploader";

interface Post {
  id: string; title: string; slug: string; type: string;
  thumbnail: string | null; visibility: string; category: string | null;
  artistName: string | null; year: number | null; createdAt: string;
}

const EMPTY_FORM = {
  title: "", slug: "", type: "PHOTO", thumbnail: "",
  imageUrl: "", videoUrl: "", caption: "", category: "",
  description: "", artistName: "", year: new Date().getFullYear(),
  media: "", visibility: "PUBLIC", content: "",
};

export default function AdminKaryaPage() {
  const [posts, setPosts]       = useState<Post[]>([]);
  const [loading, setLoading]   = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]         = useState({ ...EMPTY_FORM });
  const [editId, setEditId]     = useState<string | null>(null);
  const [saving, setSaving]     = useState(false);
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | null }>({ message: "", type: null });

  function showToast(message: string, type: "success" | "error") {
    setToast({ message, type });
    setTimeout(() => setToast({ message: "", type: null }), 3500);
  }
  const [uploading, setUploading] = useState<string | null>(null);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>, fieldName: string) {
    if (!e.target.files?.[0]) return;
    setUploading(fieldName);
    const formData = new FormData();
    formData.append("file", e.target.files[0]);
    
    const res = await fetch("/api/upload", { method: "POST", body: formData });
    setUploading(null);
    if (res.ok) {
      const data = await res.json();
      setForm(f => ({ ...f, [fieldName]: data.url }));
    } else {
      showToast("Gagal mengunggah file lokal", "error");
    }
  }

  function formatEmbedUrl(url: string) {
    if (!url) return url;
    if (url.includes("drive.google.com")) return url.replace(/\/view.*$/, "/preview");
    if (url.includes("youtube.com/watch?v=")) return url.replace("watch?v=", "embed/");
    if (url.includes("youtu.be/")) return url.replace("youtu.be/", "youtube.com/embed/");
    return url;
  }
  const load = () => {
    setLoading(true);
    fetch("/api/karya")
      .then((r) => r.json())
      .then((d) => { setPosts(d); setLoading(false); });
  };
  useEffect(load, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function autoSlug(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const method = editId ? "PUT" : "POST";
    const url    = editId ? `/api/karya/${editId}` : "/api/karya";
    const payload = {
      title: form.title,
      slug: form.slug,
      type: form.type,
      thumbnail: form.thumbnail || null,
      imageUrl: form.imageUrl || null,
      videoUrl: formatEmbedUrl(form.videoUrl) || null,
      caption: form.caption || null,
      category: form.category || null,
      description: (form.type === "BLOG" ? form.content : form.description) || null,
      artistName: form.artistName || null,
      year: Number(form.year),
      media: form.media || null,
      visibility: form.visibility,
    };
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    setSaving(false);
    if (res.ok) {
      const successMsg = editId ? "Berhasil diupdate!" : "Berhasil dibuat!";
      showToast(`Karya ${successMsg}`, "success");
      setShowForm(false); setEditId(null); setForm({ ...EMPTY_FORM }); load();
    } else {
      showToast("Gagal menyimpan karya. Pastikan form sudah terisi dengan benar.", "error");
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus karya ini?")) return;
    const res = await fetch(`/api/karya/${id}`, { method: "DELETE" });
    if (res.ok) {
      showToast("Karya berhasil dihapus!", "success");
      load();
    } else {
      showToast("Gagal menghapus karya.", "error");
    }
  }

  function handleEdit(p: any) {
    setForm({ ...EMPTY_FORM, ...p, year: p.year || new Date().getFullYear() });
    setEditId(p.id); setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem" }}>
        <div>
          <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "6px" }}>Admin</div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>Manajemen Karya</h1>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ ...EMPTY_FORM }); }}>
          {showForm ? "Batal" : "+ Upload Karya"}
        </button>
      </div>



      {/* Form */}
      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: "var(--black-soft)", border: "1px solid #222", padding: "2rem", borderRadius: "2px", marginBottom: "2rem" }}>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "1.5rem" }}>
            {editId ? "Edit Karya" : "Upload Karya Baru"}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
            {[
              { name: "title", label: "Judul *", type: "text", required: true, onBlur: (e: any) => !editId && setForm(f => ({ ...f, slug: autoSlug(e.target.value) })) },
              { name: "slug", label: "Slug *", type: "text", required: true },
              { name: "artistName", label: "Nama Seniman", type: "text" },
              { name: "year", label: "Tahun", type: "number" },
              { name: "category", label: "Kategori", type: "text" },
              { name: "media", label: "Media / Bahan", type: "text" },
            ].map((f: any) => (
              <div key={f.name}>
                <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>{f.label}</label>
                <input name={f.name} type={f.type} className="input-field" value={form[f.name as keyof typeof form]} onChange={handleChange} onBlur={f.onBlur} required={f.required} />
              </div>
            ))}

            {/* Media Uploads using new ImageUploader */}
            <div style={{ gridColumn: "1/-1", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <ImageUploader value={form.thumbnail} onChange={(u) => setForm(f => ({...f, thumbnail: u}))} label="Thumbnail (Link / Upload Cover)" />
              <ImageUploader value={form.imageUrl} onChange={(u) => setForm(f => ({...f, imageUrl: u}))} label="Gambar Utama (Link / Upload)" />
              <div style={{ gridColumn: "1/-1" }}>
                <ImageUploader value={form.videoUrl} onChange={(u) => setForm(f => ({...f, videoUrl: u}))} label="Video (Link YouTube/GDrive / Upload MP4)" accept="video/*" />
              </div>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Tipe *</label>
              <select name="type" className="input-field" value={form.type} onChange={handleChange}>
                {["PHOTO", "VIDEO", "BLOG"].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Visibilitas</label>
              <select name="visibility" className="input-field" value={form.visibility} onChange={handleChange}>
                <option value="PUBLIC">Public</option>
                <option value="MEMBER_ONLY">Member Only</option>
              </select>
            </div>
          </div>
          <div style={{ marginTop: "1rem" }}>
            <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Caption / Deskripsi Singkat</label>
            <textarea name="caption" className="input-field" rows={2} value={form.caption} onChange={handleChange} style={{ resize: "vertical" }} />
          </div>
          <div style={{ marginTop: "1rem" }}>
            <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Deskripsi / Konten Blog</label>
            <textarea name={form.type === "BLOG" ? "content" : "description"} className="input-field" rows={6} value={form.type === "BLOG" ? form.content : form.description} onChange={handleChange} style={{ resize: "vertical", fontFamily: "monospace", fontSize: "13px" }} placeholder={form.type === "BLOG" ? "Tulis konten blog di sini..." : "Artist statement"} />
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Menyimpan..." : (editId ? "Update" : "Simpan")}</button>
            <button type="button" className="btn btn-ghost" onClick={() => { setShowForm(false); setEditId(null); setForm({ ...EMPTY_FORM }); }}>Batal</button>
          </div>
        </form>
      )}

      {/* Table */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--gray)" }}>Memuat...</div>
      ) : (
        <div style={{ background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px", overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #222" }}>
                {["Karya", "Tipe", "Visibilitas", "Tahun", "Aksi"].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} style={{ borderBottom: "1px solid #1e1e1e", transition: "background 0.2s" }} className="table-row">
                  <td style={{ padding: "12px 16px", display: "flex", alignItems: "center", gap: "12px" }}>
                    {p.thumbnail && (
                      <div style={{ width: "40px", height: "40px", borderRadius: "2px", overflow: "hidden", position: "relative", flexShrink: 0 }}>
                        {p.thumbnail.toLowerCase().endsWith(".mp4") ? (
                          <video src={p.thumbnail} autoPlay loop muted playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
                        ) : (
                          <Image src={p.thumbnail} alt="" fill style={{ objectFit: "cover" }} />
                        )}
                      </div>
                    )}
                    <div>
                      <div style={{ fontSize: "13px", color: "var(--offwhite)" }}>{p.title}</div>
                      {p.artistName && <div style={{ fontSize: "11px", color: "var(--gray)" }}>{p.artistName}</div>}
                    </div>
                  </td>
                  <td style={{ padding: "12px 16px" }}><span className="badge badge-maroon" style={{ fontSize: "9px" }}>{p.type}</span></td>
                  <td style={{ padding: "12px 16px" }}><span className={`badge ${p.visibility === "PUBLIC" ? "badge-olive" : "badge-offwhite"}`} style={{ fontSize: "9px" }}>{p.visibility}</span></td>
                  <td style={{ padding: "12px 16px", fontSize: "12px", color: "var(--gray)" }}>{p.year || "-"}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <button onClick={() => handleEdit(p)} className="btn btn-outline" style={{ padding: "4px 12px", fontSize: "11px" }}>Edit</button>
                      <button onClick={() => handleDelete(p.id)} style={{ padding: "4px 12px", fontSize: "11px", background: "none", border: "1px solid #333", color: "var(--gray)", cursor: "pointer", borderRadius: "2px", transition: "all 0.2s" }}>Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {posts.length === 0 && <div style={{ padding: "3rem", textAlign: "center", color: "var(--gray)" }}>Belum ada karya</div>}
        </div>
      )}
      {/* Toast Notification */}
      {toast.type && (
        <div style={{
          position: "fixed", bottom: "2rem", left: "2rem", zIndex: 9999,
          background: toast.type === "success" ? "var(--olive)" : "var(--maroon)",
          color: "var(--offwhite)", padding: "1rem 1.5rem", borderRadius: "4px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.5)", fontFamily: "var(--font-sans)",
          fontSize: "13px", display: "flex", alignItems: "center", gap: "12px",
          animation: "fadeInUp 0.3s ease-out"
        }}>
          <span style={{ fontSize: "16px" }}>{toast.type === "success" ? "✅" : "⚠️"}</span>
          <span>{toast.message}</span>
        </div>
      )}
      <style>{`.table-row:hover { background: rgba(255,255,255,0.02); }`}</style>
    </div>
  );
}
