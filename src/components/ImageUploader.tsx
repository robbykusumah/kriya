"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface ImageUploaderProps {
  value: string;          // current URL value
  onChange: (url: string) => void;  // callback when URL changes
  label?: string;
  hint?: string;
  accept?: string;        // e.g. "image/*" or "image/*,video/*"
}

export function ImageUploader({ value, onChange, label = "Foto / Media", hint, accept = "image/*" }: ImageUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function uploadFile(file: File) {
    setUploading(true);
    setUploadError("");

    const fd = new FormData();
    fd.append("file", file);

    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();

    setUploading(false);
    if (res.ok && data.url) {
      onChange(data.url);
    } else {
      setUploadError(data.error || "Gagal upload file");
    }
  }

  function handleFileInput(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) uploadFile(file);
  }

  const isVideo = value && (value.endsWith(".mp4") || value.endsWith(".webm") || value.endsWith(".mov"));

  return (
    <div style={{ marginBottom: "1.5rem" }}>
      <label style={{ display: "block", fontSize: "10px", letterSpacing: "0.15em", textTransform: "uppercase", color: "var(--gray-light)", marginBottom: "6px" }}>
        {label}
      </label>

      {/* Drag & Drop Zone */}
      <div
        onClick={() => !uploading && fileRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        style={{
          border: `2px dashed ${isDragging ? "var(--magenta)" : value ? "var(--green)" : "#333"}`,
          borderRadius: "4px",
          padding: "1.5rem",
          textAlign: "center",
          cursor: uploading ? "wait" : "pointer",
          background: isDragging ? "rgba(233,67,157,0.05)" : value ? "rgba(30,204,111,0.04)" : "var(--black-soft)",
          transition: "all 0.2s ease",
          position: "relative",
          minHeight: "120px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
        }}
      >
        {uploading ? (
          <>
            <div style={{ width: "32px", height: "32px", border: "2px solid var(--magenta)", borderTopColor: "transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
            <span style={{ fontSize: "12px", color: "var(--gray-light)" }}>Mengupload...</span>
          </>
        ) : value ? (
          <>
            {isVideo ? (
              <video src={value} style={{ maxHeight: "160px", maxWidth: "100%", objectFit: "contain", borderRadius: "2px" }} />
            ) : (
              <div style={{ position: "relative", width: "100%", maxHeight: "180px", overflow: "hidden", borderRadius: "2px" }}>
                <Image src={value} alt="Preview" width={600} height={180} style={{ objectFit: "cover", width: "100%", height: "180px" }} unoptimized />
              </div>
            )}
            <span style={{ fontSize: "11px", color: "var(--green)", marginTop: "4px" }}>✓ File terupload — klik untuk ganti</span>
          </>
        ) : (
          <>
            <div style={{ fontSize: "28px" }}>📁</div>
            <div style={{ fontSize: "13px", color: "var(--offwhite-dim)", fontWeight: 600 }}>
              Klik atau seret file ke sini
            </div>
            <div style={{ fontSize: "11px", color: "var(--gray)" }}>
              {accept.includes("video") ? "Gambar atau video" : "Format gambar"}: JPG, PNG, WEBP{accept.includes("video") ? ", MP4" : ""}
            </div>
          </>
        )}

        <input
          ref={fileRef}
          type="file"
          accept={accept}
          onChange={handleFileInput}
          style={{ display: "none" }}
        />
      </div>

      {/* URL manual fallback */}
      <div style={{ marginTop: "8px", display: "flex", gap: "8px", alignItems: "center" }}>
        <span style={{ fontSize: "10px", color: "var(--gray)", whiteSpace: "nowrap", letterSpacing: "0.05em" }}>atau URL:</span>
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
          style={{
            flex: 1,
            padding: "6px 10px",
            background: "var(--black-muted)",
            border: "1px solid #2a2a2a",
            color: "var(--offwhite)",
            fontFamily: "var(--font-sans)",
            fontSize: "12px",
            outline: "none",
            borderRadius: "2px",
          }}
        />
      </div>

      {uploadError && (
        <div style={{ marginTop: "6px", fontSize: "12px", color: "var(--magenta)" }}>⚠ {uploadError}</div>
      )}
      {hint && !uploadError && (
        <div style={{ marginTop: "4px", fontSize: "11px", color: "var(--gray)" }}>{hint}</div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
