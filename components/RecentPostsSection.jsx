"use client";

import { useState } from "react";
import Link from "next/link";
import SafeImage from "@/components/SafeImage";
import AutoMove from "@/components/AutoMove";

export default function RecentPostsSection({
  recentArticles = [],
  marketingArticles = [],
}) {
  const [visibleCount, setVisibleCount] = useState(9);

  const leadArticle = recentArticles[0];
  const gridPool = recentArticles.slice(1);
  const visibleGrid = gridPool.slice(0, visibleCount);
  const hasMore = visibleCount < gridPool.length;

  const marketingLead = marketingArticles[0];
  const marketingList = marketingArticles.slice(1, 6);

  return (
    <section className="bg-[#f7f7f7] py-12 border-t border-[#eaeaea]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
        {/* Ruled Section Title */}
        <h2 className="ttm-ruled-title">
          <span className="bg-[#f7f7f7]">
            Recent posts{" "}
            <span className="text-[#ec3535] text-sm uppercase tracking-wider font-semibold align-middle ml-1">
              Latest
            </span>
          </span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 9 Columns: Lead Horizontal + 3x3 Grid */}
          <div className="lg:col-span-9 space-y-8">
            {leadArticle && (
              <article className="bg-white border border-[#eaeaea] grid grid-cols-1 md:grid-cols-12 overflow-hidden group">
                <Link
                  href={`/${leadArticle.slug}`}
                  className="md:col-span-6 relative aspect-[16/10] md:aspect-auto md:h-[320px] overflow-hidden bg-[#eaeaea] block"
                >
                  <SafeImage
                    src={leadArticle.image}
                    mobileSrc={leadArticle.mobileImage}
                    alt={leadArticle.title}
                    className="absolute inset-0 w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-center">
                  <div className="flex items-center gap-3 mb-2.5">
                    <Link
                      href={`/category/${leadArticle.category}`}
                      className="font-work text-[12px] font-semibold uppercase tracking-wide text-[#ec3535] hover:text-black"
                    >
                      {leadArticle.category}
                    </Link>
                    <span className="text-[12px] text-[#777777]">
                      {leadArticle.displayDate}
                    </span>
                  </div>
                  <Link href={`/${leadArticle.slug}`}>
                    <h3 className="font-work text-[22px] sm:text-[26px] font-bold leading-[1.2] text-black group-hover:text-[#ec3535] transition-colors mb-3">
                      {leadArticle.title}
                    </h3>
                  </Link>
                  <p className="text-[14px] text-[#555555] leading-relaxed line-clamp-3 mb-4">
                    {leadArticle.excerpt}
                  </p>
                  <span className="font-work text-[12px] text-[#666666]">
                    By {leadArticle.author || "Editorial Desk"}
                  </span>
                </div>
              </article>
            )}

            {/* 3x3 Grid */}
            <AutoMove axis="x" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleGrid.map((art) => (
                <article
                  key={art.id}
                  className="bg-white border border-[#eaeaea] flex flex-col group"
                >
                  <Link
                    href={`/${art.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#eaeaea] block"
                  >
                    <SafeImage
                      src={art.image}
                      mobileSrc={art.mobileImage}
                      alt={art.title}
                      className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                    />
                  </Link>
                  <div className="p-4 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Link
                        href={`/category/${art.category}`}
                        className="font-work text-[11px] font-semibold uppercase text-[#ec3535] hover:text-black"
                      >
                        {art.category}
                      </Link>
                      <span className="text-[11px] text-[#777777]">
                        {art.displayDate}
                      </span>
                    </div>
                    <Link href={`/${art.slug}`}>
                      <h3 className="font-work text-[15px] font-bold leading-[1.35] text-black group-hover:text-[#ec3535] transition-colors line-clamp-3">
                        {art.title}
                      </h3>
                    </Link>
                  </div>
                </article>
              ))}
            </AutoMove>

            {hasMore && (
              <div className="pt-2 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + 6)}
                  className="inline-flex items-center justify-center px-7 py-2.5 bg-black hover:bg-[#ec3535] text-white font-work text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  Load more posts
                </button>
              </div>
            )}
          </div>

          {/* Right 3 Columns: Marketing Sidebar */}
          <aside className="lg:col-span-3">
            <div className="relative">
              <div className="ml-4 -mb-4 relative z-10">
                <Link href="/category/marketing" className="ttm-ribbon">
                  Marketing
                </Link>
              </div>

              {marketingLead && (
                <Link
                  href={`/${marketingLead.slug}`}
                  className="block relative h-[360px] overflow-hidden bg-[#111111] group"
                >
                  <SafeImage
                    src={marketingLead.image}
                    mobileSrc={marketingLead.mobileImage}
                    alt={marketingLead.title}
                    className="absolute inset-0 w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <span className="inline-block bg-[#ec3535] px-2 py-0.5 font-work text-[10px] font-semibold uppercase tracking-wider mb-2">
                      {marketingLead.category}
                    </span>
                    <h3 className="font-work text-[18px] font-bold leading-[1.2] group-hover:text-[#f8b4b4] transition-colors">
                      {marketingLead.title}
                    </h3>
                    <span className="block text-[11px] text-white/80 mt-2">
                      {marketingLead.displayDate}
                    </span>
                  </div>
                </Link>
              )}
            </div>

            <div className="bg-white border border-[#eaeaea] border-t-0 p-5">
              <AutoMove axis="y" className="space-y-4">
                {marketingList.map((art) => (
                  <div
                    key={art.id}
                    className="pb-3.5 border-b border-[#eaeaea] last:border-b-0 last:pb-0"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <Link
                        href={`/category/${art.category}`}
                        className="font-work text-[11px] font-semibold uppercase text-[#ec3535]"
                      >
                        {art.category}
                      </Link>
                      <span className="text-[11px] text-[#777777]">
                        {art.displayDate}
                      </span>
                    </div>
                    <Link
                      href={`/${art.slug}`}
                      className="block font-work text-[14px] font-semibold leading-snug text-black hover:text-[#ec3535] transition-colors line-clamp-2"
                    >
                      {art.title}
                    </Link>
                  </div>
                ))}
              </AutoMove>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
