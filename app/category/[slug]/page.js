import Link from "next/link";
import { notFound } from "next/navigation";
import {
  readDb,
  getArticlesByCategory,
  getCategoryBySlug,
  getPublishedArticles,
} from "@/lib/db";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ArticleSidebar from "@/components/ArticleSidebar";
import SafeImage from "@/components/SafeImage";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = await getCategoryBySlug(slug);
  if (!cat) return { title: "Category - The Times of MSME" };
  return {
    title: `${cat.name} - The Times of MSME`,
    description: cat.description || `Latest ${cat.name} news and insights.`,
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const db = await readDb();
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const allPublished = await getPublishedArticles();
  const businessPreview = allPublished.filter((a) => a.category === "business");
  const articles = await getArticlesByCategory(slug);
  const lead = articles[0];
  const rest = articles.slice(1);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader
        settings={db.settings}
        categories={db.categories}
        allArticles={allPublished}
      />

      <main className="flex-1">
        {/* Category Header Banner */}
        <section className="bg-[#f7f7f7] border-b border-[#eaeaea] py-8">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-2 text-xs font-work text-[#666666] mb-2">
              <Link href="/" className="hover:text-[#ec3535]">
                Home
              </Link>
              <span>/</span>
              {category.parent && (
                <>
                  <Link
                    href={`/category/${category.parent.slug}`}
                    className="hover:text-[#ec3535]"
                  >
                    {category.parent.name}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#ec3535] font-semibold">
                {category.name}
              </span>
            </div>
            <h1 className="font-work text-[34px] sm:text-[42px] font-bold tracking-[-1px] text-black leading-tight">
              {category.name}
            </h1>
            {category.description && (
              <p className="text-[14.5px] text-[#555555] max-w-2xl mt-2">
                {category.description}
              </p>
            )}
            {(category.subcategories || []).length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {category.subcategories.map((sub) => (
                  <Link
                    key={sub.slug}
                    href={`/category/${sub.slug}`}
                    className="font-work text-xs font-semibold px-3 py-1.5 bg-white border border-[#dddddd] hover:border-[#ec3535] hover:text-[#ec3535] transition-colors"
                  >
                    {sub.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Archive Content + Sidebar */}
        <section className="py-10">
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-8">
                {articles.length === 0 ? (
                  <div className="bg-[#f7f7f7] border border-[#eaeaea] p-10 text-center">
                    <p className="font-work text-lg font-semibold text-black mb-2">
                      No published articles in this category yet.
                    </p>
                    <p className="text-sm text-[#666666] mb-4">
                      New {category.name} stories will appear here soon.
                    </p>
                    <Link
                      href="/"
                      className="inline-block bg-[#ec3535] text-white font-work text-xs font-semibold uppercase px-5 py-2.5"
                    >
                      Browse Latest News
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {lead && (
                      <article className="group border border-[#eaeaea] overflow-hidden bg-white">
                        <Link
                          href={`/${lead.slug}`}
                          className="aspect-[16/9] overflow-hidden bg-[#f7f7f7] block"
                        >
                          <SafeImage
                            src={lead.image}
                            mobileSrc={lead.mobileImage}
                            alt={lead.title}
                            className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                          />
                        </Link>
                        <div className="p-6">
                          <div className="flex items-center gap-3 mb-2">
                            <span className="font-work text-xs font-semibold uppercase text-[#ec3535]">
                              {lead.category}
                            </span>
                            <span className="text-xs text-[#777777]">
                              {lead.displayDate}
                            </span>
                          </div>
                          <Link href={`/${lead.slug}`}>
                            <h2 className="font-work text-[24px] sm:text-[28px] font-bold leading-tight text-black group-hover:text-[#ec3535] transition-colors mb-3">
                              {lead.title}
                            </h2>
                          </Link>
                          <p className="text-[14.5px] text-[#555555] leading-relaxed">
                            {lead.excerpt}
                          </p>
                        </div>
                      </article>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      {rest.map((art) => (
                        <article
                          key={art.id}
                          className="border border-[#eaeaea] bg-white flex flex-col group"
                        >
                          <Link
                            href={`/${art.slug}`}
                            className="aspect-[16/10] overflow-hidden bg-[#f7f7f7] block"
                          >
                            <SafeImage
                              src={art.image}
                              mobileSrc={art.mobileImage}
                              alt={art.title}
                              className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                            />
                          </Link>
                          <div className="p-5 flex-1 flex flex-col">
                            <div className="flex items-center gap-2 mb-1.5">
                              <span className="font-work text-[11px] font-semibold uppercase text-[#ec3535]">
                                {art.category}
                              </span>
                              <span className="text-[11px] text-[#777777]">
                                {art.displayDate}
                              </span>
                            </div>
                            <Link href={`/${art.slug}`}>
                              <h3 className="font-work text-[17px] font-bold leading-snug text-black group-hover:text-[#ec3535] transition-colors mb-2 line-clamp-2">
                                {art.title}
                              </h3>
                            </Link>
                            <p className="text-[13px] text-[#666666] line-clamp-2">
                              {art.excerpt}
                            </p>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 lg:sticky lg:top-32">
                <ArticleSidebar
                  popularArticles={allPublished.filter((a) => a.isPopular)}
                  categories={db.categories}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        settings={db.settings}
        categories={db.categories}
        latestArticles={allPublished.slice(0, 3)}
      />
    </div>
  );
}
