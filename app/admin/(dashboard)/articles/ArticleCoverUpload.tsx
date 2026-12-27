"use client";

import { useRef, useState } from "react";
import { ImagePlus, LoaderCircle, Trash2, UploadCloud } from "lucide-react";

const MAX_SIZE = 5 * 1024 * 1024;
const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

export default function ArticleCoverUpload({ initialUrl = "" }: { initialUrl?: string }) {
  const [url, setUrl] = useState(initialUrl);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function upload(file?: File) {
    if (!file) return;
    setError("");

    if (!allowedTypes.includes(file.type) || file.size === 0 || file.size > MAX_SIZE) {
      setError("اختار صورة JPG أو PNG أو WEBP بحجم أقل من 5 ميجابايت.");
      return;
    }

    setUploading(true);
    try {
      const formData = new FormData();
      formData.set("file", file);
      formData.set("folder", "articles");

      const response = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const result = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !result.url) throw new Error(result.error || "فشل رفع الصورة.");
      setUrl(result.url);
    } catch (uploadError) {
      setError(uploadError instanceof Error ? uploadError.message : "فشل رفع الصورة. حاول مرة أخرى.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        disabled={uploading}
        onChange={(event) => void upload(event.target.files?.[0])}
      />
      <input type="hidden" name="coverImage" value={url} readOnly />

      {url ? (
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-[#faf9f7]">
          <div className="relative aspect-[2/1] max-h-72 overflow-hidden bg-neutral-100">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={url} alt="معاينة غلاف المقال" className="h-full w-full object-cover" />
            {uploading && <div className="absolute inset-0 flex items-center justify-center bg-black/45 text-white"><LoaderCircle size={30} className="animate-spin" /></div>}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 p-3">
            <span className="flex min-w-0 items-center gap-2 text-xs font-bold text-emerald-700"><ImagePlus size={16} />تم رفع غلاف المقال</span>
            <div className="flex gap-2">
              <button type="button" disabled={uploading} onClick={() => inputRef.current?.click()} className="rounded-lg border border-neutral-200 px-3 py-2 text-xs font-bold hover:border-[#a66d36]">استبدال الصورة</button>
              <button type="button" disabled={uploading} onClick={() => setUrl("")} aria-label="إزالة صورة الغلاف" className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-red-600 hover:bg-red-50"><Trash2 size={16} /></button>
            </div>
          </div>
        </div>
      ) : (
        <button type="button" disabled={uploading} onClick={() => inputRef.current?.click()} className="flex min-h-36 w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed border-[#d8c3a5] bg-[#fffaf3] p-5 text-center transition hover:bg-[#f8efdf] disabled:cursor-wait disabled:opacity-60">
          {uploading ? <LoaderCircle size={30} className="animate-spin text-[#a66d36]" /> : <UploadCloud size={32} className="text-[#a66d36]" />}
          <span className="font-extrabold">{uploading ? "جارٍ رفع الغلاف..." : "اختار صورة من جهازك"}</span>
          <span className="text-xs text-neutral-500">JPG / PNG / WEBP — بحد أقصى 5 MB</span>
        </button>
      )}

      {error && <p role="alert" className="mt-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm font-bold text-red-700">{error}</p>}
    </div>
  );
}
