import { readDb } from "@/lib/db";
import ArticleEditor from "@/components/admin/ArticleEditor";

export const dynamic = "force-dynamic";

export default async function NewArticlePage() {
  const db = await readDb();
  return <ArticleEditor categories={db.categories} />;
}
