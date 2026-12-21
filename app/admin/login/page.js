"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowLeft } from "lucide-react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f7f7] flex flex-col justify-center items-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <Link href="/" className="inline-block mb-3">
            <span className="font-serif-editorial text-2xl font-bold text-black">
              THE TIMES OF <span className="text-[#ec3535]">MSME</span>
            </span>
          </Link>
          <p className="font-work text-xs uppercase tracking-widest text-[#666666] font-semibold">
            Editorial Admin Panel
          </p>
        </div>

        <div className="bg-white border border-[#eaeaea] shadow-sm p-8">
          <div className="flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 bg-[#ec3535] text-white flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <div>
              <h1 className="font-work text-xl font-bold text-black">
                Sign in to CMS
              </h1>
              <p className="text-xs text-[#666666]">
                Manage articles, categories, and site settings
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1.5">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 px-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
              />
            </div>

            <div>
              <label className="block font-work text-xs font-semibold uppercase text-[#444444] mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full h-10 px-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
              />
            </div>

            {error && (
              <p className="text-xs font-medium text-[#ec3535] bg-red-50 border border-red-200 px-3 py-2">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-10 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider transition-colors disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>
        </div>

        <div className="text-center mt-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-work text-xs font-semibold text-[#555555] hover:text-[#ec3535]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Live Website
          </Link>
        </div>
      </div>
    </div>
  );
}
