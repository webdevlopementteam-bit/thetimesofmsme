"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function TopTickerStrip({ articles = [] }) {
  const [page, setPage] = useState(0);
  const perPage = 4;
  const maxPage = Math.max(0, Math.ceil(articles.length / perPage) - 1);
  const visible = articles.slice(page * perPage, page * perPage + perPage);

  if (!articles.length) return null;

  return (
    <section className="bg-[#f7f7f7] border-b border-[#eaeaea]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4 relative">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPage((p) => (p <= 0 ? maxPage : p - 1))}
            aria-label="Previous stories"
            className="hidden md:flex shrink-0 w-7 h-7 items-center justify-center bg-black/80 hover:bg-[#ec3535] text-white transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#e5e5e5] flex-1">
            {visible.map((art) => (
              <div key={art.id} className="px-0 sm:px-4 py-2 sm:py-0 first:pl-0">
                <Link
                  href={`/${art.slug}`}
                  className="group block"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-work text-[11px] font-semibold uppercase tracking-tight text-[#ec3535]">
                      {art.category}
                    </span>
                    <span className="text-[11px] text-[#777777]">
                      {art.displayDate}
                    </span>
                  </div>
                  <h3 className="font-work text-[13.5px] font-semibold leading-[1.35] text-black group-hover:text-[#f43f3f] transition-colors line-clamp-2">
                    {art.title}
                  </h3>
                </Link>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPage((p) => (p >= maxPage ? 0 : p + 1))}
            aria-label="Next stories"
            className="hidden md:flex shrink-0 w-7 h-7 items-center justify-center bg-black/80 hover:bg-[#ec3535] text-white transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
