import Link from "next/link";
import { readDb, getPublishedArticles } from "@/lib/db";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const db = await readDb();
  const allPublished = await getPublishedArticles();
  const businessPreview = allPublished.filter((a) => a.category === "business");

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader
        settings={db.settings}
        categories={db.categories}
        allArticles={allPublished}
      />

      <main className="flex-1">
        <section className="bg-[#f7f7f7] border-b border-[#eaeaea] py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            <span className="inline-block bg-[#ec3535] text-white font-work text-xs font-semibold uppercase tracking-wider px-3 py-1 mb-3">
              About Us
            </span>
            <h1 className="font-work text-[34px] sm:text-[42px] font-bold tracking-tight text-black mb-4">
              Empowering India&apos;s Business &amp; MSME Community
            </h1>
            <p className="text-[16px] text-[#444444] leading-relaxed">
              {db.settings.aboutText}
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 editorial-prose">
            <h2>Our Mission</h2>
            <p>
              Headquartered in New Delhi, The Times of MSME delivers timely,
              actionable journalism covering Micro, Small, and Medium Enterprises,
              government policy notifications, trade agreements, financial
              markets, marketing innovation, and lifestyle.
            </p>
            <h2>What We Cover</h2>
            <ul>
              <li>
                <strong>Government &amp; Policy:</strong> DPIIT guidelines,
                SAMADHAN, GeM, SIDBI initiatives, and Union Budget reforms.
              </li>
              <li>
                <strong>Events &amp; Excellence Awards:</strong> Flagship summits
                such as The Times of MSME Excellence Awards &amp; Business
                Conference, IITF, and AAHAR.
              </li>
              <li>
                <strong>Markets &amp; Growth:</strong> Capital markets, bullion,
                AI marketing strategies, and global trade deals.
              </li>
            </ul>
            <div className="mt-8 not-prose flex gap-4">
              <Link
                href="/contact"
                className="bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider px-6 py-3"
              >
                Contact Editorial Desk
              </Link>
              <Link
                href="/plans"
                className="bg-black hover:bg-[#333333] text-white font-work text-xs font-semibold uppercase tracking-wider px-6 py-3"
              >
                View Subscription Plans
              </Link>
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
