import { notFound } from "next/navigation";
import { readDb } from "@/lib/db";
import ArticleEditor from "@/components/admin/ArticleEditor";

export const dynamic = "force-dynamic";

export default async function EditArticlePage({ params }) {
  const { id } = await params;
  const db = await readDb();
  const article = db.articles.find((a) => a.id === id);
  if (!article) notFound();

  return <ArticleEditor initialArticle={article} categories={db.categories} />;
}
