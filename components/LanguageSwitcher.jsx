"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { usePathname } from "next/navigation";
import { ChevronUp, Check } from "lucide-react";

export const LANGUAGES = [
  { code: "en", name: "English", native: "English", short: "EN", rtl: false },
  { code: "hi", name: "Hindi", native: "हिन्दी", short: "HI", rtl: false },
  { code: "de", name: "German", native: "Deutsch", short: "DE", rtl: false },
  { code: "fr", name: "French", native: "Français", short: "FR", rtl: false },
  { code: "it", name: "Italian", native: "Italiano", short: "IT", rtl: false },
  { code: "ar", name: "Arabic", native: "العربية", short: "AR", rtl: true },
  { code: "es", name: "Spanish", native: "Español", short: "ES", rtl: false },
  { code: "ja", name: "Japanese", native: "日本語", short: "JA", rtl: false },
  { code: "zh-CN", name: "Chinese", native: "中文", short: "ZH", rtl: false },
  { code: "th", name: "Thai", native: "ไทย", short: "TH", rtl: false },
  { code: "ru", name: "Russian", native: "Русский", short: "RU", rtl: false },
  { code: "pt", name: "Portuguese", native: "Português", short: "PT", rtl: false },
  { code: "tr", name: "Turkish", native: "Türkçe", short: "TR", rtl: false },
  { code: "iw", name: "Hebrew", native: "עברית", short: "HE", rtl: true },
];

// Client-side memory + session cache so repeat switches & navigations are 0ms
const memCache = new Map();

function loadLangCache(langCode) {
  if (memCache.has(langCode)) return memCache.get(langCode);
  try {
    const raw = sessionStorage.getItem(`ttm_tr_${langCode}`);
    const parsed = raw ? JSON.parse(raw) : {};
    const map = new Map(Object.entries(parsed));
    memCache.set(langCode, map);
    return map;
  } catch {
    const map = new Map();
    memCache.set(langCode, map);
    return map;
  }
}

function saveLangCache(langCode, map) {
  try {
    const obj = Object.fromEntries(Array.from(map.entries()).slice(-1500));
    sessionStorage.setItem(`ttm_tr_${langCode}`, JSON.stringify(obj));
  } catch {
    // ignore storage quota
  }
}

export default function LanguageSwitcher({ fullWidth = false }) {
  const [open, setOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState("en");
  const [translating, setTranslating] = useState(false);
  const containerRef = useRef(null);
  const originalNodesRef = useRef(new WeakMap());
  const activeRunRef = useRef(0);
  const pathname = usePathname();

  const collectTextNodes = useCallback(() => {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
      {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent) return NodeFilter.FILTER_REJECT;
          if (
            parent.closest(
              ".notranslate, script, style, noscript, textarea, input, code, pre"
            )
          ) {
            return NodeFilter.FILTER_REJECT;
          }
          const txt = node.nodeValue;
          if (!txt || !txt.trim()) return NodeFilter.FILTER_REJECT;
          // Skip pure numbers / punctuation
          if (/^[\d\s•/|.,:;!?₹$%+-]+$/.test(txt.trim())) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      }
    );

    const nodes = [];
    let curr;
    while ((curr = walker.nextNode())) {
      if (!originalNodesRef.current.has(curr)) {
        originalNodesRef.current.set(curr, curr.nodeValue);
      }
      nodes.push(curr);
    }
    return nodes;
  }, []);

  const translatePageFast = useCallback(
    async (langCode) => {
      const runId = ++activeRunRef.current;
      const nodes = collectTextNodes();

      if (langCode === "en") {
        for (const n of nodes) {
          const orig = originalNodesRef.current.get(n);
          if (orig !== undefined) n.nodeValue = orig;
        }
        setTranslating(false);
        return;
      }

      const langCache = loadLangCache(langCode);

      // Apply cached translations immediately (0ms) and gather missing unique strings
      const missingMap = new Map(); // trimmedOrig -> [{ node, leading, trailing }]
      for (const node of nodes) {
        const rawOrig = originalNodesRef.current.get(node) || node.nodeValue;
        const trimmed = rawOrig.trim();
        const leading = rawOrig.slice(0, rawOrig.indexOf(trimmed));
        const trailing = rawOrig.slice(rawOrig.indexOf(trimmed) + trimmed.length);

        const cached = langCache.get(trimmed);
        if (cached) {
          node.nodeValue = `${leading}${cached}${trailing}`;
        } else {
          if (!missingMap.has(trimmed)) missingMap.set(trimmed, []);
          missingMap.get(trimmed).push({ node, leading, trailing });
        }
      }

      const missingTexts = Array.from(missingMap.keys());
      if (missingTexts.length === 0) {
        setTranslating(false);
        return;
      }

      setTranslating(true);
      try {
        // Send first 45 strings immediately (above-the-fold) + remaining in parallel chunks
        const chunkSize = 45;
        const chunks = [];
        for (let i = 0; i < missingTexts.length; i += chunkSize) {
          chunks.push(missingTexts.slice(i, i + chunkSize));
        }

        await Promise.all(
          chunks.map(async (chunk) => {
            const res = await fetch("/api/translate", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ target: langCode, texts: chunk }),
            });
            if (!res.ok) return;
            const data = await res.json();
            if (activeRunRef.current !== runId) return;

            (data.translations || []).forEach((tr, idx) => {
              const orig = chunk[idx];
              if (!tr || !orig) return;
              langCache.set(orig, tr);
              for (const entry of missingMap.get(orig) || []) {
                entry.node.nodeValue = `${entry.leading}${tr}${entry.trailing}`;
              }
            });
          })
        );

        if (activeRunRef.current === runId) {
          saveLangCache(langCode, langCache);
        }
      } finally {
        if (activeRunRef.current === runId) {
          setTranslating(false);
        }
      }
    },
    [collectTextNodes]
  );

  // Sync across header & drawer instances + re-translate when navigating routes
  useEffect(() => {
    const saved = localStorage.getItem("ttm_lang") || "en";
    const valid = LANGUAGES.find((l) => l.code === saved) || LANGUAGES[0];
    setCurrentLang(valid.code);
    document.documentElement.dir = valid.rtl ? "rtl" : "ltr";

    if (!fullWidth && valid.code !== "en") {
      // Slight tick so new route DOM is painted
      const t = setTimeout(() => {
        translatePageFast(valid.code);
      }, 60);
      return () => clearTimeout(t);
    }
  }, [pathname, fullWidth, translatePageFast]);

  useEffect(() => {
    const onSync = () => {
      const saved = localStorage.getItem("ttm_lang") || "en";
      const valid = LANGUAGES.find((l) => l.code === saved) || LANGUAGES[0];
      setCurrentLang(valid.code);
      document.documentElement.dir = valid.rtl ? "rtl" : "ltr";
    };
    window.addEventListener("ttm-lang-change", onSync);
    return () => window.removeEventListener("ttm-lang-change", onSync);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function applyLanguage(lang) {
    setOpen(false);
    setCurrentLang(lang.code);
    localStorage.setItem("ttm_lang", lang.code);
    document.documentElement.dir = lang.rtl ? "rtl" : "ltr";
    window.dispatchEvent(new Event("ttm-lang-change"));
    translatePageFast(lang.code);
  }

  const active =
    LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <div
      ref={containerRef}
      className={`relative notranslate ${fullWidth ? "w-full" : ""}`}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Select language"
        className={`inline-flex items-center justify-between gap-2 border border-[#cccccc] rounded-lg hover:border-[#ec3535] bg-white px-3.5 font-work text-[15px] font-semibold text-[#333333] transition-colors ${
          fullWidth ? "w-full h-10" : "h-11"
        }`}
      >
        <span className="inline-flex items-center gap-1.5">
          <img
            src={`/flags/${active.code}.png`}
            alt=""
            className={`w-8 h-[22px] object-cover ${
              translating ? "animate-pulse" : ""
            }`}
          />
          <span>{fullWidth ? active.native : active.short}</span>
        </span>
        <ChevronUp
          className={`w-4 h-4 text-[#666666] transition-transform ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      {open && (
        <div
          className={`absolute top-full mt-1.5 bg-white border border-[#eaeaea] shadow-xl z-50 p-2 ${
            fullWidth ? "left-0 right-0" : "left-0 w-[300px] sm:w-[340px]"
          }`}
        >
          <div className="px-2 py-1.5 border-b border-[#eaeaea] mb-1.5 flex items-center justify-between">
            <span className="font-work text-[11px] font-bold uppercase tracking-wider text-[#666666]">
              Select Language (14)
            </span>
            <span className="font-work text-[10px] text-[#ec3535] font-semibold">
              {active.name}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-1 max-h-[320px] overflow-y-auto">
            {LANGUAGES.map((lang) => {
              const isSelected = lang.code === currentLang;
              return (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => applyLanguage(lang)}
                  className={`flex items-center justify-between px-2.5 py-2 text-left text-xs font-work transition-colors ${
                    isSelected
                      ? "bg-[#ec3535] text-white font-semibold"
                      : "hover:bg-[#f7f7f7] text-black"
                  }`}
                >
                  <span className="truncate">
                    <span className="block leading-tight">{lang.native}</span>
                    {lang.native !== lang.name && (
                      <span
                        className={`block text-[10px] ${
                          isSelected ? "text-white/80" : "text-[#777777]"
                        }`}
                      >
                        {lang.name}
                      </span>
                    )}
                  </span>
                  {isSelected && <Check className="w-3.5 h-3.5 shrink-0 ml-1" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
