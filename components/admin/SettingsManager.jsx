"use client";

import { useState } from "react";
import { Save, Download, Upload, Database } from "lucide-react";

export default function SettingsManager({ initialSettings }) {
  const [settings, setSettings] = useState(initialSettings);
  const [saving, setSaving] = useState(false);
  const [importing, setImporting] = useState(false);
  const [msg, setMsg] = useState("");
  const [dbMsg, setDbMsg] = useState("");
  const [dbErr, setDbErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        setMsg("Site settings saved and live homepage updated!");
      } else {
        setMsg("Failed to save settings.");
      }
    } finally {
      setSaving(false);
    }
  }

  function toggleSection(key) {
    setSettings((prev) => ({
      ...prev,
      sections: {
        ...prev.sections,
        [key]: !prev.sections?.[key],
      },
    }));
  }

  async function handleDbImport(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (
      !confirm(
        "Importing will replace the database on this server (a backup is saved automatically). Continue?"
      )
    ) {
      e.target.value = "";
      return;
    }
    setImporting(true);
    setDbMsg("");
    setDbErr("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/admin/import", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setDbErr(data.error || "Import failed.");
      } else {
        setDbMsg(
          `Database imported! (${data.counts.articles} articles, ${data.counts.categories} categories, ${data.counts.subscribers} subscribers)`
        );
      }
    } catch {
      setDbErr("Network error during import.");
    } finally {
      setImporting(false);
      e.target.value = "";
    }
  }

  return (
    <div className="space-y-8">
      <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-work text-2xl font-bold text-black">
            Site Settings &amp; Homepage Layout
          </h1>
          <p className="text-xs text-[#666666] mt-1">
            Customize branding, social links, copyright, and homepage sections.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider px-5 py-2.5"
        >
          <Save className="w-4 h-4" />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </div>

      {msg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 text-sm font-medium">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Branding */}
        <div className="bg-white border border-[#eaeaea] p-6 space-y-4">
          <h2 className="font-work text-base font-bold text-black border-b border-[#eaeaea] pb-2">
            Branding &amp; Footer
          </h2>
          <div>
            <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1">
              Site Name
            </label>
            <input
              type="text"
              value={settings.siteName || ""}
              onChange={(e) =>
                setSettings({ ...settings, siteName: e.target.value })
              }
              className="w-full h-10 px-3 text-sm border border-[#dddddd]"
            />
          </div>
          <div>
            <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1">
              Logo URL
            </label>
            <input
              type="text"
              value={settings.logoUrl || ""}
              onChange={(e) =>
                setSettings({ ...settings, logoUrl: e.target.value })
              }
              className="w-full h-10 px-3 text-sm border border-[#dddddd]"
            />
          </div>
          <div>
            <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1">
              About Text
            </label>
            <textarea
              rows={3}
              value={settings.aboutText || ""}
              onChange={(e) =>
                setSettings({ ...settings, aboutText: e.target.value })
              }
              className="w-full p-3 text-sm border border-[#dddddd]"
            />
          </div>
          <div>
            <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1">
              Copyright Notice
            </label>
            <input
              type="text"
              value={settings.copyrightText || ""}
              onChange={(e) =>
                setSettings({ ...settings, copyrightText: e.target.value })
              }
              className="w-full h-10 px-3 text-sm border border-[#dddddd]"
            />
          </div>
        </div>

        {/* Homepage Sections & Socials */}
        <div className="space-y-6">
          <div className="bg-white border border-[#eaeaea] p-6 space-y-3">
            <h2 className="font-work text-base font-bold text-black border-b border-[#eaeaea] pb-2">
              Homepage Sections Visibility
            </h2>
            {[
              { key: "showTopTicker", label: "Top 4-Column Ticker Strip" },
              { key: "showHeroGrid", label: "Hero Grid (Fresh Stories + Featured + Popular)" },
              { key: "showSocialBanner", label: "Join Social Media Banner" },
              { key: "showBreaking", label: "Breaking News Big Grid & 8-Card Grid" },
              { key: "showPolitics", label: "Politics + Subscribe Sidebar" },
              { key: "showCelebrity", label: "Celebrity Lifestyle Section" },
              { key: "showFoodTravel", label: "Food & Travel Section" },
              { key: "showExclusive", label: "Exclusive Content Section" },
              { key: "showRecentAndMarketing", label: "Recent Posts + Marketing Sidebar" },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center gap-2.5 text-sm text-[#222222] cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={settings.sections?.[item.key] !== false}
                  onChange={() => toggleSection(item.key)}
                  className="accent-[#ec3535] w-4 h-4"
                />
                <span>{item.label}</span>
              </label>
            ))}
          </div>

          <div className="bg-white border border-[#eaeaea] p-6 space-y-3">
            <h2 className="font-work text-base font-bold text-black border-b border-[#eaeaea] pb-2">
              Social Links
            </h2>
            {["facebook", "instagram", "twitter", "youtube"].map((net) => (
              <div key={net}>
                <label className="block font-work text-xs font-semibold uppercase text-[#555555] mb-1">
                  {net}
                </label>
                <input
                  type="text"
                  value={settings.socialLinks?.[net] || ""}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      socialLinks: {
                        ...settings.socialLinks,
                        [net]: e.target.value,
                      },
                    })
                  }
                  className="w-full h-9 px-3 text-sm border border-[#dddddd]"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      </form>

      {/* Database Export & Import */}
      <section className="bg-white border border-[#eaeaea] p-6 space-y-4">
        <div className="flex items-center gap-2 border-b border-[#eaeaea] pb-3">
          <Database className="w-5 h-5 text-[#ec3535]" />
          <div>
            <h2 className="font-work text-base font-bold text-black">
              Database Backup, Export &amp; Server Import
            </h2>
            <p className="text-xs text-[#666666]">
              Download your local database as JSON and import it directly on your live server.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/api/admin/export"
            className="inline-flex items-center gap-2 bg-black hover:bg-[#ec3535] text-white font-work text-xs font-semibold uppercase tracking-wider px-5 py-2.5 transition-colors"
          >
            <Download className="w-4 h-4" />
            Export Database (.json)
          </a>

          <label className="inline-flex items-center gap-2 bg-[#f7f7f7] hover:bg-[#eaeaea] border border-[#dddddd] text-black font-work text-xs font-semibold uppercase tracking-wider px-5 py-2.5 cursor-pointer transition-colors">
            <Upload className="w-4 h-4 text-[#ec3535]" />
            {importing ? "Importing..." : "Import Database (.json)"}
            <input
              type="file"
              accept="application/json,.json"
              onChange={handleDbImport}
              className="hidden"
            />
          </label>
        </div>

        {dbMsg && (
          <p className="text-sm font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-4 py-2.5">
            {dbMsg}
          </p>
        )}
        {dbErr && (
          <p className="text-sm font-medium text-[#ec3535] bg-red-50 border border-red-200 px-4 py-2.5">
            {dbErr}
          </p>
        )}
      </section>
    </div>
  );
}
