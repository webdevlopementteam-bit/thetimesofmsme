"use client";

import { useState, useEffect } from "react";
import { Upload, Copy, Check } from "lucide-react";

export default function MediaManager() {
  const [files, setFiles] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState("");

  async function loadFiles() {
    const res = await fetch("/api/admin/upload");
    if (res.ok) {
      const data = await res.json();
      setFiles(data.files || []);
    }
  }

  useEffect(() => {
    loadFiles();
  }, []);

  async function handleUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      if (res.ok) {
        await loadFiles();
      }
    } finally {
      setUploading(false);
    }
  }

  function copyUrl(url) {
    navigator.clipboard.writeText(url);
    setCopied(url);
    setTimeout(() => setCopied(""), 2000);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-work text-2xl font-bold text-black">
            Media Library
          </h1>
          <p className="text-xs text-[#666666] mt-1">
            Upload images locally to <code className="bg-white px-1">public/uploads</code> and copy URLs for articles.
          </p>
        </div>

        <label className="inline-flex items-center justify-center gap-2 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider px-5 py-2.5 cursor-pointer">
          <Upload className="w-4 h-4" />
          {uploading ? "Uploading..." : "Upload Image"}
          <input
            type="file"
            accept="image/*"
            onChange={handleUpload}
            className="hidden"
          />
        </label>
      </div>

      {files.length === 0 ? (
        <div className="bg-white border border-[#eaeaea] p-12 text-center">
          <p className="font-work text-base font-semibold text-black mb-1">
            No locally uploaded images yet
          </p>
          <p className="text-sm text-[#666666]">
            Upload an image above, or paste external image URLs directly inside any article editor.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {files.map((f) => (
            <div
              key={f.name}
              className="bg-white border border-[#eaeaea] overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/10] bg-[#f7f7f7] overflow-hidden">
                <img
                  src={f.url}
                  alt={f.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 flex items-center justify-between gap-2">
                <span className="text-xs text-[#555555] truncate">{f.name}</span>
                <button
                  type="button"
                  onClick={() => copyUrl(f.url)}
                  className="shrink-0 inline-flex items-center gap-1 px-2 py-1 text-[11px] font-work font-semibold bg-[#f7f7f7] hover:bg-[#ec3535] hover:text-white border border-[#dddddd] transition-colors"
                >
                  {copied === f.url ? (
                    <>
                      <Check className="w-3 h-3" /> Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" /> URL
                    </>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
