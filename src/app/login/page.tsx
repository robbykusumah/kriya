"use client";

import { useState } from "react";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail]       = useState("");
  const [password, setPassword] = useState("");
  const [error, setError]       = useState("");
  const [loading, setLoading]   = useState(false);

  const { status } = useSession();

  useEffect(() => {
    if (status === "authenticated") {
      router.replace("/");
    }
  }, [status, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await signIn("credentials", {
      email, password, redirect: false,
    });

    setLoading(false);
    if (res?.error) {
      setError("Email atau password salah");
    } else {
      router.push("/");
      router.refresh();
    }
  }

  return (
    <div style={{
      minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
      padding: "3rem", background: "var(--black)",
      backgroundImage: "radial-gradient(ellipse at 70% 50%, rgba(123,28,28,0.06) 0%, transparent 60%)",
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "3rem" }}>
          <Link href="/" style={{ fontFamily: "var(--font-serif)", fontSize: "1.3rem", color: "var(--offwhite)" }}>
            TERIKAT <span style={{ color: "var(--maroon)" }}>KRIYA</span> ITB
          </Link>
          <div style={{ marginTop: "0.5rem", fontFamily: "var(--font-cormorant)", fontSize: "1.1rem", color: "var(--gray-light)", fontStyle: "italic" }}>
            Masuk ke akun Anda
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{
          background: "var(--black-soft)", border: "1px solid #2a2a2a",
          padding: "2.5rem", borderRadius: "3px",
        }}>
          {error && (
            <div style={{
              background: "rgba(123,28,28,0.15)", border: "1px solid var(--maroon)",
              color: "var(--maroon)", padding: "12px 16px", borderRadius: "2px",
              marginBottom: "1.5rem", fontSize: "13px",
            }}>
              {error}
            </div>
          )}

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gray-light)", marginBottom: "8px" }}>
              Email
            </label>
            <input
              type="email"
              id="login-email"
              className="input-field"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="email@terikatkriya.id"
              required
            />
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", fontSize: "11px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gray-light)", marginBottom: "8px" }}>
              Password
            </label>
            <input
              type="password"
              id="login-password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            id="login-submit"
            className="btn btn-primary"
            disabled={loading}
            style={{ width: "100%", justifyContent: "center", padding: "14px" }}
          >
            {loading ? "Memproses..." : "Masuk"}
          </button>

          <div style={{ textAlign: "center", marginTop: "1rem", fontSize: "13px", color: "var(--gray)", display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link href="/forgot-password" style={{ color: "var(--gray-light)", textDecoration: "underline" }}>Lupa Password?</Link>
            <div>
              Belum punya akun?{" "}
              <Link href="/register" style={{ color: "var(--magenta)", textDecoration: "underline" }}>Daftar di sini</Link>
            </div>
          </div>
        </form>

        {/* Demo credentials */}
        <div style={{ marginTop: "1.5rem", padding: "1rem", background: "rgba(90,92,58,0.08)", border: "1px solid rgba(90,92,58,0.2)", borderRadius: "2px" }}>
          <div style={{ fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--olive-light)", marginBottom: "8px" }}>Demo Credentials</div>
          <div style={{ fontSize: "12px", color: "var(--gray-light)", lineHeight: 1.8 }}>
            <strong style={{ color: "var(--offwhite)" }}>Admin:</strong> admin@terikatkriya.id / admin123<br />
            <strong style={{ color: "var(--offwhite)" }}>Member:</strong> bumi@terikatkriya.id / member123
          </div>
        </div>
      </div>
    </div>
  );
}
