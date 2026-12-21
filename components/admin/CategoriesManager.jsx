"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function CategoriesManager({ initialCategories = [] }) {
  const [categories, setCategories] = useState(initialCategories);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [showInNav, setShowInNav] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleAdd(e) {
    e.preventDefault();
    if (!name.trim()) return;
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, description, showInNav }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMsg(data.error || "Failed to add category.");
      } else {
        setCategories((prev) => [...prev, data.category]);
        setName("");
        setDescription("");
        setMsg("Category added!");
      }
    } finally {
      setSaving(false);
    }
  }

  async function toggleNav(cat) {
    const res = await fetch("/api/admin/categories", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: cat.id, showInNav: !cat.showInNav }),
    });
    if (res.ok) {
      const data = await res.json();
      setCategories((prev) =>
        prev.map((c) => (c.id === cat.id ? data.category : c))
      );
    }
  }

  async function handleDelete(id, catName) {
    if (!confirm(`Delete category "${catName}"?`)) return;
    const res = await fetch(`/api/admin/categories?id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setCategories((prev) => prev.filter((c) => c.id !== id));
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-work text-2xl font-bold text-black">
          Categories &amp; Navigation
        </h1>
        <p className="text-xs text-[#666666] mt-1">
          Add editorial sections and toggle which categories appear in the top navbar.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleAdd}
          className="lg:col-span-4 bg-white border border-[#eaeaea] p-6 space-y-4"
        >
          <h2 className="font-work text-base font-bold text-black border-b border-[#eaeaea] pb-2">
            Add New Category
          </h2>
          <div>
            <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1">
              Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Startups"
              className="w-full h-10 px-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
            />
          </div>
          <div>
            <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief category archive description..."
              className="w-full p-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
            />
          </div>
          <label className="flex items-center gap-2 text-sm text-[#333333] cursor-pointer">
            <input
              type="checkbox"
              checked={showInNav}
              onChange={(e) => setShowInNav(e.target.checked)}
              className="accent-[#ec3535]"
            />
            Show in Top Navigation Bar
          </label>
          <button
            type="submit"
            disabled={saving}
            className="w-full inline-flex items-center justify-center gap-2 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider py-2.5"
          >
            <Plus className="w-4 h-4" />
            {saving ? "Adding..." : "Add Category"}
          </button>
          {msg && <p className="text-xs font-medium text-[#ec3535]">{msg}</p>}
        </form>

        <div className="lg:col-span-8 bg-white border border-[#eaeaea] overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#fafafa] border-b border-[#eaeaea] font-work text-xs uppercase text-[#666666]">
              <tr>
                <th className="px-5 py-3">Category</th>
                <th className="px-4 py-3">Slug</th>
                <th className="px-4 py-3">Navbar</th>
                <th className="px-5 py-3 text-right">Delete</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f0]">
              {categories.map((cat) => (
                <tr key={cat.id} className="hover:bg-[#fafafa]">
                  <td className="px-5 py-3.5">
                    <p className="font-work font-semibold text-black">
                      {cat.name}
                    </p>
                    {cat.subcategories?.length > 0 && (
                      <p className="text-[11px] text-[#777777] mt-0.5">
                        Subcategories:{" "}
                        {cat.subcategories.map((s) => s.name).join(", ")}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs text-[#666666]">
                    {cat.slug}
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      type="button"
                      onClick={() => toggleNav(cat)}
                      className={`px-2.5 py-1 text-[11px] font-work font-semibold uppercase ${
                        cat.showInNav
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {cat.showInNav ? "Visible" : "Hidden"}
                    </button>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(cat.id, cat.name)}
                      className="text-[#888888] hover:text-[#ec3535]"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
