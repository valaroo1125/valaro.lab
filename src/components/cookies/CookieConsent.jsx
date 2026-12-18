import React, { useState, useCallback, useEffect } from "react";
import CookieBanner from "@/components/cookies/CookieBanner";
import CookieSettingsModal from "@/components/cookies/CookieSettingsModal";

const STORAGE_KEY = "valaro_cookie_consent_v3";

function readStoredConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return typeof parsed.analytics === "boolean" ? parsed : null;
  } catch {
    return null;
  }
}

// Google Consent Mode v2 — tells the scripts on the page what the visitor allowed
function pushConsentSignal(analyticsGranted) {
  window.dataLayer = window.dataLayer || [];
  const gtag =
    window.gtag ||
    function () {
      window.dataLayer.push(arguments);
    };
  const value = analyticsGranted ? "granted" : "denied";
  gtag("consent", "update", {
    analytics_storage: value,
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
  });
}

export default function CookieConsent() {
  const [consent, setConsent] = useState(readStoredConsent);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [analytics, setAnalytics] = useState(consent ? consent.analytics : false);

  // dataLayer is empty on every page load, so a saved choice is reported again
  useEffect(() => {
    if (consent) pushConsentSignal(consent.analytics);
  }, [consent]);

  // Any "Cookie settings" control in the app reopens the panel
  useEffect(() => {
    const open = () => {
      setAnalytics(consent ? consent.analytics : false);
      setSettingsOpen(true);
    };
    window.addEventListener("valaro:cookie-settings", open);
    return () => window.removeEventListener("valaro:cookie-settings", open);
  }, [consent]);

  const save = useCallback((analyticsValue) => {
    const next = {
      necessary: true,
      analytics: analyticsValue,
      date: new Date().toISOString(),
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // storage unavailable — still dismiss for this visit
    }
    setConsent(next);
    setSettingsOpen(false);
  }, []);

  if (settingsOpen) {
    return (
      <CookieSettingsModal
        analytics={analytics}
        setAnalytics={setAnalytics}
        onAllowAll={() => save(true)}
        onRejectAll={() => save(false)}
        onConfirm={() => save(analytics)}
        onClose={() => setSettingsOpen(false)}
      />
    );
  }

  if (consent) return null;

  return (
    <CookieBanner
      onAcceptAll={() => save(true)}
      onRejectAll={() => save(false)}
      onOpenSettings={() => setSettingsOpen(true)}
    />
  );
}
