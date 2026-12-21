import { readDb } from "@/lib/db";
import ArticlesManager from "@/components/admin/ArticlesManager";

export const dynamic = "force-dynamic";

export default async function AdminArticlesPage() {
  const db = await readDb();
  const articles = [...db.articles].sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
  );
  return (
    <ArticlesManager initialArticles={articles} categories={db.categories} />
  );
}
