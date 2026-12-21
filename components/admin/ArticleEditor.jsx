"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Upload, Eye, Save, ArrowLeft, Bold, Italic, Heading2, Heading3, List, Quote, Monitor, Smartphone, X } from "lucide-react";
import SafeImage from "@/components/SafeImage";

function makeSlug(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 110);
}

export default function ArticleEditor({
  initialArticle = null,
  categories = [],
}) {
  const isEdit = Boolean(initialArticle?.id);
  const router = useRouter();
  const textareaRef = useRef(null);

  const [form, setForm] = useState({
    title: initialArticle?.title || "",
    slug: initialArticle?.slug || "",
    category: initialArticle?.category || categories[0]?.slug || "business",
    subcategory: initialArticle?.subcategory || "",
    author: initialArticle?.author || "Editorial Desk",
    displayDate:
      initialArticle?.displayDate ||
      new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    image: initialArticle?.image || "",
    mobileImage: initialArticle?.mobileImage || "",
    excerpt: initialArticle?.excerpt || "",
    content:
      initialArticle?.content ||
      "<p>Write the full story here...</p>",
    status: initialArticle?.status || "published",
    isBreaking: Boolean(initialArticle?.isBreaking),
    isFeatured: Boolean(initialArticle?.isFeatured),
    isPopular: Boolean(initialArticle?.isPopular),
    isExclusive: Boolean(initialArticle?.isExclusive),
    isEditorsPick: Boolean(initialArticle?.isEditorsPick),
  });

  const [autoSlug, setAutoSlug] = useState(!isEdit);
  const [previewMode, setPreviewMode] = useState(false);
  const [uploadingField, setUploadingField] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const activeCategory = categories.find((c) => c.slug === form.category);
  const subcategories = activeCategory?.subcategories || [];

  function handleTitleChange(val) {
    setForm((prev) => ({
      ...prev,
      title: val,
      slug: autoSlug ? makeSlug(val) : prev.slug,
    }));
  }

  function insertTag(prefix, suffix = "") {
    const el = textareaRef.current;
    if (!el) return;
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = form.content.slice(start, end) || "Text here";
    const next =
      form.content.slice(0, start) +
      prefix +
      selected +
      suffix +
      form.content.slice(end);
    setForm((prev) => ({ ...prev, content: next }));
  }

  async function handleImageUpload(e, field = "image") {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingField(field);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
      } else {
        setForm((prev) => ({ ...prev, [field]: data.url }));
      }
    } catch {
      setError("Failed to upload image.");
    } finally {
      setUploadingField(null);
      e.target.value = "";
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const url = isEdit
        ? `/api/admin/articles/${initialArticle.id}`
        : "/api/admin/articles";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save article.");
      } else {
        setSuccess(
          isEdit
            ? "Article updated and published!"
            : "Article created successfully!"
        );
        if (!isEdit && data.article?.id) {
          router.push(`/admin/articles/${data.article.id}`);
        } else {
          router.refresh();
        }
      }
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/articles"
            className="p-2 bg-white border border-[#eaeaea] hover:border-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-work text-2xl font-bold text-black">
              {isEdit ? "Edit Article" : "Publish New Article"}
            </h1>
            <p className="text-xs text-[#666666]">
              Changes sync immediately to the live public site.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {isEdit && form.status === "published" && (
            <Link
              href={`/${form.slug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 bg-white border border-[#dddddd] hover:border-black px-4 py-2.5 font-work text-xs font-semibold"
            >
              <Eye className="w-3.5 h-3.5" />
              View Live
            </Link>
          )}
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider px-5 py-2.5 disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            {saving ? "Saving..." : isEdit ? "Update Article" : "Publish Article"}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-[#ec3535] px-4 py-3 text-sm font-medium">
          {error}
        </div>
      )}
      {success && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 text-sm font-medium">
          {success}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 8 Columns: Content Fields */}
        <div className="lg:col-span-8 space-y-5 bg-white border border-[#eaeaea] p-6">
          <div>
            <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1.5">
              Headline *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Enter headline..."
              className="w-full h-11 px-3.5 text-base font-work font-semibold border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="font-work text-xs font-semibold uppercase text-[#444444]">
                URL Slug
              </label>
              <label className="flex items-center gap-1.5 text-xs text-[#666666] cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSlug}
                  onChange={(e) => setAutoSlug(e.target.checked)}
                  className="accent-[#ec3535]"
                />
                Auto-generate from headline
              </label>
            </div>
            <input
              type="text"
              value={form.slug}
              onChange={(e) => {
                setAutoSlug(false);
                setForm({ ...form, slug: e.target.value });
              }}
              className="w-full h-9 px-3 text-xs font-mono border border-[#dddddd] bg-[#fafafa] focus:outline-none focus:border-[#ec3535]"
            />
          </div>

          <div>
            <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1.5">
              Excerpt / Summary
            </label>
            <textarea
              rows={2}
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="Short 1-2 sentence summary shown on cards..."
              className="w-full p-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
            />
          </div>

          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="font-work text-xs font-semibold uppercase text-[#444444]">
                Article Body (HTML)
              </label>
              <div className="flex items-center gap-1 bg-[#f7f7f7] border border-[#eaeaea] p-1">
                <button
                  type="button"
                  onClick={() => insertTag("<h2>", "</h2>")}
                  title="Heading 2"
                  className="p-1.5 hover:bg-white text-black"
                >
                  <Heading2 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertTag("<h3>", "</h3>")}
                  title="Heading 3"
                  className="p-1.5 hover:bg-white text-black"
                >
                  <Heading3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertTag("<strong>", "</strong>")}
                  title="Bold"
                  className="p-1.5 hover:bg-white text-black"
                >
                  <Bold className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertTag("<em>", "</em>")}
                  title="Italic"
                  className="p-1.5 hover:bg-white text-black"
                >
                  <Italic className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertTag("<ul>\n  <li>", "</li>\n</ul>")}
                  title="Bullet List"
                  className="p-1.5 hover:bg-white text-black"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => insertTag("<blockquote>", "</blockquote>")}
                  title="Quote"
                  className="p-1.5 hover:bg-white text-black"
                >
                  <Quote className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode((p) => !p)}
                  className={`ml-2 px-2.5 py-1 font-work text-[11px] font-semibold uppercase ${
                    previewMode
                      ? "bg-[#ec3535] text-white"
                      : "bg-white text-black border border-[#dddddd]"
                  }`}
                >
                  {previewMode ? "Edit HTML" : "Preview"}
                </button>
              </div>
            </div>

            {previewMode ? (
              <div
                className="editorial-prose min-h-[280px] p-5 border border-[#dddddd] bg-[#fafafa]"
                dangerouslySetInnerHTML={{ __html: form.content }}
              />
            ) : (
              <textarea
                ref={textareaRef}
                rows={13}
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                className="w-full p-3.5 text-sm font-mono border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
              />
            )}
          </div>
        </div>

        {/* Right 4 Columns: Metadata, Image & Flags */}
        <div className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-[#eaeaea] p-5 space-y-4">
            <h3 className="font-work text-sm font-bold uppercase tracking-wider text-black border-b border-[#eaeaea] pb-2">
              Publishing
            </h3>
            <div>
              <label className="block font-work text-xs font-semibold uppercase text-[#555555] mb-1">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full h-9 px-3 text-sm border border-[#dddddd] bg-white focus:outline-none focus:border-[#ec3535]"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>

            <div>
              <label className="block font-work text-xs font-semibold uppercase text-[#555555] mb-1">
                Category
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value, subcategory: "" })
                }
                className="w-full h-9 px-3 text-sm border border-[#dddddd] bg-white focus:outline-none focus:border-[#ec3535]"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            {subcategories.length > 0 && (
              <div>
                <label className="block font-work text-xs font-semibold uppercase text-[#555555] mb-1">
                  Subcategory
                </label>
                <select
                  value={form.subcategory}
                  onChange={(e) =>
                    setForm({ ...form, subcategory: e.target.value })
                  }
                  className="w-full h-9 px-3 text-sm border border-[#dddddd] bg-white focus:outline-none focus:border-[#ec3535]"
                >
                  <option value="">None</option>
                  {subcategories.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-work text-xs font-semibold uppercase text-[#555555] mb-1">
                  Author
                </label>
                <input
                  type="text"
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  className="w-full h-9 px-2.5 text-sm border border-[#dddddd]"
                />
              </div>
              <div>
                <label className="block font-work text-xs font-semibold uppercase text-[#555555] mb-1">
                  Display Date
                </label>
                <input
                  type="text"
                  value={form.displayDate}
                  onChange={(e) =>
                    setForm({ ...form, displayDate: e.target.value })
                  }
                  className="w-full h-9 px-2.5 text-sm border border-[#dddddd]"
                />
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#eaeaea] p-5 space-y-5">
            <div className="border-b border-[#eaeaea] pb-2">
              <h3 className="font-work text-sm font-bold uppercase tracking-wider text-black">
                Featured Images
              </h3>
              <p className="text-[11px] text-[#666666] mt-0.5">
                Upload separate images for Desktop &amp; Mobile, or upload just one to show on both.
              </p>
            </div>

            {/* Desktop Featured Image */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-1.5 font-work text-xs font-semibold uppercase text-[#333333]">
                  <Monitor className="w-3.5 h-3.5 text-[#ec3535]" />
                  Desktop Image
                </label>
                {form.image && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, image: "" })}
                    className="inline-flex items-center gap-0.5 text-[11px] text-[#777777] hover:text-[#ec3535]"
                  >
                    <X className="w-3 h-3" /> Clear
                  </button>
                )}
              </div>
              <div className="aspect-[16/10] bg-[#f7f7f7] border border-[#eaeaea] overflow-hidden">
                <SafeImage
                  src={form.image || form.mobileImage}
                  alt={form.title || "Desktop Preview"}
                  className="w-full h-full object-cover"
                />
              </div>
              <input
                type="text"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
                placeholder="Paste desktop image URL or upload..."
                className="w-full h-9 px-3 text-xs border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
              />
              <label className="flex items-center justify-center gap-2 w-full py-2 bg-[#f7f7f7] hover:bg-[#eaeaea] border border-[#dddddd] text-xs font-work font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                {uploadingField === "image"
                  ? "Uploading Desktop..."
                  : "Upload Desktop Image"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, "image")}
                  className="hidden"
                />
              </label>
            </div>

            {/* Mobile Featured Image */}
            <div className="space-y-2.5 pt-4 border-t border-[#eaeaea]">
              <div className="flex items-center justify-between">
                <label className="inline-flex items-center gap-1.5 font-work text-xs font-semibold uppercase text-[#333333]">
                  <Smartphone className="w-3.5 h-3.5 text-[#ec3535]" />
                  Mobile Image (Optional)
                </label>
                {form.mobileImage && (
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, mobileImage: "" })}
                    className="inline-flex items-center gap-0.5 text-[11px] text-[#777777] hover:text-[#ec3535]"
                  >
                    <X className="w-3 h-3" /> Clear
                  </button>
                )}
              </div>
              <div className="aspect-[16/10] bg-[#f7f7f7] border border-[#eaeaea] overflow-hidden relative">
                <SafeImage
                  src={form.mobileImage || form.image}
                  alt={form.title || "Mobile Preview"}
                  className="w-full h-full object-cover"
                />
                {!form.mobileImage && form.image && (
                  <span className="absolute bottom-2 right-2 bg-black/75 text-white text-[10px] font-work px-2 py-0.5">
                    Using Desktop Image
                  </span>
                )}
              </div>
              <input
                type="text"
                value={form.mobileImage}
                onChange={(e) =>
                  setForm({ ...form, mobileImage: e.target.value })
                }
                placeholder="Optional separate mobile image URL..."
                className="w-full h-9 px-3 text-xs border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
              />
              <label className="flex items-center justify-center gap-2 w-full py-2 bg-[#f7f7f7] hover:bg-[#eaeaea] border border-[#dddddd] text-xs font-work font-semibold cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                {uploadingField === "mobileImage"
                  ? "Uploading Mobile..."
                  : "Upload Mobile Image"}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageUpload(e, "mobileImage")}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="bg-white border border-[#eaeaea] p-5 space-y-2.5">
            <h3 className="font-work text-sm font-bold uppercase tracking-wider text-black border-b border-[#eaeaea] pb-2 mb-3">
              Homepage Placement
            </h3>
            {[
              { key: "isFeatured", label: "Hero Center Featured Story" },
              { key: "isEditorsPick", label: "Fresh Stories (Editor's Pick)" },
              { key: "isPopular", label: "Popular Stories List" },
              { key: "isBreaking", label: "Breaking News Section" },
              { key: "isExclusive", label: "Exclusive Content Section" },
            ].map((flag) => (
              <label
                key={flag.key}
                className="flex items-center gap-2.5 text-sm text-[#222222] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={form[flag.key]}
                  onChange={(e) =>
                    setForm({ ...form, [flag.key]: e.target.checked })
                  }
                  className="accent-[#ec3535] w-4 h-4"
                />
                <span>{flag.label}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </form>
  );
}
