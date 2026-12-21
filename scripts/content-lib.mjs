import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const DB_PATH = path.join(ROOT, "data", "db.json");
export const UPLOADS = path.join(ROOT, "public", "uploads");

export const readJson = (file) => JSON.parse(fs.readFileSync(file, "utf8"));

export function backupDb() {
  if (!fs.existsSync(DB_PATH)) return null;
  const dir = path.join(ROOT, "data", "backups");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, `db-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  fs.copyFileSync(DB_PATH, file);
  return file;
}

export function saveDb(db) {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(`${DB_PATH}.tmp`, JSON.stringify(db, null, 2), "utf8");
  fs.renameSync(`${DB_PATH}.tmp`, DB_PATH);
}
