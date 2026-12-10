"use client";

import Script from "next/script";
import { useEffect, useState } from "react";

const STORAGE_KEY = "clarixforge_analytics_consent";

export function ConsentAnalytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const [consent, setConsent] = useState<"granted" | "denied" | "unset">("granted");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "granted" || saved === "denied") {
        setConsent(saved);
      } else {
        setConsent("unset");
      }
    } catch {
      setConsent("unset");
    }
  }, []);

  function saveChoice(choice: "granted" | "denied") {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {
      // Ignore storage failures
    }
    setConsent(choice);
  }

  return (
    <>
      {consent === "granted" && gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      ) : null}

      {consent === "unset" ? (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-xl rounded-2xl border border-white/15 bg-[#111115]/95 p-4 shadow-2xl backdrop-blur-xl sm:left-6 sm:right-auto"
        >
          <p className="text-xs leading-relaxed text-[#A1A1AA]">
            We use essential storage for site functionality and optional analytics only if you
            accept. Read our{" "}
            <a href="/privacy-policy" className="text-[#F5C77E] underline">
              Privacy Policy
            </a>
            .
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => saveChoice("granted")}
              className="cf-accent-btn rounded-full px-4 py-1.5 text-xs font-semibold"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => saveChoice("denied")}
              className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white"
            >
              Essential Only
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
