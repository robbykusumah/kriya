"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  if (!token) {
    return (
      <div style={{ textAlign: "center", color: "var(--magenta)", fontWeight: 700 }}>
        Link reset tidak valid atau tidak ditemukan.
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (password !== confirm) {
      setError("Password tidak cocok!");
      return;
    }
    
    setLoading(true);
    setError("");
    setMessage("");

    const res = await fetch("/api/auth/reset-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token, password }),
    });

    const data = await res.json();
    setLoading(false);

    if (!res.ok) {
      setError(data.error || "Gagal mengubah password.");
    } else {
      setMessage(data.message || "Password berhasil diubah!");
      setTimeout(() => {
        router.push("/login");
      }, 3000);
    }
  }

  return (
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

      <div style={{ marginBottom: "1.5rem" }}>
        <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gray-light)", marginBottom: "8px", fontWeight: 700 }}>
          Password Baru
        </label>
        <input
          type="password"
          className="input-field"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Min. 6 karakter"
          required
        />
      </div>

      <div style={{ marginBottom: "2rem" }}>
        <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gray-light)", marginBottom: "8px", fontWeight: 700 }}>
          Ulangi Password Baru
        </label>
        <input
          type="password"
          className="input-field"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
          placeholder="Min. 6 karakter"
          required
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        disabled={loading || !!message}
        style={{ width: "100%", justifyContent: "center", padding: "14px" }}
      >
        {loading ? "Menyimpan..." : "Simpan Password"}
      </button>

      <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "13px", fontWeight: 600 }}>
        <Link href="/login" style={{ color: "var(--yellow)", textDecoration: "none" }}>
          ← Batal & Kembali ke Login
        </Link>
      </div>
    </form>
  );
}

export default function ResetPasswordPage() {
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
            Buat Password Baru
          </div>
        </div>

        <Suspense fallback={<div style={{ textAlign: "center", color: "var(--offwhite)" }}>Memuat...</div>}>
          <ResetPasswordForm />
        </Suspense>

      </div>
    </div>
  );
}
