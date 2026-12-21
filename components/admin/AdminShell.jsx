"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Newspaper,
  PlusCircle,
  FolderTree,
  Image as ImageIcon,
  Mail,
  Settings,
  ExternalLink,
  LogOut,
  Menu,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/articles", label: "All Articles", icon: Newspaper },
  { href: "/admin/articles/new", label: "New Article", icon: PlusCircle },
  { href: "/admin/categories", label: "Categories", icon: FolderTree },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon },
  { href: "/admin/subscribers", label: "Subscribers & Inbox", icon: Mail },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
];

export default function AdminShell({ adminEmail, children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#111111] text-white">
      <div className="px-5 py-5 border-b border-white/10">
        <Link href="/admin" className="block">
          <span className="font-serif-editorial text-lg font-bold tracking-tight text-white">
            THE TIMES OF <span className="text-[#ec3535]">MSME</span>
          </span>
          <span className="block font-work text-[10px] uppercase tracking-[0.2em] text-white/50 mt-0.5">
            CMS Admin Panel
          </span>
        </Link>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : item.href === "/admin/articles"
                ? pathname === "/admin/articles" ||
                  (pathname.startsWith("/admin/articles/") &&
                    pathname !== "/admin/articles/new")
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 text-sm font-work font-medium transition-colors ${
                active
                  ? "bg-[#ec3535] text-white"
                  : "text-white/75 hover:text-white hover:bg-white/10"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/10 space-y-2">
        <div className="px-2 pb-2 text-xs text-white/50 truncate">
          Signed in as <span className="text-white/80">{adminEmail}</span>
        </div>
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-center gap-2 w-full py-2 text-xs font-work font-semibold uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white transition-colors"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          View Live Site
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="flex items-center justify-center gap-2 w-full py-2 text-xs font-work font-semibold uppercase tracking-wider border border-white/20 hover:bg-[#ec3535] hover:border-[#ec3535] text-white transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f7f7f7] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-64 h-full">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-3 text-white/80 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Main Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="lg:hidden bg-white border-b border-[#eaeaea] px-4 h-14 flex items-center justify-between sticky top-0 z-30">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 font-work text-sm font-semibold text-black"
          >
            <Menu className="w-5 h-5" />
            <span>Admin Menu</span>
          </button>
          <Link
            href="/"
            className="font-work text-xs font-semibold text-[#ec3535] uppercase"
          >
            Live Site →
          </Link>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
