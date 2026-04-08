"use client";

import { useState, useEffect } from "react";

interface User {
  id: string; name: string; email: string; role: string; canUpload: boolean; createdAt: string;
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const load = () => {
    setLoading(true);
    fetch("/api/users").then(r => r.json()).then(d => { setUsers(d); setLoading(false); });
  };
  useEffect(load, []);

  async function toggleRole(id: string, currentRole: string) {
    const newRole = currentRole === "ADMIN" ? "MEMBER" : "ADMIN";
    if (!confirm(`Ubah role user ini menjadi ${newRole}?`)) return;
    setUpdating(id + "role");
    const res = await fetch("/api/users", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, role: newRole }) });
    setUpdating(null);
    if (res.ok) {
      setMessage("Role berhasil diubah!");
      load();
      setTimeout(() => setMessage(""), 3000);
    }
  }

  async function toggleUpload(id: string, currentUpload: boolean) {
    const newUpload = !currentUpload;
    setUpdating(id + "upload");
    const res = await fetch("/api/users", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, canUpload: newUpload }) });
    setUpdating(null);
    if (res.ok) {
      setMessage(`Akses upload karya ${newUpload ? 'diaktifkan' : 'dicabut'}!`);
      load();
      setTimeout(() => setMessage(""), 3000);
    }
  }

  const adminCount  = users.filter(u => u.role === "ADMIN").length;
  const memberCount = users.filter(u => u.role === "MEMBER").length;

  return (
    <div>
      <div style={{ marginBottom: "2rem" }}>
        <div style={{ fontSize: "10px", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--maroon)", marginBottom: "6px" }}>Admin</div>
        <h1 style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>Manajemen Users</h1>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1rem", marginBottom: "2rem" }}>
        {[
          { label: "Total Users", value: users.length },
          { label: "Admin",       value: adminCount },
          { label: "Member",      value: memberCount },
        ].map(s => (
          <div key={s.label} style={{ background: "var(--black-soft)", border: "1px solid #222", padding: "1.2rem", borderRadius: "2px" }}>
            <div style={{ fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", marginBottom: "6px" }}>{s.label}</div>
            <div style={{ fontFamily: "var(--font-serif)", fontSize: "2rem" }}>{s.value}</div>
          </div>
        ))}
      </div>

      {message && <div style={{ background: "rgba(90,92,58,0.2)", border: "1px solid var(--olive-light)", padding: "12px 16px", borderRadius: "2px", marginBottom: "1.5rem", fontSize: "13px", color: "var(--olive-light)" }}>{message}</div>}

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem", color: "var(--gray)" }}>Memuat...</div>
      ) : (
        <div style={{ background: "var(--black-soft)", border: "1px solid #222", borderRadius: "2px", overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid #222" }}>
                {["Nama", "Email", "Role", "Akses Upload", "Bergabung", "Aksi"].map(h => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: "10px", letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gray)", fontWeight: 500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ borderBottom: "1px solid #1e1e1e" }}>
                  <td style={{ padding: "12px 16px", fontSize: "13px", color: "var(--offwhite)" }}>{u.name}</td>
                  <td style={{ padding: "12px 16px", fontSize: "12px", color: "var(--gray-light)" }}>{u.email}</td>
                  <td style={{ padding: "12px 16px" }}>
                    <span className={`badge ${u.role === "ADMIN" ? "badge-maroon" : "badge-offwhite"}`} style={{ fontSize: "9px" }}>{u.role}</span>
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                      <input 
                        type="checkbox" 
                        checked={u.canUpload} 
                        onChange={() => toggleUpload(u.id, u.canUpload)}
                        disabled={updating === u.id + "upload"}
                      />
                      <span style={{ fontSize: "11px", color: u.canUpload ? "var(--green)" : "var(--gray)" }}>
                        {u.canUpload ? "Diizinkan" : "Diblokir"}
                      </span>
                    </label>
                  </td>
                  <td style={{ padding: "12px 16px", fontSize: "11px", color: "var(--gray)" }}>
                    {new Date(u.createdAt).toLocaleDateString("id-ID")}
                  </td>
                  <td style={{ padding: "12px 16px" }}>
                    <button
                      onClick={() => toggleRole(u.id, u.role)}
                      disabled={updating === u.id + "role"}
                      style={{
                        padding: "4px 12px", fontSize: "11px",
                        background: "none", border: "1px solid #333",
                        color: u.role === "ADMIN" ? "var(--maroon)" : "var(--olive-light)",
                        cursor: "pointer", borderRadius: "2px", transition: "all 0.2s",
                      }}
                    >
                      {updating === u.id + "role" ? "..." : u.role === "ADMIN" ? "Jadikan Member" : "Jadikan Admin"}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
