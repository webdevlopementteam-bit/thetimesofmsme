"use client";

import { useState, useEffect } from "react";

export default function SafeImage({
  src,
  mobileSrc,
  alt,
  className = "",
  fallbackLabel = "THE TIMES OF MSME",
}) {
  const [failed, setFailed] = useState(false);

  const desktopUrl = (src || "").trim() || (mobileSrc || "").trim();
  const mobileUrl = (mobileSrc || "").trim() || (src || "").trim();

  useEffect(() => {
    setFailed(false);
  }, [desktopUrl, mobileUrl]);

  if (!desktopUrl || failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#1f242d] via-[#2b303b] to-[#3f1616] text-white select-none ${className}`}
        aria-label={alt || fallbackLabel}
      >
        <div className="px-4 text-center">
          <span className="block font-work text-[10px] uppercase tracking-[0.22em] text-[#ec3535] font-bold mb-1">
            The Times of MSME
          </span>
          <span className="block font-serif-editorial text-xs sm:text-sm text-white/80 line-clamp-2">
            {alt || fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  if (mobileUrl && mobileUrl !== desktopUrl) {
    return (
      <picture className="contents">
        <source media="(max-width: 767px)" srcSet={mobileUrl} />
        <img
          src={desktopUrl}
          alt={alt || "Article image"}
          className={className}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </picture>
    );
  }

  return (
    <img
      src={desktopUrl}
      alt={alt || "Article image"}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
