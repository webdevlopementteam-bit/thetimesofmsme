import Link from "next/link";
import {
  Newspaper,
  Flame,
  Star,
  FolderTree,
  Mail,
  PlusCircle,
  ExternalLink,
} from "lucide-react";
import { readDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const db = await readDb();
  const articles = [...db.articles].sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
  );
  const publishedCount = articles.filter((a) => a.status === "published").length;
  const draftCount = articles.length - publishedCount;
  const breakingCount = articles.filter((a) => a.isBreaking).length;
  const exclusiveCount = articles.filter((a) => a.isExclusive).length;
  const unreadMessages = (db.messages || []).filter(
    (m) => m.status === "unread"
  ).length;

  const stats = [
    {
      label: "Total Articles",
      value: articles.length,
      sub: `${publishedCount} published • ${draftCount} drafts`,
      icon: Newspaper,
    },
    {
      label: "Breaking & Exclusive",
      value: `${breakingCount} / ${exclusiveCount}`,
      sub: "Homepage spotlight flags",
      icon: Flame,
    },
    {
      label: "Categories",
      value: db.categories.length,
      sub: `${db.categories.filter((c) => c.showInNav).length} shown in navbar`,
      icon: FolderTree,
    },
    {
      label: "Subscribers & Inbox",
      value: `${(db.subscribers || []).length} / ${unreadMessages}`,
      sub: "Newsletter / Unread msgs",
      icon: Mail,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-work text-2xl sm:text-3xl font-bold text-black">
            Editorial Dashboard
          </h1>
          <p className="text-sm text-[#666666] mt-1">
            Manage The Times of MSME content, homepage sections, and subscribers.
          </p>
        </div>
        <Link
          href="/admin/articles/new"
          className="inline-flex items-center justify-center gap-2 bg-[#ec3535] hover:bg-[#f43f3f] text-white font-work text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
        >
          <PlusCircle className="w-4 h-4" />
          New Article
        </Link>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="bg-white border border-[#eaeaea] p-5 flex items-start justify-between"
            >
              <div>
                <p className="font-work text-xs font-semibold uppercase tracking-wider text-[#666666]">
                  {s.label}
                </p>
                <p className="font-work text-3xl font-bold text-black mt-2">
                  {s.value}
                </p>
                <p className="text-xs text-[#777777] mt-1">{s.sub}</p>
              </div>
              <div className="w-10 h-10 bg-[#f7f7f7] text-[#ec3535] flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Articles Table */}
      <div className="bg-white border border-[#eaeaea]">
        <div className="px-6 py-4 border-b border-[#eaeaea] flex items-center justify-between">
          <h2 className="font-work text-lg font-bold text-black">
            Latest Articles
          </h2>
          <Link
            href="/admin/articles"
            className="font-work text-xs font-semibold text-[#ec3535] hover:underline"
          >
            Manage All →
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#fafafa] border-b border-[#eaeaea] font-work text-xs uppercase text-[#666666]">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Placement</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#f0f0f0]">
              {articles.slice(0, 8).map((art) => (
                <tr key={art.id} className="hover:bg-[#fafafa]">
                  <td className="px-6 py-3.5 max-w-md">
                    <Link
                      href={`/admin/articles/${art.id}`}
                      className="font-work font-semibold text-black hover:text-[#ec3535] line-clamp-1"
                    >
                      {art.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 capitalize font-work text-xs font-semibold text-[#444444]">
                    {art.category}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex flex-wrap gap-1">
                      {art.isBreaking && (
                        <span className="px-1.5 py-0.5 text-[10px] font-work font-bold uppercase bg-red-100 text-[#ec3535]">
                          Breaking
                        </span>
                      )}
                      {art.isFeatured && (
                        <span className="px-1.5 py-0.5 text-[10px] font-work font-bold uppercase bg-amber-100 text-amber-800">
                          Hero
                        </span>
                      )}
                      {art.isExclusive && (
                        <span className="px-1.5 py-0.5 text-[10px] font-work font-bold uppercase bg-purple-100 text-purple-800">
                          Exclusive
                        </span>
                      )}
                      {art.isPopular && (
                        <span className="px-1.5 py-0.5 text-[10px] font-work font-bold uppercase bg-blue-100 text-blue-800">
                          Popular
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3.5">
                    <span
                      className={`inline-block px-2 py-0.5 text-[11px] font-work font-semibold uppercase ${
                        art.status === "published"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {art.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-[#666666] whitespace-nowrap">
                    {art.displayDate}
                  </td>
                  <td className="px-6 py-3.5 text-right whitespace-nowrap space-x-3">
                    <Link
                      href={`/${art.slug}`}
                      target="_blank"
                      className="inline-flex items-center gap-1 text-xs text-[#666666] hover:text-black"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      href={`/admin/articles/${art.id}`}
                      className="font-work text-xs font-semibold text-[#ec3535] hover:underline"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick CMS Shortcuts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link
          href="/admin/settings"
          className="bg-white border border-[#eaeaea] p-5 hover:border-[#ec3535] transition-colors"
        >
          <Star className="w-5 h-5 text-[#ec3535] mb-2" />
          <h3 className="font-work font-bold text-black">
            Homepage Sections &amp; Branding
          </h3>
          <p className="text-xs text-[#666666] mt-1">
            Toggle homepage bands, update logo URL, social links, and footer text.
          </p>
        </Link>
        <Link
          href="/admin/categories"
          className="bg-white border border-[#eaeaea] p-5 hover:border-[#ec3535] transition-colors"
        >
          <FolderTree className="w-5 h-5 text-[#ec3535] mb-2" />
          <h3 className="font-work font-bold text-black">
            Navigation &amp; Categories
          </h3>
          <p className="text-xs text-[#666666] mt-1">
            Create categories, configure navbar visibility, and manage subcategories.
          </p>
        </Link>
        <Link
          href="/admin/media"
          className="bg-white border border-[#eaeaea] p-5 hover:border-[#ec3535] transition-colors"
        >
          <Newspaper className="w-5 h-5 text-[#ec3535] mb-2" />
          <h3 className="font-work font-bold text-black">
            Upload &amp; Manage Media
          </h3>
          <p className="text-xs text-[#666666] mt-1">
            Upload images locally and copy URLs directly into new articles.
          </p>
        </Link>
      </div>
    </div>
  );
}
