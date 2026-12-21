import { redirect } from "next/navigation";
import { readDb, getPublishedArticles } from "@/lib/db";
import { getReader } from "@/lib/readers";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import AccountForm from "@/components/AccountForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Register - The Times of MSME" };

export default async function RegisterPage() {
  if (await getReader()) redirect("/");
  const db = await readDb();
  const articles = await getPublishedArticles();

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SiteHeader
        settings={db.settings}
        categories={db.categories}
        allArticles={articles}
      />
      <main className="flex-1 bg-[#f7f7f7] py-14 px-4">
        <AccountForm mode="register" />
      </main>
      <SiteFooter
        settings={db.settings}
        categories={db.categories}
        latestArticles={articles.slice(0, 3)}
      />
    </div>
  );
}
