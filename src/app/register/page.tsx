"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm]       = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError]     = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const { status } = useSession();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/");
    }
  }, [status, router]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.password !== form.confirm) { setError("Password tidak cocok"); return; }
    if (form.password.length < 6) { setError("Password minimal 6 karakter"); return; }
    setLoading(true); setError("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
    });

    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error || "Terjadi kesalahan"); return; }
    setSuccess(true);
    setTimeout(() => router.push("/login"), 2000);
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "3rem", background: "var(--black)",
      backgroundImage: "radial-gradient(ellipse at 30% 50%, rgba(123,28,28,0.06) 0%, transparent 60%)",
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Link href="/" style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", color: "var(--offwhite)" }}>
            TERIKAT <span style={{ color: "var(--maroon)" }}>KRIYA</span> ITB
          </Link>
          <div style={{ marginTop: "0.5rem", fontFamily: "var(--font-cormorant)", fontSize: "1.1rem", color: "var(--gray-light)", fontStyle: "italic" }}>
            Bergabung dengan komunitas
          </div>
        </div>

        {success ? (
          <div style={{ textAlign: "center", padding: "3rem", background: "var(--black-soft)", border: "1px solid #222", borderRadius: "3px" }}>
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✓</div>
            <h2 style={{ fontFamily: "var(--font-serif)", fontSize: "1.5rem", color: "var(--offwhite)", marginBottom: "0.5rem" }}>Registrasi Berhasil!</h2>
            <p style={{ fontSize: "13px", color: "var(--gray-light)" }}>Mengalihkan ke halaman masuk...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ background: "var(--black-soft)", border: "1px solid #2a2a2a", padding: "2.5rem", borderRadius: "3px" }}>
            {error && (
              <div style={{ background: "rgba(123,28,28,0.15)", border: "1px solid var(--maroon)", color: "var(--maroon)", padding: "12px 16px", borderRadius: "2px", marginBottom: "1.5rem", fontSize: "13px" }}>
                {error}
              </div>
            )}

            {[
              { name: "name",     label: "Nama Lengkap",     type: "text",     placeholder: "Nama kamu" },
              { name: "email",    label: "Email",             type: "email",    placeholder: "email@mhs.itb.ac.id" },
              { name: "password", label: "Password",          type: "password", placeholder: "Min. 6 karakter" },
              { name: "confirm",  label: "Konfirmasi Password", type: "password", placeholder: "Ulangi password" },
            ].map((field) => (
              <div key={field.name} style={{ marginBottom: "1.2rem" }}>
                <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gray-light)", marginBottom: "8px" }}>
                  {field.label}
                </label>
                <input
                  id={`register-${field.name}`}
                  type={field.type}
                  name={field.name}
                  className="input-field"
                  value={form[field.name as keyof typeof form]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  required
                />
              </div>
            ))}

            <button
              type="submit"
              id="register-submit"
              className="btn btn-primary"
              disabled={loading}
              style={{ width: "100%", justifyContent: "center", padding: "14px", marginTop: "0.5rem" }}
            >
              {loading ? "Mendaftar..." : "Daftar Sekarang"}
            </button>

            <div style={{ textAlign: "center", marginTop: "1.5rem", fontSize: "13px", color: "var(--gray)" }}>
              Sudah punya akun?{" "}
              <Link href="/login" style={{ color: "var(--maroon)", textDecoration: "none" }}>Masuk di sini</Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
