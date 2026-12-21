import { NextResponse } from "next/server";

const ALLOWED_LANGS = new Set([
  "en",
  "hi",
  "de",
  "fr",
  "it",
  "ar",
  "es",
  "ja",
  "zh-CN",
  "th",
  "ru",
  "pt",
  "tr",
  "iw",
  "he",
]);

const cache = new Map();

async function fetchGoogleTranslate(queryText, target) {
  const tl = target === "he" ? "iw" : target;
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${encodeURIComponent(
    tl
  )}&dt=t&q=${encodeURIComponent(queryText)}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) throw new Error("Translation upstream failed");
  const data = await res.json();
  if (!Array.isArray(data?.[0])) return queryText;
  return data[0].map((part) => part?.[0] || "").join("");
}

async function translateSingle(text, target) {
  const key = `${target}::${text}`;
  if (cache.has(key)) return cache.get(key);
  try {
    const out = await fetchGoogleTranslate(text, target);
    if (cache.size > 10000) cache.clear();
    cache.set(key, out);
    return out;
  } catch {
    return text;
  }
}

async function translateBatch(items, target) {
  // Collapse internal newlines so each item is 1 line
  const normalized = items.map((s) => s.replace(/\s*\n+\s*/g, " ").trim());
  const joined = normalized.join("\n");

  try {
    const translatedBlock = await fetchGoogleTranslate(joined, target);
    const lines = translatedBlock.split("\n");
    if (lines.length === items.length) {
      return lines.map((line, i) => {
        const val = line.trim() || items[i];
        cache.set(`${target}::${items[i]}`, val);
        return val;
      });
    }
  } catch {
    // Fall through to parallel individual calls
  }

  return Promise.all(items.map((item) => translateSingle(item, target)));
}

export async function POST(request) {
  try {
    const { target, texts } = await request.json();
    if (!ALLOWED_LANGS.has(target) || target === "en") {
      return NextResponse.json({ translations: texts || [] });
    }
    if (!Array.isArray(texts) || texts.length === 0) {
      return NextResponse.json({ translations: [] });
    }

    const input = texts.slice(0, 250).map((t) => String(t || ""));
    const results = new Array(input.length);
    const uncachedMap = new Map(); // text -> [indices]

    for (let i = 0; i < input.length; i++) {
      const txt = input[i];
      if (!txt.trim()) {
        results[i] = txt;
        continue;
      }
      const cached = cache.get(`${target}::${txt}`);
      if (cached !== undefined) {
        results[i] = cached;
      } else {
        if (!uncachedMap.has(txt)) uncachedMap.set(txt, []);
        uncachedMap.get(txt).push(i);
      }
    }

    const uncachedList = Array.from(uncachedMap.keys());
    if (uncachedList.length > 0) {
      // Group into character-bounded batches (~2200 chars each) and run in parallel
      const batches = [];
      let current = [];
      let currentLen = 0;

      for (const item of uncachedList) {
        if (current.length >= 25 || currentLen + item.length > 2200) {
          if (current.length) batches.push(current);
          current = [item];
          currentLen = item.length;
        } else {
          current.push(item);
          currentLen += item.length + 1;
        }
      }
      if (current.length) batches.push(current);

      const translatedBatches = await Promise.all(
        batches.map((b) => translateBatch(b, target))
      );

      let bIdx = 0;
      for (const batchOut of translatedBatches) {
        for (const tr of batchOut) {
          const orig = uncachedList[bIdx++];
          for (const pos of uncachedMap.get(orig) || []) {
            results[pos] = tr;
          }
        }
      }
    }

    return NextResponse.json({ translations: results });
  } catch {
    return NextResponse.json(
      { error: "Translation service unavailable" },
      { status: 500 }
    );
  }
}
