import Link from "next/link";
import SubscribeBox from "@/components/SubscribeBox";
import SocialIcons from "@/components/SocialIcons";

export default function SiteFooter({
  settings,
  categories = [],
  latestArticles = [],
}) {
  const footerCats = categories.slice(0, 8);
  const social = settings?.socialLinks || {};

  return (
    <footer className="bg-white border-t border-[#eaeaea] text-[#111111]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 pt-12 pb-8">
        {/* Top Footer Row: Logo + Horizontal Category Links */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-10 border-b border-[#eaeaea]">
          <Link href="/" className="inline-flex items-center">
            {settings?.logoUrl ? (
              <img
                src={settings.logoUrl}
                alt={settings.siteName || "The Times of MSME"}
                className="h-12 w-auto object-contain"
              />
            ) : (
              <span className="font-serif-editorial text-2xl font-bold text-black">
                THE TIMES OF <span className="text-[#ec3535]">MSME</span>
              </span>
            )}
          </Link>

          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2 font-work text-[14px] font-semibold">
            {footerCats.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/category/${cat.slug}`}
                  className="text-black hover:text-[#ec3535] transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 4-Column Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-10">
          {/* Col 1: About us */}
          <div>
            <h4 className="font-work text-[18px] font-bold text-black mb-4">
              About us
            </h4>
            <p className="text-[14px] leading-relaxed text-[#444444] mb-5">
              {settings?.aboutText ||
                "The Times of MSME is one of the fastest-growing platforms dedicated to empowering the business community."}
            </p>
            <SocialIcons social={social} />
          </div>

          {/* Col 2: Company */}
          <div>
            <h4 className="font-work text-[18px] font-bold text-black mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 font-work text-[14px] font-medium text-[#333333]">
              <li>
                <Link href="/about" className="hover:text-[#ec3535] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#ec3535] transition-colors">
                  Contact us
                </Link>
              </li>
              <li>
                <Link href="/plans" className="hover:text-[#ec3535] transition-colors">
                  Subscription Plans
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-[#ec3535] transition-colors">
                  My account
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: The latest */}
          <div>
            <h4 className="font-work text-[18px] font-bold text-black mb-4">
              The latest
            </h4>
            <div className="space-y-3.5">
              {latestArticles.slice(0, 3).map((art) => (
                <div
                  key={art.id}
                  className="pb-3 border-b border-[#eaeaea] last:border-b-0 last:pb-0"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Link
                      href={`/category/${art.category}`}
                      className="font-work text-[11px] font-semibold uppercase tracking-tight text-black hover:text-[#ec3535]"
                    >
                      {art.category}
                    </Link>
                    <span className="text-[11px] text-[#777777]">
                      {art.displayDate}
                    </span>
                  </div>
                  <Link
                    href={`/${art.slug}`}
                    className="block font-work text-[13.5px] font-semibold leading-snug text-black hover:text-[#ec3535] transition-colors line-clamp-2"
                  >
                    {art.title}
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4: Subscribe */}
          <div>
            <SubscribeBox variant="footer" title="Subscribe" />
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 border-t border-[#eaeaea] flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px] text-[#666666]">
          <p>
            {settings?.copyrightText ||
              "Copyright © 2026 THE TIMES OF MSME. All Rights Reserved"}
          </p>
          <p className="font-work">
            MSME News, Policy, Finance &amp; Business Insights
          </p>
        </div>
      </div>
    </footer>
  );
}
