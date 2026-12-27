"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { deleteArticle } from "./actions";

export default function DeleteArticleButton({ articleId }: { articleId: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");

  function remove() {
    if (!window.confirm("هل تريد حذف هذا المقال؟")) return;
    setError("");
    startTransition(async () => {
      try {
        await deleteArticle(articleId);
      } catch {
        setError("تعذر حذف المقال.");
      }
    });
  }

  return (
    <span className="inline-flex flex-col items-end gap-1">
      <button type="button" onClick={remove} disabled={pending} aria-label="حذف المقال" className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-red-600 transition hover:bg-red-50 disabled:opacity-50"><Trash2 size={17} /></button>
      {error && <span role="alert" className="text-xs text-red-600">{error}</span>}
    </span>
  );
}
