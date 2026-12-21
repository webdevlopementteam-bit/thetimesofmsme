import { readDb, getPublishedArticles } from "@/lib/db";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";

export default async function ContactPage() {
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

      <main className="flex-1 py-12 bg-[#f7f7f7]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="mb-8">
            <span className="inline-block bg-[#ec3535] text-white font-work text-xs font-semibold uppercase tracking-wider px-3 py-1 mb-3">
              Get in Touch
            </span>
            <h1 className="font-work text-[34px] sm:text-[40px] font-bold text-black mb-2">
              Contact The Times of MSME
            </h1>
            <p className="text-[15px] text-[#555555]">
              Reach our editorial desk for story pitches, MSME awards nominations,
              partnerships, and advertising inquiries.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <ContactForm />
            </div>
            <div className="lg:col-span-4 space-y-5">
              <div className="bg-white border border-[#eaeaea] p-6">
                <h2 className="font-work text-lg font-bold text-black mb-3">
                  Editorial Office
                </h2>
                <p className="text-sm text-[#555555] leading-relaxed mb-4">
                  New Delhi, India
                </p>
                <p className="text-sm text-[#333333] font-medium">
                  Email: editorial@thetimesofmsme.com
                </p>
              </div>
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
