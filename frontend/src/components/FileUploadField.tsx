"use client";

import React, { useRef, useState } from "react";
import { API_URL, getToken } from "@/lib/api";

interface FileUploadFieldProps {
  accept?: string;
  label?: string;
  onUploaded: (fullUrl: string, originalName: string) => void;
}

export default function FileUploadField({
  accept = ".pdf,.jpg,.jpeg,.png,.webp",
  label = "Téléverser un fichier (PDF / Image)",
  onUploaded,
}: FileUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [doneName, setDoneName] = useState<string | null>(null);

  const handleFile = async (file: File) => {
    setError(null);
    setDoneName(null);
    setUploading(true);
    try {
      const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ""));
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      const token = getToken();
      const res = await fetch(`${API_URL}/api/uploads`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ fileName: file.name, fileBase64: base64 }),
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.url) {
        setError(json.error || "Échec du téléversement sécurisé.");
        return;
      }

      const fullUrl = `${API_URL}${json.url}`;
      setDoneName(file.name);
      onUploaded(fullUrl, file.name);
    } catch {
      setError("Erreur réseau lors de l'envoi du fichier.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-1.5">
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
          e.target.value = "";
        }}
      />
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="btn-tactile inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#006837]/10 hover:bg-[#006837] text-[#006837] hover:text-white dark:text-emerald-300 border border-[#006837]/25 text-xs font-bold disabled:opacity-60"
        >
          <span>{uploading ? "Téléversement..." : label}</span>
        </button>
        {doneName && (
          <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            ✔ {doneName} envoyé
          </span>
        )}
      </div>
      {error && (
        <p className="text-[11px] font-semibold text-rose-600 dark:text-rose-400">{error}</p>
      )}
    </div>
  );
}
