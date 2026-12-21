import Link from "next/link";
import { readDb, getPublishedArticles } from "@/lib/db";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ArticleSidebar from "@/components/ArticleSidebar";
import SafeImage from "@/components/SafeImage";

export const dynamic = "force-dynamic";

export default async function SearchPage({ searchParams }) {
  const sp = await searchParams;
  const q = (sp?.q || "").trim();
  const db = await readDb();
  const allPublished = await getPublishedArticles();
  const businessPreview = allPublished.filter((a) => a.category === "business");

  const needle = q.toLowerCase();
  const textById = new Map(
    db.articles.map((a) => [
      a.id,
      (a.content || "").replace(/<[^>]+>/g, " ").toLowerCase(),
    ])
  );
  const results = needle
    ? allPublished.filter(
        (a) =>
          a.title.toLowerCase().includes(needle) ||
          (a.excerpt || "").toLowerCase().includes(needle) ||
          (a.category || "").toLowerCase().includes(needle) ||
          (textById.get(a.id) || "").includes(needle)
      )
    : allPublished.slice(0, 12);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader
        settings={db.settings}
        categories={db.categories}
        allArticles={allPublished}
      />

      <main className="flex-1 py-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          <div className="bg-[#f7f7f7] border border-[#eaeaea] p-6 sm:p-8 mb-8">
            <h1 className="font-work text-[28px] sm:text-[34px] font-bold text-black mb-4">
              {q ? `Search results for "${q}"` : "Search Articles"}
            </h1>
            <form action="/search" method="GET" className="flex max-w-xl">
              <input
                type="text"
                name="q"
                defaultValue={q}
                placeholder="Search MSME news, policies, finance, marketing..."
                className="flex-1 h-11 px-4 text-sm bg-white border border-[#dddddd] focus:outline-none focus:border-[#ec3535]"
              />
              <button
                type="submit"
                className="h-11 px-6 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider"
              >
                Search
              </button>
            </form>
            <p className="text-xs text-[#666666] mt-3 font-work">
              Showing {results.length} matching{" "}
              {results.length === 1 ? "article" : "articles"}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 space-y-6">
              {results.length === 0 ? (
                <div className="border border-[#eaeaea] p-8 text-center">
                  <p className="font-work text-base font-semibold text-black mb-2">
                    No articles matched &ldquo;{q}&rdquo;
                  </p>
                  <p className="text-sm text-[#666666]">
                    Try another keyword such as MSME, DPIIT, Startup, Budget, or AI.
                  </p>
                </div>
              ) : (
                results.map((art) => (
                  <article
                    key={art.id}
                    className="border border-[#eaeaea] p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-5 group bg-white"
                  >
                    <Link
                      href={`/${art.slug}`}
                      className="sm:col-span-4 aspect-[16/10] overflow-hidden bg-[#f7f7f7] block"
                    >
                      <SafeImage
                        src={art.image}
                        mobileSrc={art.mobileImage}
                        alt={art.title}
                        className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
                    <div className="sm:col-span-8 flex flex-col justify-center">
                      <div className="flex items-center gap-2 mb-1.5">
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
                      <Link href={`/${art.slug}`}>
                        <h2 className="font-work text-[18px] font-bold leading-snug text-black group-hover:text-[#ec3535] transition-colors mb-2">
                          {art.title}
                        </h2>
                      </Link>
                      <p className="text-[13.5px] text-[#555555] line-clamp-2">
                        {art.excerpt}
                      </p>
                    </div>
                  </article>
                ))
              )}
            </div>

            <div className="lg:col-span-4">
              <ArticleSidebar
                popularArticles={allPublished.filter((a) => a.isPopular)}
                categories={db.categories}
              />
            </div>
          </div>
        </div>
      </main>

      <SiteFooter
        settings={db.settings}
        categories={db.categories}
        latestArticles={allPublished.slice(0, 3)}
      />
    </div>
  );
}
