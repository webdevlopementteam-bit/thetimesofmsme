"use client";

import { useState } from "react";
import { Trash2, Download, CheckCircle } from "lucide-react";

export default function SubscribersManager({
  initialSubscribers = [],
  initialMessages = [],
}) {
  const [subscribers, setSubscribers] = useState(initialSubscribers);
  const [messages, setMessages] = useState(initialMessages);

  async function deleteSub(id) {
    const res = await fetch(`/api/admin/subscribers?type=sub&id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setSubscribers((prev) => prev.filter((s) => s.id !== id));
    }
  }

  async function deleteMsg(id) {
    const res = await fetch(`/api/admin/subscribers?type=message&id=${id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setMessages((prev) => prev.filter((m) => m.id !== id));
    }
  }

  async function markRead(id) {
    const res = await fetch("/api/admin/subscribers", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: "read" }),
    });
    if (res.ok) {
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: "read" } : m))
      );
    }
  }

  function exportCsv() {
    const rows = [
      ["Email", "Plan", "Subscribed At"],
      ...subscribers.map((s) => [s.email, s.plan || "Newsletter", s.createdAt]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ttm-subscribers.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-work text-2xl font-bold text-black">
          Subscribers &amp; Contact Inbox
        </h1>
        <p className="text-xs text-[#666666] mt-1">
          Manage newsletter leads and reader inquiries from the public site.
        </p>
      </div>

      {/* Newsletter Subscribers */}
      <section className="bg-white border border-[#eaeaea]">
        <div className="px-6 py-4 border-b border-[#eaeaea] flex items-center justify-between">
          <h2 className="font-work text-lg font-bold text-black">
            Newsletter Subscribers ({subscribers.length})
          </h2>
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-black hover:bg-[#ec3535] text-white font-work text-xs font-semibold uppercase transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Export CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#fafafa] border-b border-[#eaeaea] font-work text-xs uppercase text-[#666666]">
              <tr>
                <th className="px-6 py-3">Email</th>
                <th className="px-4 py-3">Plan</th>
                <th className="px-4 py-3">Joined</th>
                <th className="px-6 py-3 text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f0]">
              {subscribers.map((s) => (
                <tr key={s.id}>
                  <td className="px-6 py-3 font-medium text-black">
                    {s.email}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#555555]">
                    {s.plan || "Newsletter"}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#777777]">
                    {new Date(s.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => deleteSub(s.id)}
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
      </section>

      {/* Contact Messages */}
      <section className="bg-white border border-[#eaeaea]">
        <div className="px-6 py-4 border-b border-[#eaeaea]">
          <h2 className="font-work text-lg font-bold text-black">
            Contact Messages ({messages.length})
          </h2>
        </div>

        <div className="divide-y divide-[#f0f0f0]">
          {messages.length === 0 ? (
            <p className="p-6 text-sm text-[#666666]">No contact messages yet.</p>
          ) : (
            messages.map((m) => (
              <div key={m.id} className="p-6 flex flex-col sm:flex-row justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-work font-bold text-black">
                      {m.subject}
                    </span>
                    {m.status === "unread" && (
                      <span className="px-2 py-0.5 text-[10px] font-work font-bold uppercase bg-[#ec3535] text-white">
                        Unread
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#666666]">
                    From: <strong>{m.name}</strong> ({m.email}) •{" "}
                    {new Date(m.createdAt).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-[#333333] pt-2">{m.message}</p>
                </div>
                <div className="flex items-start gap-2 shrink-0">
                  {m.status === "unread" && (
                    <button
                      type="button"
                      onClick={() => markRead(m.id)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-work font-semibold bg-[#f7f7f7] hover:bg-emerald-600 hover:text-white border border-[#dddddd] transition-colors"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Mark Read
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => deleteMsg(m.id)}
                    className="p-1.5 text-[#888888] hover:text-[#ec3535]"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
}
