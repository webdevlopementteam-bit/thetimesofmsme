"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, X, User, ArrowRight } from "lucide-react";
import SafeImage from "@/components/SafeImage";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import AccountMenu from "@/components/AccountMenu";

export default function SiteHeader({
  settings,
  categories = [],
  allArticles = [],
  businessPreviewArticles = [],
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hoveredSlug, setHoveredSlug] = useState(null);
  const [activeSubFilter, setActiveSubFilter] = useState("all");
  const [logoFailed, setLogoFailed] = useState(false);
  const router = useRouter();

  const navCategories = [...categories]
    .filter((c) => c.showInNav)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  const articlePool =
    allArticles.length > 0 ? allArticles : businessPreviewArticles;

  const hoveredCat = hoveredSlug
    ? navCategories.find((c) => c.slug === hoveredSlug)
    : null;

  function getMegaPosts(cat) {
    if (!cat) return [];
    const catPosts = articlePool.filter(
      (a) =>
        a.category === cat.slug ||
        a.subcategory === cat.slug ||
        (a.categories || []).includes(cat.slug)
    );
    if (activeSubFilter !== "all") {
      const subPosts = catPosts.filter(
        (a) => a.subcategory === activeSubFilter
      );
      if (subPosts.length > 0) return subPosts.slice(0, 4);
    }
    if (catPosts.length >= 4) return catPosts.slice(0, 4);
    // Fill remaining slots cleanly if a new/smaller category has <4 posts
    const usedIds = new Set(catPosts.map((a) => a.id));
    const extras = articlePool.filter((a) => !usedIds.has(a.id));
    return [...catPosts, ...extras].slice(0, 4);
  }

  const megaPosts = getMegaPosts(hoveredCat);

  function handleSearchSubmit(e) {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearchOpen(false);
    setDrawerOpen(false);
    router.push(`/search?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <>
      <header className="bg-white border-b border-[#eaeaea] sticky top-0 z-40">
        {/* Top Utility & Masthead Row */}
        <div className="px-4 sm:px-8">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center h-[72px] md:h-[92px] lg:h-[124px] gap-3">
            {/* Left: Menu + Search + Language */}
            <div className="flex items-center gap-3 sm:gap-5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="flex items-center gap-2 font-work text-[14px] font-semibold uppercase text-[#ec3535] hover:text-black transition-colors"
                aria-label="Open menu"
              >
                <span className="hidden sm:inline">Menu</span>
                <Menu className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => setSearchOpen((s) => !s)}
                className="flex items-center gap-2.5 font-work text-[14px] font-semibold text-black hover:text-[#ec3535] transition-colors"
                aria-label="Search"
              >
                <span className="hidden lg:inline">Search</span>
                <Search className="w-[18px] h-[18px]" />
              </button>

              {/* On phones the switcher is in the menu drawer */}
              <div className="hidden md:block lg:ml-9">
                <LanguageSwitcher />
              </div>
            </div>

            {/* Center: Logo */}
            <div className="flex justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center group"
              >
                {settings?.logoUrl && !logoFailed ? (
                  <img
                    src={settings.logoUrl}
                    alt={settings.siteName || "The Times of MSME"}
                    onError={() => setLogoFailed(true)}
                    className="h-10 sm:h-14 md:h-[66px] lg:h-[108px] w-auto max-w-[240px] sm:max-w-[300px] object-contain"
                  />
                ) : (
                  <span className="font-serif-editorial text-2xl sm:text-3xl font-bold tracking-tight text-black">
                    THE TIMES OF <span className="text-[#ec3535]">MSME</span>
                  </span>
                )}
              </Link>
            </div>

            {/* Right: Account + Subscribe */}
            <div className="flex items-center justify-end gap-2.5 sm:gap-7">
              <AccountMenu />
              <Link
                href="/plans"
                className="inline-flex items-center justify-center bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work font-semibold uppercase tracking-wide rounded-[3px] text-[11px] sm:text-[13px] px-2 sm:px-3 py-1.5 transition-colors"
              >
                Subscribe
              </Link>
            </div>
          </div>
        </div>

        {/* Navigation Menu Row (Desktop) */}
        <nav
          className="hidden lg:block border-t border-[#eaeaea] bg-white relative"
          onMouseLeave={() => setHoveredSlug(null)}
        >
          <div className="max-w-[1400px] mx-auto px-6">
            <ul className="flex items-center justify-center gap-1 h-12">
              {navCategories.map((cat) => {
                const isActive = hoveredSlug === cat.slug;
                return (
                  <li
                    key={cat.id}
                    onMouseEnter={() => {
                      setHoveredSlug(cat.slug);
                      setActiveSubFilter("all");
                    }}
                    className="relative h-full flex items-center"
                  >
                    <Link
                      href={`/category/${cat.slug}`}
                      onClick={() => setHoveredSlug(null)}
                      className={`inline-flex items-center gap-1 px-3.5 h-full font-work text-[14px] font-semibold border-b-2 transition-colors ${
                        isActive
                          ? "text-[#ec3535] border-[#ec3535]"
                          : "text-black border-transparent hover:text-[#ec3535]"
                      }`}
                    >
                      <span>{cat.name}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Universal Category Mega Menu */}
          {hoveredCat && (
            <div className="absolute left-0 right-0 top-full bg-white border-t border-b border-[#eaeaea] shadow-lg z-50">
              <div className="max-w-[1400px] mx-auto px-6 py-6">
                <div className="flex items-center justify-between gap-4 border-b border-[#eaeaea] pb-3 mb-5">
                  <div className="flex items-center flex-wrap gap-5">
                    {(hoveredCat.subcategories || []).length > 0 ? (
                      <>
                        <button
                          type="button"
                          onMouseEnter={() => setActiveSubFilter("all")}
                          onClick={() => {
                            setHoveredSlug(null);
                            router.push(`/category/${hoveredCat.slug}`);
                          }}
                          className={`font-work text-[12px] uppercase font-bold tracking-wide transition-colors ${
                            activeSubFilter === "all"
                              ? "text-[#ec3535]"
                              : "text-black hover:text-[#ec3535]"
                          }`}
                        >
                          All {hoveredCat.name}
                        </button>
                        {hoveredCat.subcategories.map((sub) => (
                          <Link
                            key={sub.slug}
                            href={`/category/${sub.slug}`}
                            onMouseEnter={() => setActiveSubFilter(sub.slug)}
                            onClick={() => setHoveredSlug(null)}
                            className={`font-work text-[12px] uppercase font-bold tracking-wide transition-colors ${
                              activeSubFilter === sub.slug
                                ? "text-[#ec3535]"
                                : "text-black hover:text-[#ec3535]"
                            }`}
                          >
                            {sub.name}
                          </Link>
                        ))}
                      </>
                    ) : (
                      <span className="font-work text-[13px] uppercase font-bold tracking-wide text-[#ec3535]">
                        Latest in {hoveredCat.name}
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/category/${hoveredCat.slug}`}
                    onClick={() => setHoveredSlug(null)}
                    className="inline-flex items-center gap-1 font-work text-[12px] font-semibold uppercase tracking-wide text-black hover:text-[#ec3535] transition-colors shrink-0"
                  >
                    <span>View All {hoveredCat.name}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

                <div className="grid grid-cols-4 gap-6">
                  {megaPosts.map((art) => (
                    <Link
                      key={art.id}
                      href={`/${art.slug}`}
                      onClick={() => setHoveredSlug(null)}
                      className="group block"
                    >
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#f2f2f2] mb-2.5">
                        <SafeImage
                          src={art.image}
                          mobileSrc={art.mobileImage}
                          alt={art.title}
                          className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <h4 className="font-work text-[13.5px] font-semibold leading-snug text-black group-hover:text-[#ec3535] transition-colors line-clamp-2">
                        {art.title}
                      </h4>
                      <span className="block text-[11px] text-[#777777] mt-1">
                        {art.displayDate}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </nav>

        {/* Expandable Search Bar */}
        {searchOpen && (
          <div className="border-t-2 border-[#ec3535] bg-white shadow-md">
            <div className="max-w-[760px] mx-auto px-4 py-4">
              <form onSubmit={handleSearchSubmit} className="flex">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search MSME news, policies, finance, startups..."
                  autoFocus
                  className="flex-1 h-10 px-3.5 text-sm border border-[#e1e1e1] text-black focus:outline-none focus:border-[#ec3535]"
                />
                <button
                  type="submit"
                  className="h-10 px-5 bg-[#222222] hover:bg-[#ec3535] text-white font-work text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Search
                </button>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="h-10 px-3 text-[#666666] hover:text-black"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Slide-out Menu Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/75 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 w-full max-w-[360px] bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#eaeaea]">
              <span className="font-work text-sm font-bold uppercase tracking-wider text-black">
                Navigation
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 text-[#555555] hover:text-[#ec3535]"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6 flex-1">
              <form onSubmit={handleSearchSubmit} className="flex">
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles..."
                  className="flex-1 h-9 px-3 text-sm border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
                />
                <button
                  type="submit"
                  className="h-9 px-3.5 bg-[#222222] hover:bg-[#ec3535] text-white font-work text-xs font-semibold uppercase"
                >
                  Go
                </button>
              </form>

              <div>
                <h4 className="font-work text-xs font-bold uppercase tracking-wider text-[#888888] mb-2">
                  Language
                </h4>
                <LanguageSwitcher fullWidth />
              </div>

              {/* Categories */}
              <div>
                <h4 className="font-work text-xs font-bold uppercase tracking-wider text-[#888888] mb-3">
                  Sections
                </h4>
                <ul className="divide-y divide-[#f0f0f0]">
                  {navCategories.map((cat) => (
                    <li key={cat.id}>
                      <Link
                        href={`/category/${cat.slug}`}
                        onClick={() => setDrawerOpen(false)}
                        className="block py-2.5 font-work text-[15px] font-semibold text-black hover:text-[#ec3535]"
                      >
                        {cat.name}
                      </Link>
                      {(cat.subcategories || []).length > 0 && (
                        <ul className="pl-4 pb-2 space-y-1.5">
                          {cat.subcategories.map((sub) => (
                            <li key={sub.slug}>
                              <Link
                                href={`/category/${sub.slug}`}
                                onClick={() => setDrawerOpen(false)}
                                className="block text-[13px] text-[#555555] hover:text-[#ec3535]"
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Company Links */}
              <div>
                <h4 className="font-work text-xs font-bold uppercase tracking-wider text-[#888888] mb-3">
                  Company
                </h4>
                <ul className="space-y-2 font-work text-sm font-medium text-[#333333]">
                  <li>
                    <Link
                      href="/about"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-[#ec3535]"
                    >
                      About
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-[#ec3535]"
                    >
                      Contact us
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/plans"
                      onClick={() => setDrawerOpen(false)}
                      className="hover:text-[#ec3535]"
                    >
                      Subscription Plans
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/login"
                      onClick={() => setDrawerOpen(false)}
                      className="inline-flex items-center gap-1.5 text-[#ec3535] font-semibold"
                    >
                      <User className="w-4 h-4" />
                      My account
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Magazine Promo Block */}
              <div className="bg-[#f7f7f7] border border-[#eaeaea] p-4">
                <p className="font-work text-xs font-bold uppercase tracking-wider text-black mb-2">
                  {settings?.magazinePromoTitle || "The Times of MSME PRO"}
                </p>
                {settings?.magazinePromoImage && (
                  <div className="relative aspect-[16/10] overflow-hidden mb-3 bg-white">
                    <SafeImage
                      src={settings.magazinePromoImage}
                      alt="Magazine PRO"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}
                <Link
                  href="/plans"
                  onClick={() => setDrawerOpen(false)}
                  className="block text-center bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider py-2.5"
                >
                  Subscribe Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
