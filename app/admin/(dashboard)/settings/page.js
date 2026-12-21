import { readDb } from "@/lib/db";
import SettingsManager from "@/components/admin/SettingsManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const db = await readDb();
  return <SettingsManager initialSettings={db.settings} />;
}
