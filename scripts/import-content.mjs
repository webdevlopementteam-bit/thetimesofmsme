// Loads a file made by content:export. Usage: npm run content:import -- <file>
// Articles in the file are added or updated; other articles, subscribers,
// messages and reader accounts on this server stay as they are.
import fs from "fs";
import os from "os";
import path from "path";
import { execFileSync } from "child_process";
import { DB_PATH, UPLOADS, backupDb, readJson, saveDb } from "./content-lib.mjs";

const file = process.argv[2];
if (!file || !fs.existsSync(file)) {
  console.error("Usage: npm run content:import -- content-export-YYYY-MM-DD.tar.gz");
  process.exit(1);
}
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "content-import-"));
try {
  execFileSync("tar", ["-xzf", path.resolve(file), "-C", tmp]);
  const content = readJson(path.join(tmp, "content.json"));
  // Images first, so no article ever points to a missing file
  fs.mkdirSync(UPLOADS, { recursive: true });
  fs.cpSync(path.join(tmp, "uploads"), UPLOADS, { recursive: true });

  const backup = backupDb();
  const db = backup ? readJson(DB_PATH) : { articles: [], categories: [], subscribers: [], messages: [] };
  const merge = (mine, theirs) => [
    ...theirs,
    ...mine.filter((m) => !theirs.some((t) => t.id === m.id || t.slug === m.slug)),
  ];
  db.articles = merge(db.articles, content.articles).sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt)
  );
  db.categories = merge(db.categories, content.categories);
  db.settings = content.settings;
  saveDb(db);
  console.log(`Imported ${content.articles.length} articles; the site now has ${db.articles.length}.${backup ? ` Backup: ${backup}` : ""}`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
