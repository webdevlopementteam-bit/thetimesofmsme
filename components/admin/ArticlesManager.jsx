"use client";

import { useState } from "react";
import Link from "next/link";
import { PlusCircle, Trash2, Edit, ExternalLink, Search } from "lucide-react";

export default function ArticlesManager({
  initialArticles = [],
  categories = [],
}) {
  const [articles, setArticles] = useState(initialArticles);
  const [query, setQuery] = useState("");
  const [catFilter, setCatFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [busyId, setBusyId] = useState(null);

  const filtered = articles.filter((a) => {
    const matchesQuery =
      !query.trim() ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.slug.toLowerCase().includes(query.toLowerCase());
    const matchesCat = catFilter === "all" || a.category === catFilter;
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    return matchesQuery && matchesCat && matchesStatus;
  });

  async function toggleField(article, field, value) {
    setBusyId(article.id);
    try {
      const res = await fetch(`/api/admin/articles/${article.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: value }),
      });
      if (res.ok) {
        const data = await res.json();
        setArticles((prev) =>
          prev.map((a) => (a.id === article.id ? data.article : a))
        );
      }
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id, title) {
    if (!confirm(`Delete "${title}"?`)) return;
    setBusyId(id);
    try {
      const res = await fetch(`/api/admin/articles/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setArticles((prev) => prev.filter((a) => a.id !== id));
      }
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-work text-2xl font-bold text-black">
            All Articles ({filtered.length})
          </h1>
          <p className="text-xs text-[#666666]">
            Filter, toggle homepage flags, edit, or delete stories.
          </p>
        </div>
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center justify-center gap-2 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider px-5 py-2.5"
        >
          <PlusCircle className="w-4 h-4" />
          New Article
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#eaeaea] p-4 grid grid-cols-1 sm:grid-cols-12 gap-3">
        <div className="sm:col-span-6 relative">
          <Search className="w-4 h-4 text-[#888888] absolute left-3 top-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or slug..."
            className="w-full h-10 pl-9 pr-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
          />
        </div>
        <div className="sm:col-span-3">
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="w-full h-10 px-3 text-sm border border-[#dddddd] bg-white"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-3">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full h-10 px-3 text-sm border border-[#dddddd] bg-white"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#eaeaea] overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#fafafa] border-b border-[#eaeaea] font-work text-xs uppercase text-[#666666]">
            <tr>
              <th className="px-5 py-3">Article</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Quick Flags</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#f0f0f0]">
            {filtered.map((art) => (
              <tr key={art.id} className="hover:bg-[#fafafa]">
                <td className="px-5 py-3.5 max-w-md">
                  <Link
                    href={`/admin/articles/${art.id}`}
                    className="font-work font-semibold text-black hover:text-[#ec3535] line-clamp-2"
                  >
                    {art.title}
                  </Link>
                  <span className="text-[11px] text-[#777777]">
                    {art.displayDate} • {art.author}
                  </span>
                </td>
                <td className="px-4 py-3.5 capitalize font-work text-xs font-semibold text-[#333333]">
                  {art.category}
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { key: "isBreaking", label: "Breaking" },
                      { key: "isFeatured", label: "Hero" },
                      { key: "isExclusive", label: "Exclusive" },
                      { key: "isPopular", label: "Popular" },
                    ].map((f) => (
                      <button
                        key={f.key}
                        type="button"
                        disabled={busyId === art.id}
                        onClick={() => toggleField(art, f.key, !art[f.key])}
                        className={`px-2 py-0.5 text-[10.5px] font-work font-semibold uppercase border transition-colors ${
                          art[f.key]
                            ? "bg-[#ec3535] text-white border-[#ec3535]"
                            : "bg-white text-[#666666] border-[#dddddd] hover:border-black"
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </td>
                <td className="px-4 py-3.5">
                  <button
                    type="button"
                    disabled={busyId === art.id}
                    onClick={() =>
                      toggleField(
                        art,
                        "status",
                        art.status === "published" ? "draft" : "published"
                      )
                    }
                    className={`px-2.5 py-1 text-[11px] font-work font-semibold uppercase ${
                      art.status === "published"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-gray-200 text-gray-700"
                    }`}
                  >
                    {art.status}
                  </button>
                </td>
                <td className="px-5 py-3.5 text-right whitespace-nowrap">
                  <div className="inline-flex items-center gap-3">
                    <Link
                      href={`/${art.slug}`}
                      target="_blank"
                      title="View Live"
                      className="text-[#666666] hover:text-black"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                    <Link
                      href={`/admin/articles/${art.id}`}
                      title="Edit"
                      className="text-[#333333] hover:text-[#ec3535]"
                    >
                      <Edit className="w-4 h-4" />
                    </Link>
                    <button
                      type="button"
                      disabled={busyId === art.id}
                      onClick={() => handleDelete(art.id, art.title)}
                      title="Delete"
                      className="text-[#888888] hover:text-[#ec3535]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
