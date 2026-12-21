import Link from "next/link";
import SubscribeBox from "@/components/SubscribeBox";
import SafeImage from "@/components/SafeImage";
import AutoMove from "@/components/AutoMove";

export default function ArticleSidebar({
  popularArticles = [],
  categories = [],
}) {
  return (
    <aside className="space-y-8">
      <SubscribeBox variant="sidebar" title="Subscribe" />

      <div className="bg-white border border-[#eaeaea] p-6">
        <h3 className="font-work text-[18px] font-bold text-black pb-3 mb-4 border-b-2 border-[#ec3535]">
          Popular Stories
        </h3>
        <AutoMove axis="y" className="divide-y divide-[#eaeaea]">
          {popularArticles.slice(0, 5).map((art) => (
            <article key={art.id} className="py-3.5 first:pt-0 last:pb-0 flex gap-3 group">
              <Link
                href={`/${art.slug}`}
                className="w-20 h-14 shrink-0 overflow-hidden bg-[#f7f7f7] block"
              >
                <SafeImage
                  src={art.image}
                  mobileSrc={art.mobileImage}
                  alt={art.title}
                  className="w-full h-full object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-300"
                />
              </Link>
              <div className="min-w-0">
                <span className="block font-work text-[10.5px] font-semibold uppercase text-[#ec3535] mb-0.5">
                  {art.category}
                </span>
                <Link href={`/${art.slug}`}>
                  <h4 className="font-work text-[13px] font-semibold leading-snug text-black group-hover:text-[#ec3535] transition-colors line-clamp-2">
                    {art.title}
                  </h4>
                </Link>
              </div>
            </article>
          ))}
        </AutoMove>
      </div>

      <div className="bg-white border border-[#eaeaea] p-6">
        <h3 className="font-work text-[18px] font-bold text-black pb-3 mb-4 border-b border-[#eaeaea]">
          Explore Categories
        </h3>
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.slug}`}
              className="font-work text-xs font-semibold px-3 py-1.5 bg-[#f7f7f7] hover:bg-[#ec3535] text-black hover:text-white border border-[#eaeaea] transition-colors"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
