"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Failed to send message.");
      } else {
        setStatus("success");
        setFeedback("Your message has been sent to our editorial team!");
        setForm({ name: "", email: "", subject: "", message: "" });
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white border border-[#eaeaea] p-6 sm:p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1.5">
            Your Name
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Full name"
            className="w-full h-10 px-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
          />
        </div>
        <div>
          <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="w-full h-10 px-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
          />
        </div>
      </div>
      <div>
        <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1.5">
          Subject
        </label>
        <input
          type="text"
          required
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          placeholder="Press release, sponsorship, or editorial inquiry"
          className="w-full h-10 px-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
        />
      </div>
      <div>
        <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1.5">
          Message
        </label>
        <textarea
          rows={5}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Write your message..."
          className="w-full p-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider px-7 py-3 transition-colors disabled:opacity-60"
      >
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
      {feedback && (
        <p
          className={`text-sm font-medium ${
            status === "success" ? "text-emerald-700" : "text-[#ec3535]"
          }`}
        >
          {feedback}
        </p>
      )}
    </form>
  );
}
