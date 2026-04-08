"use client";

import { useState, useEffect } from "react";
import { ImageUploader } from "@/components/ImageUploader";

interface Achievement {
  id: string; title: string; description: string | null;
  year: number; category: string | null; imageUrl: string | null;
}

const EMPTY = { title: "", description: "", year: new Date().getFullYear(), category: "", imageUrl: "" };

export default function AdminPrestasiPage() {
  const [items, setItems] = useState<Achievement[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ ...EMPTY });
  const [editId, setEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const load = () => fetch("/api/prestasi").then((r) => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    const method = editId ? "PUT" : "POST";
    const url    = editId ? `/api/prestasi/${editId}` : "/api/prestasi";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, year: Number(form.year) }) });
    setSaving(false);
    if (res.ok) {
      setMessage(editId ? "Prestasi diupdate!" : "Prestasi ditambahkan!");
      setShowForm(false); setEditId(null); setForm({ ...EMPTY }); load();
      setTimeout(() => setMessage(""), 3000);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus prestasi ini?")) return;
    await fetch(`/api/prestasi/${id}`, { method: "DELETE" });
    load();
  }

  const categories = ["Kompetisi", "Pameran", "Beasiswa", "Kolaborasi", "Publikasi", "Lainnya"];

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem" }}>
        <div>
          <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "6px" }}>Admin</div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>Manajemen Prestasi</h1>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ ...EMPTY }); }}>
          {showForm ? "Batal" : "+ Tambah Prestasi"}
        </button>
      </div>

      {message && <div style={{ background: "rgba(90,92,58,0.2)", border: "1px solid var(--olive-light)", padding: "12px 16px", borderRadius: "2px", marginBottom: "1.5rem", fontSize: "13px", color: "var(--olive-light)" }}>{message}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: "var(--black-soft)", border: "1px solid #222", padding: "2rem", borderRadius: "2px", marginBottom: "2rem" }}>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "1.5rem" }}>{editId ? "Edit Prestasi" : "Tambah Prestasi"}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            <div>
              <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Judul *</label>
              <input name="title" type="text" className="input-field" value={form.title} onChange={handleChange} required />
            </div>
            <div>
              <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Tahun *</label>
              <input name="year" type="number" className="input-field" value={form.year} onChange={handleChange} required />
            </div>
          </div>
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Kategori</label>
            <select name="category" className="input-field" value={form.category} onChange={handleChange}>
              <option value="">Pilih kategori</option>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          {/* Foto / Dokumentasi dengan Upload Lokal */}
          <ImageUploader
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
            label="Foto / Dokumentasi"
            hint="Opsional — foto sertifikat, dokumentasi acara, dll."
          />
          <div>
            <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Deskripsi</label>
            <textarea name="description" className="input-field" rows={4} value={form.description} onChange={handleChange} style={{ resize: "vertical" }} />
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Menyimpan..." : (editId ? "Update" : "Simpan")}</button>
            <button type="button" className="btn btn-ghost" onClick={() => { setShowForm(false); setEditId(null); setForm({ ...EMPTY }); }}>Batal</button>
          </div>
        </form>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "1rem" }}>
        {items.map((item) => (
          <div key={item.id} style={{ background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px", padding: "1.5rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.8rem" }}>
              <div>
                <span className="badge badge-maroon" style={{ fontSize: "9px" }}>{item.category || "Prestasi"}</span>
                <span style={{ marginLeft: "8px", fontSize: "11px", color: "var(--gray)" }}>{item.year}</span>
              </div>
              <div style={{ display: "flex", gap: "6px" }}>
                <button onClick={() => { setForm({ title: item.title, description: item.description || "", year: item.year, category: item.category || "", imageUrl: item.imageUrl || "" }); setEditId(item.id); setShowForm(true); }} style={{ fontSize: "11px", background: "none", border: "1px solid #333", color: "var(--gray-light)", cursor: "pointer", padding: "3px 10px", borderRadius: "2px" }}>Edit</button>
                <button onClick={() => handleDelete(item.id)} style={{ fontSize: "11px", background: "none", border: "1px solid #333", color: "var(--gray)", cursor: "pointer", padding: "3px 10px", borderRadius: "2px" }}>×</button>
              </div>
            </div>
            <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", lineHeight: 1.4, marginBottom: "0.6rem" }}>{item.title}</h3>
            {item.description && <p style={{ fontSize: "12px", color: "var(--gray-light)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{item.description}</p>}
          </div>
        ))}
        {items.length === 0 && <div style={{ padding: "3rem", textAlign: "center", color: "var(--gray)", gridColumn: "1/-1" }}>Belum ada prestasi</div>}
      </div>
    </div>
  );
}
