import { readDb } from "@/lib/db";
import SubscribersManager from "@/components/admin/SubscribersManager";

export const dynamic = "force-dynamic";

export default async function AdminSubscribersPage() {
  const db = await readDb();
  return (
    <SubscribersManager
      initialSubscribers={db.subscribers || []}
      initialMessages={db.messages || []}
    />
  );
}
