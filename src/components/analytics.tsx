"use client";

import Script from "next/script";
import Link from "next/link";
import { useEffect, useState } from "react";

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, values: Record<string, string> = {}) {
  window.gtag?.("event", event, {
    ...values,
    page_location: window.location.origin + window.location.pathname,
    page_referrer: "",
  });
}

export function Analytics() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const validId = gaId && /^G-[A-Z0-9]+$/.test(gaId) ? gaId : undefined;
  const [consent, setConsent] = useState<string | null>("pending");
  const [settingsOpen, setSettingsOpen] = useState(false);
  useEffect(() => {
    if (validId) {
      try {
        setConsent(localStorage.getItem("fama-analytics-consent"));
      } catch {
        setConsent(null);
      }
    }
    function recordClick(event: MouseEvent) {
      const element = (event.target as Element).closest<HTMLElement>(
        "[data-event]",
      );
      if (element?.dataset.event)
        track(
          element.dataset.event,
          element.dataset.category
            ? { category: element.dataset.category }
            : {},
        );
    }
    document.addEventListener("click", recordClick);
    return () => document.removeEventListener("click", recordClick);
  }, [validId]);
  function choose(value: "accepted" | "rejected") {
    try {
      localStorage.setItem("fama-analytics-consent", value);
    } catch {
      /* A preferência continua válida nesta página. */
    }
    setConsent(value);
    setSettingsOpen(false);
    if (value === "rejected" && window.gtag) {
      window.gtag("consent", "update", { analytics_storage: "denied" });
      location.reload();
    }
  }
  if (!validId) return null;
  return (
    <>
      {consent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${validId}`}
            strategy="afterInteractive"
          />
          <Script
            id="fama-analytics"
            strategy="afterInteractive"
          >{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${validId}',{send_page_view:false,page_location:location.origin+location.pathname,page_referrer:''});`}</Script>
        </>
      )}
      {(consent === null || settingsOpen) && (
        <aside
          className="consent-banner"
          aria-label="Preferências de privacidade"
        >
          <p>
            Podemos usar cookies de análise para entender o uso do catálogo?{" "}
            <Link href="/politica-de-privacidade">
              Saiba como tratamos seus dados.
            </Link>
          </p>
          <div>
            <button
              className="button button-secondary"
              onClick={() => choose("rejected")}
            >
              Recusar
            </button>
            <button
              className="button button-primary"
              onClick={() => choose("accepted")}
            >
              Aceitar análise
            </button>
          </div>
        </aside>
      )}
      {consent !== "pending" && consent !== null && (
        <button
          className="privacy-settings"
          onClick={() => setSettingsOpen(true)}
        >
          Preferências de cookies
        </button>
      )}
    </>
  );
}
