"use client";

import { useState } from "react";

export default function SubscribeBox({
  variant = "sidebar",
  title = "Subscribe",
  description = "Stay ahead with MSME policy updates, business insights, and curated top stories delivered straight to your inbox.",
}) {
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!email.trim()) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }
    if (!agreed) {
      setStatus("error");
      setMessage("Please accept the privacy policy to subscribe.");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Could not subscribe. Try again.");
      } else {
        setStatus("success");
        setMessage(data.message || "Thank you for subscribing!");
        setEmail("");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  const isSidebar = variant === "sidebar";

  return (
    <div
      className={
        isSidebar
          ? "bg-[#f7f7f7] border border-[#eaeaea] p-6"
          : "w-full"
      }
    >
      <h3 className="font-work text-[24px] font-bold tracking-[-1px] leading-none text-black mb-3">
        {title}
      </h3>
      {isSidebar && (
        <p className="text-[13px] text-[#555555] leading-relaxed mb-4">
          {description}
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-2.5">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email address"
          className="w-full h-10 px-3 text-[13px] bg-white border border-[#dddddd] text-black placeholder-[#888888] focus:outline-none focus:border-[#ec3535]"
          required
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="w-full h-10 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work font-semibold text-[13px] uppercase tracking-wider transition-colors disabled:opacity-60"
        >
          {status === "loading" ? "Subscribing..." : "I want in"}
        </button>
        <label className="flex items-start gap-2 text-[11.5px] text-[#666666] cursor-pointer pt-1 select-none">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-0.5 accent-[#ec3535]"
          />
          <span>I agree to receive news &amp; updates from The Times of MSME.</span>
        </label>
        {message && (
          <p
            className={`text-xs font-medium pt-1 ${
              status === "success" ? "text-emerald-700" : "text-[#ec3535]"
            }`}
          >
            {message}
          </p>
        )}
      </form>
    </div>
  );
}
