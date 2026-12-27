"use client";

import { useState } from "react";
import {
  Bold,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Underline,
  Undo2,
  Unlink,
} from "lucide-react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

type Props = {
  name: string;
  label: string;
  initialContent: string;
  direction: "rtl" | "ltr";
};

function normalizeLink(value: string) {
  const input = value.trim();
  if (!input) return "";
  if (input.startsWith("/") || input.startsWith("#")) return input;

  const withProtocol = /^(https?:|mailto:|tel:)/i.test(input) ? input : `https://${input}`;
  try {
    const url = new URL(withProtocol);
    return ["http:", "https:", "mailto:", "tel:"].includes(url.protocol) ? url.toString() : "";
  } catch {
    return "";
  }
}

export default function ArticleRichTextEditor({ name, label, initialContent, direction }: Props) {
  const [content, setContent] = useState(initialContent || "<p></p>");
  const [revision, setRevision] = useState(0);
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkError, setLinkError] = useState("");

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        link: { openOnClick: false, defaultProtocol: "https" },
      }),
    ],
    content: initialContent || "<p></p>",
    onUpdate: ({ editor: currentEditor }) => setContent(currentEditor.getHTML()),
    onTransaction: () => setRevision((current) => current + 1),
  });

  void revision;

  function openLinkEditor() {
    if (!editor) return;
    setLinkUrl(String(editor.getAttributes("link").href ?? ""));
    setLinkError("");
    setLinkOpen(true);
  }

  function saveLink(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editor) return;

    if (!linkUrl.trim()) {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      setLinkOpen(false);
      return;
    }

    const href = normalizeLink(linkUrl);
    if (!href) {
      setLinkError("اكتب رابطًا يبدأ بـ http أو https أو بريدًا إلكترونيًا صحيحًا.");
      return;
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href, target: "_blank", rel: "noopener noreferrer nofollow" }).run();
    setLinkOpen(false);
  }

  const buttonClass = (active = false) =>
    `inline-flex h-9 min-w-9 items-center justify-center gap-1 rounded-lg px-2 text-xs font-bold transition ${active ? "bg-[#171411] text-white" : "text-neutral-600 hover:bg-[#f3e8d8] hover:text-[#171411]"}`;

  return (
    <div className="rounded-xl border border-neutral-200 bg-white">
      <div className="flex flex-wrap items-center gap-1 border-b border-neutral-200 bg-[#faf9f7] p-2" aria-label="أدوات تنسيق المقال">
        <button type="button" title="غامق" aria-label="غامق" aria-pressed={editor?.isActive("bold")} onClick={() => editor?.chain().focus().toggleBold().run()} className={buttonClass(editor?.isActive("bold"))}><Bold size={17} /></button>
        <button type="button" title="مائل" aria-label="مائل" aria-pressed={editor?.isActive("italic")} onClick={() => editor?.chain().focus().toggleItalic().run()} className={buttonClass(editor?.isActive("italic"))}><Italic size={17} /></button>
        <button type="button" title="تحته خط" aria-label="تحته خط" aria-pressed={editor?.isActive("underline")} onClick={() => editor?.chain().focus().toggleUnderline().run()} className={buttonClass(editor?.isActive("underline"))}><Underline size={17} /></button>
        <span className="mx-1 h-6 w-px bg-neutral-200" />
        <button type="button" title="عنوان رئيسي" aria-label="عنوان رئيسي" aria-pressed={editor?.isActive("heading", { level: 2 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()} className={buttonClass(editor?.isActive("heading", { level: 2 }))}><Heading2 size={18} /></button>
        <button type="button" title="عنوان فرعي" aria-label="عنوان فرعي" aria-pressed={editor?.isActive("heading", { level: 3 })} onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()} className={buttonClass(editor?.isActive("heading", { level: 3 }))}><Heading3 size={18} /></button>
        <button type="button" title="قائمة نقطية" aria-label="قائمة نقطية" aria-pressed={editor?.isActive("bulletList")} onClick={() => editor?.chain().focus().toggleBulletList().run()} className={buttonClass(editor?.isActive("bulletList"))}><List size={17} /></button>
        <button type="button" title="قائمة مرقمة" aria-label="قائمة مرقمة" aria-pressed={editor?.isActive("orderedList")} onClick={() => editor?.chain().focus().toggleOrderedList().run()} className={buttonClass(editor?.isActive("orderedList"))}><ListOrdered size={17} /></button>
        <button type="button" title="اقتباس" aria-label="اقتباس" aria-pressed={editor?.isActive("blockquote")} onClick={() => editor?.chain().focus().toggleBlockquote().run()} className={buttonClass(editor?.isActive("blockquote"))}><Quote size={17} /></button>
        <button type="button" title="إضافة رابط" aria-label="إضافة رابط" aria-pressed={editor?.isActive("link")} onMouseDown={(event) => event.preventDefault()} onClick={openLinkEditor} className={buttonClass(editor?.isActive("link"))}><Link2 size={17} /></button>
        <span className="mx-1 h-6 w-px bg-neutral-200" />
        <button type="button" title="تراجع" aria-label="تراجع" disabled={!editor?.can().undo()} onClick={() => editor?.chain().focus().undo().run()} className={`${buttonClass()} disabled:opacity-30`}><Undo2 size={17} /></button>
        <button type="button" title="إعادة" aria-label="إعادة" disabled={!editor?.can().redo()} onClick={() => editor?.chain().focus().redo().run()} className={`${buttonClass()} disabled:opacity-30`}><Redo2 size={17} /></button>
        {editor?.isActive("link") && <button type="button" title="إزالة الرابط" aria-label="إزالة الرابط" onClick={() => editor.chain().focus().extendMarkRange("link").unsetLink().run()} className={buttonClass()}><Unlink size={17} /></button>}
      </div>

      {linkOpen && (
        <form onSubmit={saveLink} className="flex flex-wrap items-start gap-2 border-b border-neutral-200 bg-[#fffaf3] p-3">
          <label className="min-w-48 flex-1 text-xs font-bold text-neutral-700">
            الرابط
            <input autoFocus type="text" dir="ltr" value={linkUrl} onChange={(event) => setLinkUrl(event.target.value)} placeholder="https://example.com" className="mt-1 h-10 w-full rounded-lg border border-neutral-200 bg-white px-3 text-sm outline-none focus:border-[#a66d36]" />
          </label>
          <button type="submit" className="mt-4 h-10 rounded-lg bg-[#171411] px-4 text-xs font-bold text-white">حفظ الرابط</button>
          <button type="button" onClick={() => setLinkOpen(false)} className="mt-4 h-10 rounded-lg border border-neutral-200 px-3 text-xs font-bold">إلغاء</button>
          {linkError && <p role="alert" className="w-full text-xs font-bold text-red-600">{linkError}</p>}
        </form>
      )}

      <EditorContent
        editor={editor}
        dir={direction}
        aria-label={label}
        className="article-editor-content min-h-72 px-4 py-5 text-sm leading-8 outline-none sm:min-h-96 sm:px-6"
      />
      <input type="hidden" name={name} value={content} readOnly />
    </div>
  );
}
