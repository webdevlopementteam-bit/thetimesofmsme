"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";

export default function AccountMenu() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState(null);
  const ref = useRef(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/account")
      .then((res) => res.json())
      .then((data) => setUser(data.user || null))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  async function logout() {
    const res = await fetch("/api/account/logout", { method: "POST" });
    if (!res.ok) return;
    setUser(null);
    setOpen(false);
    router.refresh();
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label="My account"
        className="flex items-center gap-2.5 font-work text-[14px] font-medium text-black hover:text-[#ec3535] transition-colors"
      >
        <User className="w-6 h-6" />
        <span className="hidden lg:inline">My account</span>
      </button>

      <div
        className={`${open ? "" : "hidden"} absolute top-full right-0 translate-x-1/3 lg:translate-x-0 mt-4 w-[212px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.2)] z-[60] font-work text-[14px] font-medium text-black`}
      >
        {user ? (
          <div key="user">
            <div className="px-5 py-3 border-b border-[#eaeaea] notranslate">
              <p className="truncate font-semibold">{user.name}</p>
              <p className="truncate text-xs text-[#666666]">{user.email}</p>
            </div>
            <div className="px-5 py-4">
              <button
                type="button"
                onClick={logout}
                className="bg-[#ec3535] hover:bg-[#f43f3f] text-white rounded px-3.5 py-1.5"
              >
                Logout
              </button>
            </div>
          </div>
        ) : (
          <div key="guest">
            <p className="px-5 py-3 border-b border-[#eaeaea]">
              Get into your account.
            </p>
            <div className="flex items-center gap-3 px-5 py-4">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="bg-[#ec3535] hover:bg-[#f43f3f] text-white rounded px-3.5 py-1.5"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="hover:text-[#ec3535]"
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
