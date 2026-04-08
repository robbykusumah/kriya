"use client";

import { useState } from "react";
import Image from "next/image";

export function ProfileEditor({ initialUser }: { initialUser: any }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: initialUser.name || "",
    avatarUrl: initialUser.avatarUrl || initialUser.image || "",
    angkatan: initialUser.angkatan || "",
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    if (!e.target.files?.[0]) return;
    setUploading(true);
    const formData = new FormData();
    formData.append("file", e.target.files[0]);

    const res = await fetch("/api/upload", { method: "POST", body: formData });
    setUploading(false);
    if (res.ok) {
      const data = await res.json();
      setForm(f => ({ ...f, avatarUrl: data.url }));
    } else {
      alert("Gagal mengunggah foto profil");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const res = await fetch("/api/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setSaving(false);
    if (res.ok) {
      alert("✅ Profil berhasil diperbarui!");
      setShowForm(false);
      window.location.reload(); // Refresh to update the parent server component
    } else {
      alert("❌ Gagal memperbarui profil.");
    }
  }

  if (!showForm) {
    return (
      <button onClick={() => setShowForm(true)} className="btn btn-outline" style={{ display: "inline-flex", marginTop: "1rem" }}>
        Edit Profil
      </button>
    );
  }

  return (
    <div style={{ background: "var(--black)", border: "2px solid var(--black-muted)", padding: "2rem", borderRadius: "4px", marginTop: "1.5rem" }}>
      <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", marginBottom: "1.5rem", color: "var(--offwhite)" }}>Edit Profil</h3>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "1.2rem", maxWidth: "400px" }}>
        
        <div>
          <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Foto Profil / Avatar</label>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            {form.avatarUrl && (
               <div style={{ width: "48px", height: "48px", borderRadius: "50%", overflow: "hidden", position: "relative", border: "2px solid var(--magenta)" }}>
                 <Image src={form.avatarUrl} alt="Avatar" fill style={{ objectFit: "cover" }} />
               </div>
            )}
            <label style={{ fontSize: "11px", color: "var(--magenta)", cursor: "pointer", border: "1px solid #333", padding: "6px 12px", borderRadius: "2px" }}>
              {uploading ? "Mengunggah..." : "Upload Foto Baru"}
              <input type="file" style={{ display: "none" }} onChange={handleUpload} accept="image/*" />
            </label>
          </div>
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Nama Lengkap *</label>
          <input required type="text" className="input-field" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Tahun Angkatan</label>
          <input type="number" className="input-field" placeholder="Contoh: 2023" value={form.angkatan} onChange={e => setForm({ ...form, angkatan: e.target.value })} />
        </div>

        <div style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}>
          <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Menyimpan..." : "Simpan Profil"}</button>
          <button type="button" className="btn btn-ghost" onClick={() => setShowForm(false)}>Batal</button>
        </div>
      </form>
    </div>
  );
}
