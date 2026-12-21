// Packs articles, categories, settings and uploaded images into one file.
// Usage: npm run content:export
// Subscribers, messages and reader accounts are personal data: not included.
import fs from "fs";
import os from "os";
import path from "path";
import { execFileSync } from "child_process";
import { DB_PATH, ROOT, UPLOADS, readJson } from "./content-lib.mjs";

const { articles, categories, settings } = readJson(DB_PATH);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "content-export-"));
try {
  fs.writeFileSync(path.join(tmp, "content.json"), JSON.stringify({ articles, categories, settings }, null, 2));
  if (fs.existsSync(UPLOADS)) fs.cpSync(UPLOADS, path.join(tmp, "uploads"), { recursive: true });
  else fs.mkdirSync(path.join(tmp, "uploads"));
  const out = path.join(ROOT, `content-export-${new Date().toISOString().slice(0, 10)}.tar.gz`);
  execFileSync("tar", ["-czf", out, "-C", tmp, "content.json", "uploads"], {
    env: { ...process.env, COPYFILE_DISABLE: "1" }, // no macOS "._" files
  });
  console.log(`${articles.length} articles, ${fs.readdirSync(path.join(tmp, "uploads")).length} images -> ${out} (${(fs.statSync(out).size / 1048576).toFixed(1)} MB)`);
} finally {
  fs.rmSync(tmp, { recursive: true, force: true });
}
