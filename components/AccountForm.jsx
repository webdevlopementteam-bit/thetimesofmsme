"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const inputClass =
  "w-full h-11 px-3 text-sm border border-[#dddddd] rounded focus:outline-none focus:border-[#ec3535]";
const labelClass =
  "block font-work text-[13px] font-semibold text-[#333333] mb-1.5";

export default function AccountForm({ mode }) {
  const isRegister = mode === "register";
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch(`/api/account/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      const data = await res.json();
      if (res.ok) {
        router.push("/");
        router.refresh();
        return;
      }
      setError(data.error || "Something went wrong.");
    } catch {
      setError("Network error. Please try again.");
    }
    setLoading(false);
  }

  return (
    <div className="w-full max-w-md mx-auto bg-white border border-[#eaeaea] rounded p-8">
      <h1 className="font-work text-2xl font-bold text-black mb-6">
        {isRegister ? "Create your account" : "Login to your account"}
      </h1>
      <form method="post" onSubmit={handleSubmit} className="space-y-4">
        {isRegister && (
          <div>
            <label htmlFor="name" className={labelClass}>Name</label>
            <input id="name" name="name" required maxLength={80} autoComplete="name" className={inputClass} />
          </div>
        )}
        <div>
          <label htmlFor="email" className={labelClass}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
        </div>
        <div>
          <label htmlFor="password" className={labelClass}>Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={isRegister ? 8 : undefined}
            autoComplete={isRegister ? "new-password" : "current-password"}
            className={inputClass}
          />
          {isRegister && (
            <p className="text-xs text-[#666666] mt-1.5">At least 8 characters</p>
          )}
        </div>
        {error && (
          <p role="alert" className="text-sm text-[#c62222] bg-red-50 border border-red-200 px-3 py-2">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-11 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-sm font-semibold rounded transition-colors disabled:opacity-60"
        >
          {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
        </button>
      </form>
      <p className="text-sm text-[#555555] mt-5">
        {isRegister ? "Already have an account? " : "New here? "}
        <Link href={isRegister ? "/login" : "/register"} className="font-semibold text-[#ec3535] hover:underline">
          {isRegister ? "Login" : "Register"}
        </Link>
      </p>
    </div>
  );
}
