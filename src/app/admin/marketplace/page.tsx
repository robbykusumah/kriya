"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ImageUploader } from "@/components/ImageUploader";

interface Product {
  id: string; name: string; description: string | null;
  price: number; imageUrl: string | null; shopeeUrl: string; labels: string[];
}

const EMPTY = { name: "", description: "", price: 0, imageUrl: "", shopeeUrl: "https://shopee.co.id", labels: [] as string[] };
const ALL_LABELS = ["Handmade", "Limited", "New", "Bestseller"];

export default function AdminMarketplacePage() {
  const [items, setItems]   = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm]     = useState({ ...EMPTY, labels: [] as string[] });
  const [editId, setEditId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const load = () => fetch("/api/marketplace").then((r) => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function toggleLabel(label: string) {
    setForm(f => ({
      ...f,
      labels: f.labels.includes(label) ? f.labels.filter(l => l !== label) : [...f.labels, label]
    }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setSaving(true);
    const method = editId ? "PUT" : "POST";
    const url    = editId ? `/api/marketplace/${editId}` : "/api/marketplace";
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...form, price: Number(form.price) }) });
    setSaving(false);
    if (res.ok) {
      setMessage(editId ? "Produk diupdate!" : "Produk ditambahkan!");
      setShowForm(false); setEditId(null); setForm({ ...EMPTY, labels: [] }); load();
      setTimeout(() => setMessage(""), 3000);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Hapus produk ini?")) return;
    await fetch(`/api/marketplace/${id}`, { method: "DELETE" });
    load();
  }

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "2rem" }}>
        <div>
          <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "6px" }}>Admin</div>
          <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>Manajemen Marketplace</h1>
        </div>
        <button className="btn btn-primary" onClick={() => { setShowForm(!showForm); setEditId(null); setForm({ ...EMPTY, labels: [] }); }}>
          {showForm ? "Batal" : "+ Tambah Produk"}
        </button>
      </div>

      {message && <div style={{ background: "rgba(90,92,58,0.2)", border: "1px solid var(--olive-light)", padding: "12px 16px", borderRadius: "2px", marginBottom: "1.5rem", fontSize: "13px", color: "var(--olive-light)" }}>{message}</div>}

      {showForm && (
        <form onSubmit={handleSubmit} style={{ background: "var(--black-soft)", border: "1px solid #222", padding: "2rem", borderRadius: "2px", marginBottom: "2rem" }}>
          <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", marginBottom: "1.5rem" }}>{editId ? "Edit Produk" : "Tambah Produk"}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
            {[
              { name: "name",      label: "Nama Produk *", type: "text",   required: true },
              { name: "price",     label: "Harga (Rp) *",  type: "number", required: true },
              { name: "shopeeUrl", label: "Link Shopee *",  type: "url",   required: true },
            ].map((f) => (
              <div key={f.name}>
                <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>{f.label}</label>
                <input name={f.name} type={f.type} className="input-field" value={(form as any)[f.name]} onChange={handleChange} required={f.required} />
              </div>
            ))}
          </div>

          {/* Foto Produk dengan Upload Lokal */}
          <ImageUploader
            value={form.imageUrl}
            onChange={(url) => setForm({ ...form, imageUrl: url })}
            label="Foto Produk"
            hint="Upload foto produk. Rasio 1:1 direkomendasikan."
          />
          <div style={{ marginBottom: "1rem" }}>
            <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Label</label>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {ALL_LABELS.map((label) => (
                <button key={label} type="button" onClick={() => toggleLabel(label)} style={{
                  padding: "6px 14px", borderRadius: "2px", fontSize: "11px", cursor: "pointer",
                  border: `1px solid ${form.labels.includes(label) ? "var(--maroon)" : "#333"}`,
                  background: form.labels.includes(label) ? "rgba(123,28,28,0.2)" : "transparent",
                  color: form.labels.includes(label) ? "var(--maroon)" : "var(--gray-light)",
                  transition: "all 0.2s",
                }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>Deskripsi</label>
            <textarea name="description" className="input-field" rows={3} value={form.description} onChange={handleChange} style={{ resize: "vertical" }} />
          </div>
          <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
            <button type="submit" className="btn btn-primary" disabled={saving}>{saving ? "Menyimpan..." : (editId ? "Update" : "Simpan")}</button>
            <button type="button" className="btn btn-ghost" onClick={() => { setShowForm(false); setEditId(null); setForm({ ...EMPTY, labels: [] }); }}>Batal</button>
          </div>
        </form>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: "1rem" }}>
        {items.map((p) => (
          <div key={p.id} style={{ background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px", overflow: "hidden" }}>
            {p.imageUrl && (
              <div style={{ position: "relative", paddingBottom: "70%" }}>
                <Image src={p.imageUrl} alt={p.name} fill style={{ objectFit: "cover" }} />
                <div style={{ position: "absolute", top: "8px", left: "8px", display: "flex", gap: "4px" }}>
                  {p.labels.map(l => <span key={l} className="badge badge-maroon" style={{ fontSize: "9px" }}>{l}</span>)}
                </div>
              </div>
            )}
            <div style={{ padding: "1.2rem" }}>
              <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "1rem", marginBottom: "4px" }}>{p.name}</h3>
              <div style={{ fontFamily: "var(--font-sans)", fontSize: "0.95rem", color: "var(--maroon)", marginBottom: "0.8rem" }}>Rp {p.price.toLocaleString("id-ID")}</div>
              <div style={{ display: "flex", gap: "6px" }}>
                <button onClick={() => { setForm({ name: p.name, description: p.description || "", price: p.price, imageUrl: p.imageUrl || "", shopeeUrl: p.shopeeUrl, labels: p.labels }); setEditId(p.id); setShowForm(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                  className="btn btn-outline" style={{ padding: "4px 12px", fontSize: "11px", flex: 1 }}>Edit</button>
                <button onClick={() => handleDelete(p.id)} style={{ padding: "4px 12px", fontSize: "11px", background: "none", border: "1px solid #333", color: "var(--gray)", cursor: "pointer", borderRadius: "2px" }}>Hapus</button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <div style={{ padding: "3rem", textAlign: "center", color: "var(--gray)", gridColumn: "1/-1" }}>Belum ada produk</div>}
      </div>
    </div>
  );
}
