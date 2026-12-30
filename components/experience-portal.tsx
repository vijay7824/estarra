"use client";

import { useEffect, useRef } from "react";
import Script from "next/script";

declare global {
  interface Window {
    initEstarraExperience?: () => () => void;
    lucide?: { createIcons: () => void };
  }
}

export default function ExperiencePortal({ bodyHtml }: { bodyHtml: string }) {
  const cleanupRef = useRef<(() => void) | null>(null);
  const initializedRef = useRef(false);

  const tryInit = () => {
    if (initializedRef.current) return;
    if (typeof window !== "undefined" && typeof window.initEstarraExperience === "function") {
      initializedRef.current = true;
      cleanupRef.current = window.initEstarraExperience();
      if (window.lucide) {
        window.lucide.createIcons();
      }
    }
  };

  useEffect(() => {
    tryInit();
    return () => {
      initializedRef.current = false;
      if (cleanupRef.current) {
        cleanupRef.current();
        cleanupRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <Script
        src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          if (window.lucide) window.lucide.createIcons();
        }}
      />
      <Script
        src="/experience-portal.js"
        strategy="afterInteractive"
        onLoad={tryInit}
      />
      <div
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
      />
    </>
  );
}

