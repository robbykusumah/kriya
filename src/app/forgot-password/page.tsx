"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    const res = await fetch("/api/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Gagal mengirim link reset.");
    } else {
      setMessage(data.message || "Link reset berhasil dikirim!");
    }
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "3rem", background: "var(--black)",
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Link href="/" style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", color: "var(--offwhite)" }}>
            TERIKAT <span style={{ color: "var(--magenta)" }}>KRIYA</span> ITB
          </Link>
          <div style={{ marginTop: "0.5rem", fontFamily: "var(--font-sans)", fontSize: "1.1rem", color: "var(--yellow)", textShadow: "2px 2px 0px var(--magenta)" }}>
            Lupa Password
          </div>
        </div>

        <form onSubmit={handleSubmit} style={{
          background: "var(--black-soft)", border: "3px solid var(--black)",
          boxShadow: "6px 6px 0px var(--magenta)", padding: "2.5rem", borderRadius: "4px",
        }}>
          {error && (
            <div style={{ background: "rgba(233,67,157,0.1)", border: "2px solid var(--magenta)", color: "var(--magenta)", padding: "12px 16px", borderRadius: "4px", marginBottom: "1.5rem", fontSize: "13px", fontWeight: 600 }}>
              {error}
            </div>
          )}
          {message && (
            <div style={{ background: "rgba(26,190,113,0.1)", border: "2px solid var(--green)", color: "var(--green)", padding: "12px 16px", borderRadius: "4px", marginBottom: "1.5rem", fontSize: "13px", fontWeight: 600 }}>
              {message}
            </div>
          )}

          <p style={{ color: "var(--gray-light)", fontSize: "13px", lineHeight: 1.6, marginBottom: "1.5rem" }}>
            Masukkan email terdaftar Anda. Kami akan mengirimkan link untuk mereset password (Cek Terminal Server jika dalam mode testing lokal).
          </p>

          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gray-light)", marginBottom: "8px", fontWeight: 700 }}>
              Email
            </label>
            <input
              type="email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@terikatkriya.id"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: "100%", justifyContent: "center", padding: "14px" }}
          >
            {loading ? "Memproses..." : "Kirim Link Reset"}
          </button>

          <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "13px", color: "var(--gray)", fontWeight: 600 }}>
            <Link href="/login" style={{ color: "var(--yellow)", textDecoration: "none" }}>
              ← Kembali ke Login
            </Link>
          </div>
        </form>

      </div>
    </div>
  );
}
