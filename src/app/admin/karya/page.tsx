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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { name: "title", label: "Judul *", type: "text", required: true, onBlur: (e: any) => !editId && setForm(f => ({ ...f, slug: autoSlug(e.target.value) })) },
              { name: "slug", label: "Slug *", type: "text", required: true },
              { name: "artistName", label: "Nama Seniman", type: "text" },
              { name: "year", label: "Tahun", type: "number" },
              { name: "category", label: "Kategori", type: "text" },
              { name: "media", label: "Media / Bahan", type: "text" },
            ].map((f: any) => (
              <div key={f.name} className="flex flex-col">
                <label className="text-[10px] tracking-widest uppercase text-gray-500 font-semibold mb-2">{f.label}</label>
                <input name={f.name} type={f.type} className="w-full text-sm font-sans p-3 bg-white border border-[#EAEAEA] text-gray-900 focus:outline-none focus:border-[#7B8C73] focus:ring-1 focus:ring-[#7B8C73] rounded transition-colors" value={form[f.name as keyof typeof form]} onChange={handleChange} onBlur={f.onBlur} required={f.required} />
              </div>
            ))}

            {/* Media Uploads using new ImageUploader */}
            <div className="col-span-1 md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <ImageUploader value={form.thumbnail} onChange={(u) => setForm(f => ({...f, thumbnail: u}))} label="Thumbnail (Link / Upload Cover)" />
              <ImageUploader value={form.imageUrl} onChange={(u) => setForm(f => ({...f, imageUrl: u}))} label="Gambar Utama (Link / Upload)" />
              <div className="col-span-1 md:col-span-2">
                <ImageUploader value={form.videoUrl} onChange={(u) => setForm(f => ({...f, videoUrl: u}))} label="Video (Link YouTube/GDrive / Upload MP4)" accept="video/*" />
              </div>
            </div>

            <div className="flex flex-col">
              <label className="text-[10px] tracking-widest uppercase text-gray-500 font-semibold mb-2">Tipe *</label>
              <select name="type" className="w-full text-sm font-sans p-3 bg-white border border-[#EAEAEA] text-gray-900 focus:outline-none focus:border-[#7B8C73] focus:ring-1 focus:ring-[#7B8C73] rounded transition-colors" value={form.type} onChange={handleChange}>
                {["PHOTO", "VIDEO", "BLOG"].map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="flex flex-col">
              <label className="text-[10px] tracking-widest uppercase text-gray-500 font-semibold mb-2">Visibilitas</label>
              <select name="visibility" className="w-full text-sm font-sans p-3 bg-white border border-[#EAEAEA] text-gray-900 focus:outline-none focus:border-[#7B8C73] focus:ring-1 focus:ring-[#7B8C73] rounded transition-colors" value={form.visibility} onChange={handleChange}>
                <option value="PUBLIC">Public</option>
                <option value="MEMBER_ONLY">Member Only</option>
              </select>
            </div>
          </div>
          <div className="mt-6">
            <label className="text-[10px] tracking-widest uppercase text-gray-500 font-semibold mb-2">Caption / Deskripsi Singkat</label>
            <textarea name="caption" className="w-full text-sm font-sans p-3 bg-white border border-[#EAEAEA] text-gray-900 focus:outline-none focus:border-[#7B8C73] focus:ring-1 focus:ring-[#7B8C73] rounded transition-colors" rows={2} value={form.caption} onChange={handleChange} style={{ resize: "vertical" }} />
          </div>
          <div className="mt-6">
            <label className="text-[10px] tracking-widest uppercase text-gray-500 font-semibold mb-2">Deskripsi / Konten Blog</label>
            <textarea name={form.type === "BLOG" ? "content" : "description"} className="w-full text-sm font-sans p-3 bg-white border border-[#EAEAEA] text-gray-900 focus:outline-none focus:border-[#7B8C73] focus:ring-1 focus:ring-[#7B8C73] rounded transition-colors font-mono" rows={6} value={form.type === "BLOG" ? form.content : form.description} onChange={handleChange} style={{ resize: "vertical" }} placeholder={form.type === "BLOG" ? "Tulis konten blog di sini..." : "Artist statement"} />
          </div>
          <div className="flex flex-col md:flex-row gap-4 mt-8 pt-6 border-t border-[#EAEAEA]">
            <button type="submit" className="md:flex-1 px-6 py-3 bg-gray-900 text-white font-sans text-xs uppercase tracking-widest font-semibold rounded hover:bg-[#BC5E48] transition-colors" disabled={saving}>{saving ? "Menyimpan..." : (editId ? "Update Karya" : "Simpan Karya")}</button>
            <button type="button" className="px-6 py-3 bg-white border border-[#EAEAEA] text-gray-900 font-sans text-xs uppercase tracking-widest font-semibold rounded hover:border-[#BC5E48] transition-colors" onClick={() => { setShowForm(false); setEditId(null); setForm({ ...EMPTY_FORM }); }}>Batal</button>
          </div>
        </form>
      )}

      {/* Table */}
      {loading ? (
        <div className="text-center p-12 text-gray-500 font-sans text-sm">Memuat data karya...</div>
      ) : (
        <div className="bg-white border border-[#EAEAEA] rounded shadow-sm overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse">
            <thead>
              <tr className="border-b border-[#EAEAEA] bg-gray-50">
                {["Karya", "Tipe", "Visibilitas", "Tahun", "Aksi"].map((h) => (
                  <th key={h} className="py-4 px-6 text-left text-[10px] uppercase tracking-widest text-gray-500 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => (
                <tr key={p.id} className="border-b border-[#EAEAEA] last:border-0 hover:bg-gray-50 transition-colors">
                  <td className="py-4 px-6 flex items-center gap-4">
                    {p.thumbnail && (
                      <div className="w-12 h-12 rounded bg-gray-100 overflow-hidden relative shrink-0 border border-[#EAEAEA]">
                        {p.thumbnail.toLowerCase().endsWith(".mp4") ? (
                          <video src={p.thumbnail} autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover" />
                        ) : (
                          <Image src={p.thumbnail} alt="" fill className="object-cover" />
                        )}
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-medium text-gray-900 mb-1">{p.title}</div>
                      {p.artistName && <div className="text-xs text-gray-500">{p.artistName}</div>}
                    </div>
                  </td>
                  <td className="py-4 px-6">
                    <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-[10px] uppercase tracking-widest font-semibold inline-block">{p.type}</span>
                  </td>
                  <td className="py-4 px-6">
                    <span className={`px-2 py-1 rounded text-[10px] uppercase tracking-widest font-semibold inline-block ${p.visibility === "PUBLIC" ? "bg-[#7B8C73]/10 text-[#7B8C73]" : "bg-[#BC5E48]/10 text-[#BC5E48]"}`}>
                      {p.visibility}
                    </span>
                  </td>
                  <td className="py-4 px-6 text-xs text-gray-500">{p.year || "-"}</td>
                  <td className="py-4 px-6">
                    <div className="flex gap-2">
                      <button onClick={() => handleEdit(p)} className="px-3 py-1.5 border border-[#EAEAEA] bg-white text-gray-900 hover:border-[#7B8C73] rounded text-[10px] uppercase tracking-widest font-semibold transition-colors">Edit</button>
                      <button onClick={() => handleDelete(p.id)} className="px-3 py-1.5 border border-[#EAEAEA] bg-white text-[#BC5E48] hover:border-[#BC5E48] hover:bg-[#BC5E48]/5 rounded text-[10px] uppercase tracking-widest font-semibold transition-colors">Hapus</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {posts.length === 0 && <div className="p-12 text-center text-gray-500 text-sm font-sans">Belum ada karya.</div>}
        </div>
      )}

      {/* Toast Notification */}
      {toast.type && (
        <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 z-50 px-6 py-4 rounded shadow-lg flex items-center gap-3 transition-all duration-300 transform border ${
          toast.type === "success" ? "bg-[#7B8C73] border-[#7B8C73] text-white" : "bg-[#BC5E48] border-[#BC5E48] text-white"
        }`}>
          <span className="text-lg">{toast.type === "success" ? "✓" : "⚠"}</span>
          <span className="font-sans text-sm">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
