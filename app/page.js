import Link from "next/link";
import { readDb, getPublishedArticles, inCategory } from "@/lib/db";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import TopTickerStrip from "@/components/TopTickerStrip";
import SubscribeBox from "@/components/SubscribeBox";
import RecentPostsSection from "@/components/RecentPostsSection";
import SafeImage from "@/components/SafeImage";
import AutoMove from "@/components/AutoMove";
import SocialIcons from "@/components/SocialIcons";

export const dynamic = "force-dynamic";

function pickUnique(pool, count, excludeIds = new Set()) {
  const out = [];
  for (const item of pool) {
    if (!excludeIds.has(item.id)) {
      out.push(item);
      excludeIds.add(item.id);
      if (out.length >= count) break;
    }
  }
  return out;
}

export default async function HomePage() {
  const db = await readDb();
  const { settings, categories } = db;
  const sec = settings.sections || {};
  const allPublished = await getPublishedArticles();

  const businessPreview = allPublished.filter((a) => inCategory(a, "business"));

  // 1. Fresh stories (5)
  const usedHero = new Set();
  const editorsPickPool = allPublished.filter((a) => a.isEditorsPick);
  const freshStories = pickUnique(
    [...editorsPickPool, ...allPublished],
    5,
    usedHero
  );

  // 2. Hero center featured story (1)
  const featuredPool = allPublished.filter((a) => a.isFeatured);
  const heroCenter =
    pickUnique([...featuredPool, ...allPublished], 1, usedHero)[0] ||
    allPublished[0];

  // 3. Hero middle-right 2 stacked cards
  const heroMiddleCards = pickUnique(allPublished, 2, usedHero);

  // 4. Popular (5)
  const popularPool = [
    ...allPublished.filter((a) => a.isPopular),
    ...[...allPublished].sort((a, b) => (b.views || 0) - (a.views || 0)),
  ];
  const popularList = [];
  const seenPopular = new Set();
  for (const a of popularPool) {
    if (!seenPopular.has(a.id)) {
      seenPopular.add(a.id);
      popularList.push(a);
      if (popularList.length >= 5) break;
    }
  }

  // 5. Breaking (4 big grid + 8 cards)
  const breakingPool = [
    ...allPublished.filter((a) => a.isBreaking),
    ...allPublished,
  ];
  const breakingUsed = new Set();
  const breakingBigGrid = pickUnique(breakingPool, 4, breakingUsed);
  const breakingGrid = pickUnique(allPublished, 8, breakingUsed);

  // 6. Politics (up to 9)
  const politicsPool = allPublished.filter((a) => inCategory(a, "politics"));
  const politicsArticles = (
    politicsPool.length >= 4
      ? politicsPool
      : [...politicsPool, ...allPublished.filter((a) => inCategory(a, "business"))]
  ).slice(0, 9);

  // 7. Celebrity Lifestyle (2 big + 4 small)
  const celebPool = [
    ...allPublished.filter((a) => inCategory(a, "celebrity")),
    ...allPublished.filter((a) => inCategory(a, "music")),
    ...allPublished,
  ];
  const celebUsed = new Set();
  const celebBig = pickUnique(celebPool, 2, celebUsed);
  const celebSmall = pickUnique(celebPool, 4, celebUsed);

  // 8. Food & Travel (4 top + 8 bottom)
  const foodTravelPool = [
    ...allPublished.filter(
      (a) => inCategory(a, "food") || inCategory(a, "travel")
    ),
    ...allPublished,
  ];
  const ftUsed = new Set();
  const ftTop = pickUnique(foodTravelPool, 4, ftUsed);
  const ftBottom = pickUnique(foodTravelPool, 8, ftUsed);

  // 9. Exclusive Content (1 large + 4 grid)
  const exclusivePool = [
    ...allPublished.filter((a) => a.isExclusive),
    ...allPublished.filter((a) => inCategory(a, "tech")),
    ...allPublished,
  ];
  const exUsed = new Set();
  const exLead = pickUnique(exclusivePool, 1, exUsed)[0];
  const exGrid = pickUnique(exclusivePool, 4, exUsed);

  // 10. Marketing Sidebar (1 lead + 5 list)
  const marketingPool = [
    ...allPublished.filter((a) => inCategory(a, "marketing")),
    ...allPublished.filter((a) => inCategory(a, "business")),
    ...allPublished,
  ];
  const mktUsed = new Set();
  const marketingArticles = pickUnique(marketingPool, 6, mktUsed);

  const social = settings.socialLinks || {};

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader
        settings={settings}
        categories={categories}
        allArticles={allPublished}
      />

      <main className="flex-1">
        {/* BAND 1: Top 4-Column Ticker Strip */}
        {sec.showTopTicker !== false && (
          <TopTickerStrip articles={allPublished.slice(0, 12)} />
        )}

        {/* BAND 2: Hero 4-Column Editorial Grid */}
        {sec.showHeroGrid !== false && (
          <section className="bg-white py-8 sm:py-10">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6">
                {/* Column 1 (3/12): Fresh stories */}
                <div className="lg:col-span-3 flex flex-col">
                  <div className="mb-4 pb-3 border-b-2 border-black">
                    <h2 className="font-work text-[22px] font-bold tracking-tight text-black leading-none mb-1.5">
                      Fresh stories
                    </h2>
                    <p className="text-[12.5px] text-[#666666]">
                      Today: Browse our editor&apos;s hand picked articles!
                    </p>
                  </div>

                  <AutoMove axis="y" className="divide-y divide-[#eaeaea]">
                    {freshStories.map((art) => (
                      <article key={art.id} className="py-3.5 first:pt-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Link
                            href={`/category/${art.category}`}
                            className="font-work text-[11.5px] font-semibold uppercase tracking-tight text-[#ec3535] hover:text-black"
                          >
                            {art.category}
                          </Link>
                          <span className="text-[11px] text-[#777777]">
                            {art.displayDate}
                          </span>
                        </div>
                        <Link href={`/${art.slug}`}>
                          <h3 className="font-work text-[14.5px] font-semibold leading-[1.35] text-black hover:text-[#ec3535] transition-colors">
                            {art.title}
                          </h3>
                        </Link>
                      </article>
                    ))}
                  </AutoMove>
                </div>

                {/* Column 2 (4/12): Large Featured Center Story */}
                <div className="lg:col-span-4">
                  {heroCenter && (
                    <Link
                      href={`/${heroCenter.slug}`}
                      className="group relative block h-[440px] lg:h-[540px] overflow-hidden bg-[#111111]"
                    >
                      <SafeImage
                        src={heroCenter.image}
                        mobileSrc={heroCenter.mobileImage}
                        alt={heroCenter.title}
                        className="absolute inset-0 w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <span className="inline-block bg-[#ec3535] px-2.5 py-1 font-work text-[11px] font-semibold uppercase tracking-wider mb-3">
                          {heroCenter.category}
                        </span>
                        <h2 className="font-work text-[22px] sm:text-[26px] lg:text-[28px] font-bold leading-[1.16] mb-2.5 group-hover:text-[#ffd2d2] transition-colors">
                          {heroCenter.title}
                        </h2>
                        <p className="text-[13.5px] text-white/80 line-clamp-2 mb-3">
                          {heroCenter.excerpt}
                        </p>
                        <div className="flex items-center gap-3 text-[11.5px] text-white/75 font-work">
                          <span>{heroCenter.author || "Editorial Desk"}</span>
                          <span>•</span>
                          <span>{heroCenter.displayDate}</span>
                        </div>
                      </div>
                    </Link>
                  )}
                </div>

                {/* Column 3 (2.5 -> 2/12 or 3/12): 2 Stacked Image Cards */}
                <div className="lg:col-span-3 flex flex-col gap-6">
                  {heroMiddleCards.map((art) => (
                    <article
                      key={art.id}
                      className="group flex-1 flex flex-col border-b border-[#eaeaea] pb-4 last:border-b-0 last:pb-0"
                    >
                      <Link
                        href={`/${art.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#f2f2f2] block mb-3"
                      >
                        <SafeImage
                          src={art.image}
                          mobileSrc={art.mobileImage}
                          alt={art.title}
                          className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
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
                      <Link href={`/${art.slug}`}>
                        <h3 className="font-work text-[16px] font-bold leading-[1.3] text-black group-hover:text-[#ec3535] transition-colors line-clamp-3">
                          {art.title}
                        </h3>
                      </Link>
                    </article>
                  ))}
                </div>

                {/* Column 4 (2/12): Popular */}
                <div className="lg:col-span-2 flex flex-col">
                  <div className="mb-4 pb-3 border-b-2 border-[#ec3535]">
                    <h2 className="font-work text-[22px] font-bold tracking-tight text-black leading-none">
                      Popular
                    </h2>
                  </div>

                  <AutoMove axis="y" className="divide-y divide-[#eaeaea]">
                    {popularList.map((art, idx) => (
                      <article key={art.id} className="py-3 first:pt-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-work text-[11px] font-bold text-[#ec3535]">
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] text-[#777777]">
                            {art.displayDate}
                          </span>
                        </div>
                        <Link href={`/${art.slug}`}>
                          <h3 className="font-work text-[13.5px] font-semibold leading-[1.35] text-black hover:text-[#ec3535] transition-colors line-clamp-3">
                            {art.title}
                          </h3>
                        </Link>
                      </article>
                    ))}
                  </AutoMove>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* BAND 3: Join Our Social Media Strip */}
        {sec.showSocialBanner !== false && (
          <section className="border-y border-[#eaeaea] bg-white">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-4">
              <div className="grid grid-cols-1 md:grid-cols-12 items-center gap-4">
                <div className="md:col-span-3 text-center md:text-left">
                  <span className="font-work text-[16px] font-bold text-black">
                    Join our social media
                  </span>
                </div>
                <div className="md:col-span-6 text-center">
                  <span className="font-serif-editorial italic text-[16px] text-[#444444]">
                    For even more exclusive content!
                  </span>
                </div>
                <div className="md:col-span-3 flex items-center justify-center md:justify-end">
                  <SocialIcons social={social} />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* BAND 4: Breaking News Section */}
        {sec.showBreaking !== false && (
          <section className="bg-[#f7f7f7] py-10 sm:py-12">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
              <div className="relative">
                <div className="ml-5 -mb-5 relative z-10">
                  <Link href="/category/breaking" className="ttm-ribbon">
                    Breaking
                  </Link>
                </div>

                {/* Big Grid Flex (1 large left + 3 right) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-2.5 mb-8">
                  {breakingBigGrid[0] && (
                    <Link
                      href={`/${breakingBigGrid[0].slug}`}
                      className="lg:col-span-6 relative h-[360px] sm:h-[440px] overflow-hidden bg-[#111111] group block"
                    >
                      <SafeImage
                        src={breakingBigGrid[0].image}
                        mobileSrc={breakingBigGrid[0].mobileImage}
                        alt={breakingBigGrid[0].title}
                        className="absolute inset-0 w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <span className="inline-block bg-[#ec3535] px-2.5 py-0.5 font-work text-[11px] font-semibold uppercase mb-2.5">
                          {breakingBigGrid[0].category}
                        </span>
                        <h3 className="font-work text-[22px] sm:text-[26px] font-bold leading-[1.18] group-hover:text-[#ffd2d2] transition-colors">
                          {breakingBigGrid[0].title}
                        </h3>
                        <span className="block text-[12px] text-white/75 mt-2">
                          {breakingBigGrid[0].displayDate}
                        </span>
                      </div>
                    </Link>
                  )}

                  <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {breakingBigGrid[1] && (
                      <Link
                        href={`/${breakingBigGrid[1].slug}`}
                        className="sm:col-span-2 relative h-[215px] overflow-hidden bg-[#111111] group block"
                      >
                        <SafeImage
                          src={breakingBigGrid[1].image}
                          mobileSrc={breakingBigGrid[1].mobileImage}
                          alt={breakingBigGrid[1].title}
                          className="absolute inset-0 w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                          <span className="inline-block bg-[#ec3535] px-2 py-0.5 font-work text-[10px] font-semibold uppercase mb-2">
                            {breakingBigGrid[1].category}
                          </span>
                          <h3 className="font-work text-[18px] sm:text-[20px] font-bold leading-[1.2] group-hover:text-[#ffd2d2] transition-colors">
                            {breakingBigGrid[1].title}
                          </h3>
                        </div>
                      </Link>
                    )}

                    {breakingBigGrid.slice(2, 4).map((art) => (
                      <Link
                        key={art.id}
                        href={`/${art.slug}`}
                        className="relative h-[215px] overflow-hidden bg-[#111111] group block"
                      >
                        <SafeImage
                          src={art.image}
                          mobileSrc={art.mobileImage}
                          alt={art.title}
                          className="absolute inset-0 w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                          <span className="inline-block bg-[#ec3535] px-2 py-0.5 font-work text-[10px] font-semibold uppercase mb-1.5">
                            {art.category}
                          </span>
                          <h3 className="font-work text-[15px] font-bold leading-[1.25] group-hover:text-[#ffd2d2] transition-colors line-clamp-3">
                            {art.title}
                          </h3>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              {/* 8-Card 4-Column Grid below Breaking Big Grid */}
              <AutoMove axis="x" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" outerClassName="pt-4 border-t border-[#dddddd]">
                {breakingGrid.map((art) => (
                  <article key={art.id} className="group flex flex-col">
                    <Link
                      href={`/${art.slug}`}
                      className="relative aspect-[16/10] w-full overflow-hidden bg-[#eaeaea] block mb-3"
                    >
                      <SafeImage
                        src={art.image}
                        mobileSrc={art.mobileImage}
                        alt={art.title}
                        className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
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
                    <Link href={`/${art.slug}`}>
                      <h3 className="font-work text-[15px] font-bold leading-[1.32] text-black group-hover:text-[#ec3535] transition-colors line-clamp-3">
                        {art.title}
                      </h3>
                    </Link>
                  </article>
                ))}
              </AutoMove>
            </div>
          </section>
        )}

        {/* BAND 5: Politics + Subscribe Sidebar */}
        {sec.showPolitics !== false && (
          <section className="bg-white py-12">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Left 9 Cols: Politics */}
                <div className="lg:col-span-9">
                  <div className="flex items-center justify-between border-b border-[#eaeaea] pb-4 mb-6">
                    <h2 className="font-work text-[32px] font-bold tracking-[-1px] leading-none text-black">
                      Politics
                    </h2>
                    <Link
                      href="/category/politics"
                      className="font-work text-[12px] font-semibold uppercase tracking-wider text-black hover:text-[#ec3535] border border-[#dddddd] hover:border-[#ec3535] px-4 py-2 transition-colors"
                    >
                      View All
                    </Link>
                  </div>

                  {/* Top 3 Featured Politics Cards */}
                  <AutoMove axis="x" className="grid grid-cols-1 md:grid-cols-3 gap-6" outerClassName="mb-8">
                    {politicsArticles.slice(0, 3).map((art) => (
                      <article key={art.id} className="group flex flex-col">
                        <Link
                          href={`/${art.slug}`}
                          className="aspect-[16/10] overflow-hidden bg-[#f7f7f7] block mb-3"
                        >
                          <SafeImage
                            src={art.image}
                            alt={art.title}
                            className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                          />
                        </Link>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-work text-[11px] font-semibold uppercase text-[#ec3535]">
                            {art.category}
                          </span>
                          <span className="text-[11px] text-[#777777]">
                            {art.displayDate}
                          </span>
                        </div>
                        <Link href={`/${art.slug}`}>
                          <h3 className="font-work text-[16px] font-bold leading-[1.3] text-black group-hover:text-[#ec3535] transition-colors mb-2 line-clamp-3">
                            {art.title}
                          </h3>
                        </Link>
                        <p className="text-[13px] text-[#666666] line-clamp-2">
                          {art.excerpt}
                        </p>
                      </article>
                    ))}
                  </AutoMove>

                  {/* Remaining Politics 2-Column Compact List */}
                  <AutoMove axis="x" className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4" outerClassName="pt-6 border-t border-[#eaeaea]">
                    {politicsArticles.slice(3, 9).map((art) => (
                      <article
                        key={art.id}
                        className="flex gap-4 items-center pb-4 border-b border-[#f0f0f0] group"
                      >
                        <Link
                          href={`/${art.slug}`}
                          className="w-24 h-16 shrink-0 overflow-hidden bg-[#f7f7f7] block"
                        >
                          <SafeImage
                            src={art.image}
                            alt={art.title}
                            className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                          />
                        </Link>
                        <div className="min-w-0">
                          <span className="block text-[11px] text-[#777777] mb-0.5">
                            {art.displayDate}
                          </span>
                          <Link href={`/${art.slug}`}>
                            <h4 className="font-work text-[14px] font-semibold leading-snug text-black group-hover:text-[#ec3535] transition-colors line-clamp-2">
                              {art.title}
                            </h4>
                          </Link>
                        </div>
                      </article>
                    ))}
                  </AutoMove>
                </div>

                {/* Right 3 Cols: Subscribe Sidebar */}
                <aside className="lg:col-span-3 lg:sticky lg:top-32">
                  <SubscribeBox variant="sidebar" title="Subscribe" />
                </aside>
              </div>
            </div>
          </section>
        )}

        {/* BAND 6: Celebrity Lifestyle */}
        {sec.showCelebrity !== false && (
          <section className="bg-[#f7f7f7] py-12 border-t border-[#eaeaea]">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
              <h2 className="ttm-ruled-title">
                <span className="bg-[#f7f7f7]">Celebrity Lifestyle</span>
              </h2>

              {/* 2 Large Featured Cards */}
              <AutoMove axis="x" className="grid grid-cols-1 md:grid-cols-2 gap-6" outerClassName="mb-8">
                {celebBig.map((art) => (
                  <Link
                    key={art.id}
                    href={`/${art.slug}`}
                    className="group relative aspect-[16/10] overflow-hidden bg-[#111111] block"
                  >
                    <SafeImage
                      src={art.image}
                      mobileSrc={art.mobileImage}
                      alt={art.title}
                      className="absolute inset-0 w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                      <span className="inline-block bg-[#ec3535] px-2.5 py-0.5 font-work text-[11px] font-semibold uppercase mb-2">
                        {art.category}
                      </span>
                      <h3 className="font-work text-[20px] sm:text-[24px] font-bold leading-[1.2] group-hover:text-[#ffd2d2] transition-colors">
                        {art.title}
                      </h3>
                      <span className="block text-[12px] text-white/75 mt-2">
                        {art.displayDate}
                      </span>
                    </div>
                  </Link>
                ))}
              </AutoMove>

              {/* 4 Smaller Cards */}
              <AutoMove axis="x" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {celebSmall.map((art) => (
                  <article
                    key={art.id}
                    className="bg-white border border-[#eaeaea] group"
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
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-work text-[11px] font-semibold uppercase text-[#ec3535]">
                          {art.category}
                        </span>
                        <span className="text-[11px] text-[#777777]">
                          {art.displayDate}
                        </span>
                      </div>
                      <Link href={`/${art.slug}`}>
                        <h3 className="font-work text-[14.5px] font-bold leading-[1.32] text-black group-hover:text-[#ec3535] transition-colors line-clamp-3">
                          {art.title}
                        </h3>
                      </Link>
                    </div>
                  </article>
                ))}
              </AutoMove>
            </div>
          </section>
        )}

        {/* BAND 7: Food & Travel */}
        {sec.showFoodTravel !== false && (
          <section className="bg-white py-12 border-t border-[#eaeaea]">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
              <div className="flex items-center justify-between border-b border-[#eaeaea] pb-4 mb-6">
                <h2 className="font-work text-[32px] font-bold tracking-[-1px] leading-none text-black">
                  Food &amp; travel
                </h2>
                <Link
                  href="/category/travel"
                  className="font-work text-[12px] font-semibold uppercase tracking-wider text-black hover:text-[#ec3535] border border-[#dddddd] hover:border-[#ec3535] px-4 py-2 transition-colors"
                >
                  View All
                </Link>
              </div>

              {/* Top 4 Image Cards */}
              <AutoMove axis="x" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" outerClassName="mb-8">
                {ftTop.map((art) => (
                  <article key={art.id} className="group flex flex-col">
                    <Link
                      href={`/${art.slug}`}
                      className="aspect-[16/10] overflow-hidden bg-[#f7f7f7] block mb-3"
                    >
                      <SafeImage
                        src={art.image}
                        mobileSrc={art.mobileImage}
                        alt={art.title}
                        className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                      />
                    </Link>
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
                    <Link href={`/${art.slug}`}>
                      <h3 className="font-work text-[15.5px] font-bold leading-[1.32] text-black group-hover:text-[#ec3535] transition-colors line-clamp-3">
                        {art.title}
                      </h3>
                    </Link>
                  </article>
                ))}
              </AutoMove>

              {/* Bottom 8 Compact Cards (4 columns x 2 rows) */}
              <AutoMove axis="x" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4" outerClassName="pt-6 border-t border-[#eaeaea]">
                {ftBottom.map((art) => (
                  <article
                    key={art.id}
                    className="pb-3 border-b border-[#f0f0f0] group"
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
                    <Link href={`/${art.slug}`}>
                      <h4 className="font-work text-[14px] font-semibold leading-snug text-black group-hover:text-[#ec3535] transition-colors line-clamp-2">
                        {art.title}
                      </h4>
                    </Link>
                  </article>
                ))}
              </AutoMove>
            </div>
          </section>
        )}

        {/* BAND 8: Exclusive Content */}
        {sec.showExclusive !== false && (
          <section className="bg-white py-12 border-t border-[#eaeaea]">
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left 5 Columns: Ribbon + Large Hero Overlay */}
                <div className="lg:col-span-5 flex flex-col">
                  <div className="ml-5 -mb-5 relative z-10">
                    <Link href="/category/exclusive" className="ttm-ribbon">
                      Exclusive content
                    </Link>
                  </div>
                  {exLead && (
                    <Link
                      href={`/${exLead.slug}`}
                      className="relative flex-1 h-[380px] lg:h-full lg:min-h-[420px] overflow-hidden bg-[#111111] group block"
                    >
                      <SafeImage
                        src={exLead.image}
                        mobileSrc={exLead.mobileImage}
                        alt={exLead.title}
                        className="absolute inset-0 w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                        <span className="inline-block bg-[#ec3535] px-2.5 py-0.5 font-work text-[11px] font-semibold uppercase mb-2.5">
                          {exLead.category}
                        </span>
                        <h3 className="font-work text-[22px] sm:text-[26px] font-bold leading-[1.18] mb-2 group-hover:text-[#ffd2d2] transition-colors">
                          {exLead.title}
                        </h3>
                        <p className="text-[13.5px] text-white/80 line-clamp-2">
                          {exLead.excerpt}
                        </p>
                      </div>
                    </Link>
                  )}
                </div>

                {/* Right 7 Columns: 2x2 Grid */}
                <AutoMove axis="x" className="grid grid-cols-1 sm:grid-cols-2 gap-6" outerClassName="lg:col-span-7 pt-2">
                  {exGrid.map((art) => (
                    <article key={art.id} className="group flex flex-col">
                      <Link
                        href={`/${art.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden bg-[#f2f2f2] block mb-3"
                      >
                        <SafeImage
                          src={art.image}
                          mobileSrc={art.mobileImage}
                          alt={art.title}
                          className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>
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
                      <Link href={`/${art.slug}`}>
                        <h3 className="font-work text-[16px] font-bold leading-[1.3] text-black group-hover:text-[#ec3535] transition-colors line-clamp-2">
                          {art.title}
                        </h3>
                      </Link>
                    </article>
                  ))}
                </AutoMove>
              </div>
            </div>
          </section>
        )}

        {/* BAND 9: Recent Posts + Marketing Sidebar */}
        {sec.showRecentAndMarketing !== false && (
          <RecentPostsSection
            recentArticles={allPublished}
            marketingArticles={marketingArticles}
          />
        )}
      </main>

      {/* BAND 10: Footer */}
      <SiteFooter
        settings={settings}
        categories={categories}
        latestArticles={allPublished.slice(0, 3)}
      />
    </div>
  );
}
