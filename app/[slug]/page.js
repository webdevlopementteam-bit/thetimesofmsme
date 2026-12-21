import crypto from "crypto";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  readDb,
  getArticleBySlug,
  getPublishedArticles,
  getCategoryName,
} from "@/lib/db";
import { SITE_URL } from "@/lib/site";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ArticleSidebar from "@/components/ArticleSidebar";
import SafeImage from "@/components/SafeImage";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(decodeURIComponent(slug));
  if (!article || article.status !== "published") {
    return { title: "Article Not Found - The Times of MSME" };
  }

  const url = `${SITE_URL}/${encodeURIComponent(article.slug)}/`;
  // Changes with the picture, so apps fetch the new one after an edit
  const version = crypto
    .createHash("sha1")
    .update(article.image || article.mobileImage || "")
    .digest("hex")
    .slice(0, 8);
  const image = {
    url: `${SITE_URL}/share-image/${encodeURIComponent(article.slug)}?v=${version}`,
    width: 1200,
    height: 630,
    type: "image/jpeg",
    alt: article.title,
  };

  return {
    title: `${article.title} - The Times of MSME`,
    description: article.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      siteName: "The Times of MSME",
      title: article.title,
      description: article.excerpt,
      url,
      publishedTime: article.publishedAt,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      images: [image],
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const db = await readDb();
  const article = await getArticleBySlug(decodedSlug);

  if (!article || article.status !== "published") {
    notFound();
  }

  const allPublished = await getPublishedArticles();
  const related = allPublished
    .filter((a) => a.id !== article.id && a.category === article.category)
    .slice(0, 4);
  const fallbackRelated =
    related.length >= 3
      ? related
      : [
          ...related,
          ...allPublished.filter(
            (a) => a.id !== article.id && !related.some((r) => r.id === a.id)
          ),
        ].slice(0, 4);

  const categoryName = getCategoryName(article.category, db.categories);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader
        settings={db.settings}
        categories={db.categories}
        allArticles={allPublished}
      />

      <main className="flex-1 py-8 sm:py-10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs font-work text-[#666666] mb-5">
            <Link href="/" className="hover:text-[#ec3535]">
              Home
            </Link>
            <span>/</span>
            <Link
              href={`/category/${article.category}`}
              className="text-[#ec3535] font-semibold uppercase"
            >
              {categoryName}
            </Link>
            <span>/</span>
            <span className="text-[#333333] line-clamp-1">{article.title}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Article Content */}
            <article className="lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <Link
                  href={`/category/${article.category}`}
                  className="inline-block bg-[#ec3535] text-white font-work text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1"
                >
                  {categoryName}
                </Link>
                {article.isBreaking && (
                  <span className="inline-block bg-black text-white font-work text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1">
                    Breaking
                  </span>
                )}
                {article.isExclusive && (
                  <span className="inline-block border border-[#ec3535] text-[#ec3535] font-work text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1">
                    Exclusive
                  </span>
                )}
              </div>

              <h1 className="font-work text-[28px] sm:text-[36px] lg:text-[40px] font-bold leading-[1.15] tracking-tight text-black mb-4">
                {article.title}
              </h1>

              {article.excerpt && (
                <p className="font-serif-editorial text-[18px] text-[#444444] leading-relaxed mb-5">
                  {article.excerpt}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 py-3.5 border-y border-[#eaeaea] mb-6 text-xs font-work text-[#555555]">
                <div className="flex items-center gap-3">
                  <span>
                    By{" "}
                    <strong className="text-black">
                      {article.author || "Editorial Desk"}
                    </strong>
                  </span>
                  <span>•</span>
                  <span>{article.displayDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[#777777]">Share:</span>
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                      article.title
                    )}&url=${encodeURIComponent(
                      `${SITE_URL}/${encodeURIComponent(article.slug)}/`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1 bg-[#f7f7f7] hover:bg-[#ec3535] hover:text-white border border-[#eaeaea] transition-colors"
                  >
                    X / Twitter
                  </a>
                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                      `${SITE_URL}/${encodeURIComponent(article.slug)}/`
                    )}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-2.5 py-1 bg-[#f7f7f7] hover:bg-[#ec3535] hover:text-white border border-[#eaeaea] transition-colors"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>

              {/* Featured Image */}
              <div className="overflow-hidden bg-[#f7f7f7] mb-8 border border-[#eaeaea] flex items-center justify-center">
                <SafeImage
                  src={article.image}
                  mobileSrc={article.mobileImage}
                  alt={article.title}
                  className="w-full max-h-[540px] object-contain mx-auto"
                />
              </div>

              {/* Body */}
              <div
                className="editorial-prose max-w-none"
                dangerouslySetInnerHTML={{ __html: article.content }}
              />

              {/* Related Articles */}
              <section className="mt-12 pt-8 border-t-2 border-black">
                <h2 className="font-work text-[22px] font-bold text-black mb-6">
                  Related Articles
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {fallbackRelated.map((rel) => (
                    <article key={rel.id} className="group flex gap-4">
                      <Link
                        href={`/${rel.slug}`}
                        className="w-28 h-20 shrink-0 overflow-hidden bg-[#f7f7f7] block"
                      >
                        <SafeImage
                          src={rel.image}
                          mobileSrc={rel.mobileImage}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
                      <div className="min-w-0">
                        <span className="block font-work text-[10.5px] font-semibold uppercase text-[#ec3535] mb-1">
                          {rel.category}
                        </span>
                        <Link href={`/${rel.slug}`}>
                          <h3 className="font-work text-[14px] font-bold leading-snug text-black group-hover:text-[#ec3535] transition-colors line-clamp-2">
                            {rel.title}
                          </h3>
                        </Link>
                        <span className="block text-[11px] text-[#777777] mt-1">
                          {rel.displayDate}
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            </article>

            {/* Sidebar */}
            <div className="lg:col-span-4 lg:sticky lg:top-32">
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
