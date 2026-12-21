import Link from "next/link";
import { Check } from "lucide-react";
import { readDb, getPublishedArticles } from "@/lib/db";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import SubscribeBox from "@/components/SubscribeBox";

export const dynamic = "force-dynamic";

const PLANS = [
  {
    name: "Reader Free",
    price: "₹0",
    period: "/month",
    description: "Daily MSME news briefings and public policy digests.",
    features: [
      "Daily MSME & Business headlines",
      "Government scheme & tender summaries",
      "Weekly newsletter digest",
    ],
    cta: "Subscribe Free",
    highlighted: false,
  },
  {
    name: "MSME Pro Monthly",
    price: "₹299",
    period: "/month",
    description: "Full access to exclusive reports, trade analysis & event invites.",
    features: [
      "Unlimited Exclusive Content & Deep-Dives",
      "Priority invites to Business Conferences & Awards",
      "Weekly Export & GST Compliance Briefings",
      "Ad-free editorial reading experience",
    ],
    cta: "Start Pro Plan",
    highlighted: true,
  },
  {
    name: "Enterprise Annual",
    price: "₹2,499",
    period: "/year",
    description: "For founders, chambers of commerce, and corporate leadership teams.",
    features: [
      "Up to 5 team member seats",
      "Quarterly MSME Market Intelligence PDF reports",
      "Featured partner spotlight eligibility",
      "Dedicated editorial concierge support",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

export default async function PlansPage() {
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
        <section className="bg-[#f7f7f7] border-b border-[#eaeaea] py-12 text-center">
          <div className="max-w-3xl mx-auto px-4">
            <span className="inline-block bg-[#ec3535] text-white font-work text-xs font-semibold uppercase tracking-wider px-3 py-1 mb-3">
              Membership
            </span>
            <h1 className="font-work text-[34px] sm:text-[42px] font-bold tracking-tight text-black mb-3">
              Subscription Plans
            </h1>
            <p className="text-[15.5px] text-[#555555]">
              Support independent MSME journalism and unlock exclusive policy briefs,
              trade conference access, and market intelligence.
            </p>
          </div>
        </section>

        <section className="py-12">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={`p-7 border flex flex-col justify-between ${
                    plan.highlighted
                      ? "border-[#ec3535] bg-white shadow-lg ring-1 ring-[#ec3535]"
                      : "border-[#eaeaea] bg-[#fafafa]"
                  }`}
                >
                  <div>
                    <h2 className="font-work text-xl font-bold text-black mb-1">
                      {plan.name}
                    </h2>
                    <p className="text-sm text-[#666666] mb-5">
                      {plan.description}
                    </p>
                    <div className="flex items-baseline gap-1 mb-6 pb-5 border-b border-[#eaeaea]">
                      <span className="font-work text-4xl font-bold text-black">
                        {plan.price}
                      </span>
                      <span className="text-sm text-[#777777]">
                        {plan.period}
                      </span>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {plan.features.map((f) => (
                        <li
                          key={f}
                          className="flex items-start gap-2.5 text-sm text-[#333333]"
                        >
                          <Check className="w-4 h-4 text-[#ec3535] shrink-0 mt-0.5" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href={plan.name === "Enterprise Annual" ? "/contact" : "#newsletter-signup"}
                    className={`block text-center font-work text-xs font-semibold uppercase tracking-wider py-3 transition-colors ${
                      plan.highlighted
                        ? "bg-[#ec3535] hover:bg-[#f43f3f] text-white"
                        : "bg-black hover:bg-[#ec3535] text-white"
                    }`}
                  >
                    {plan.cta}
                  </Link>
                </div>
              ))}
            </div>

            <div id="newsletter-signup" className="max-w-lg mx-auto">
              <SubscribeBox
                variant="sidebar"
                title="Join Our Free Daily Briefing"
                description="Enter your email to start receiving The Times of MSME newsletter and membership updates."
              />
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
