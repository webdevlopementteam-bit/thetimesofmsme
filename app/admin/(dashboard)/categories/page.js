import { readDb } from "@/lib/db";
import CategoriesManager from "@/components/admin/CategoriesManager";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const db = await readDb();
  return <CategoriesManager initialCategories={db.categories} />;
}
