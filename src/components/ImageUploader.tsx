"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
  hint?: string;
  accept?: string;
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
    <div className="mb-6 w-full">
      <label className="block text-[10px] tracking-[0.15em] uppercase text-gray-500 font-semibold mb-2">
        {label}
      </label>

      {/* Drag & Drop Zone */}
      <div
        onClick={() => !uploading && fileRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative flex flex-col items-center justify-center gap-2 p-6 min-h-[120px] rounded-md text-center transition-all duration-300 ${
          uploading ? "cursor-wait" : "cursor-pointer"
        } ${
          isDragging 
            ? "border-2 border-dashed border-[#BC5E48] bg-[#BC5E48]/5" 
            : value 
              ? "border border-solid border-[#EAEAEA] bg-gray-50" 
              : "border-2 border-dashed border-gray-300 bg-white hover:border-[#7B8C73] hover:bg-gray-50"
        }`}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-[#BC5E48] border-t-transparent animate-spin" />
            <span className="text-xs font-sans text-gray-500">Mengunggah...</span>
          </div>
        ) : value ? (
          <div className="flex flex-col items-center w-full">
            {isVideo ? (
              <video src={value} className="max-h-40 max-w-full rounded object-contain" controls />
            ) : (
              <div className="relative w-full h-40 rounded overflow-hidden shadow-sm">
                <Image src={value} alt="Preview" fill className="object-contain" unoptimized />
              </div>
            )}
            <span className="text-[10px] font-sans font-bold text-[#7B8C73] mt-3 uppercase tracking-widest bg-[#7B8C73]/10 px-2 py-0.5 rounded">
              ✓ File Aktif — Klik untuk Mengganti
            </span>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="text-3xl mb-2 opacity-50">📁</div>
            <div className="text-xs font-sans text-gray-900 font-semibold mb-1">
              Klik atau seret file ke sini
            </div>
            <div className="text-[10px] text-gray-500 uppercase tracking-widest">
              {accept.includes("video") ? "Gambar/Video" : "Format Gambar"}: JPG, PNG, WEBP{accept.includes("video") ? ", MP4" : ""}
            </div>
          </div>
        )}

        <input
          ref={fileRef}
          type="file"
          accept={accept}
          onChange={handleFileInput}
          className="hidden"
        />
      </div>

      {/* URL manual fallback */}
      <div className="mt-3 flex items-center gap-3">
        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-semibold whitespace-nowrap">Atau Tautan:</span>
        <input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="https://..."
          className="flex-1 w-full p-2 bg-white border border-[#EAEAEA] text-gray-900 text-xs font-sans rounded focus:outline-none focus:border-[#7B8C73] focus:ring-1 focus:ring-[#7B8C73] transition-colors"
        />
      </div>

      {uploadError && (
        <div className="mt-2 text-xs text-[#BC5E48] font-medium">⚠ {uploadError}</div>
      )}
      {hint && !uploadError && (
        <div className="mt-2 text-[10px] text-gray-400 uppercase tracking-widest">{hint}</div>
      )}
    </div>
  );
}
