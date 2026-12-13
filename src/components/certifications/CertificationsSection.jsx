import React, { useEffect, useRef, useState } from "react";
import PartnerTile from "./PartnerTile";
import { useLanguage } from "@/lib/LanguageContext";

const FILES =
  "https://base44.app/api/apps/6a341209f510fd74c1fecf1f/files/mp/public/6a341209f510fd74c1fecf1f";

const PARTNERS = [
  {
    key: "google",
    alt: "Google Partner Premier 2026",
    src: `${FILES}/d2638f5f19596a0be06bec6bffe97711_google-partner-premier-2026.png`,
  },
  {
    key: "meta",
    alt: "Meta Business Partner",
    src: `${FILES}/085491d81b20b5c2579560a6cce57049_meta-business-partner.png`,
  },
  {
    key: "facebook",
    alt: "Facebook Blueprint Certification",
    src: `${FILES}/9e23fdc56469d163c9e7269fb2c60835_facebook-blueprint.png`,
  },
  {
    key: "tiktok",
    alt: "TikTok Academy",
    src: `${FILES}/9f1b7089d21c8956434e60156a5874d4_tiktok-academy.png`,
  },
  {
    key: "pinterest",
    alt: "Pinterest Advertising Essentials",
    src: `${FILES}/64620d0c3f1bd6e5246473a542656b9f_pinterest-essentials.png`,
  },
  {
    key: "youtube",
    alt: "YouTube Partner Certified 2025",
    src: `${FILES}/5dee93694cb5a0667adf6843a2159572_youtube-partner-certified.png`,
  },
];

const GUTTER = "clamp(12px, 1.8vw, 28px)";

export default function CertificationsSection() {
  const { t } = useLanguage();
  const scrollerRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [autoScroll, setAutoScroll] = useState(true);

  // Very slow self-scroll on mobile / tablet — stops as soon as the visitor takes control
  useEffect(() => {
    if (!autoScroll) return;
    const el = scrollerRef.current;
    if (!el) return;
    if (window.matchMedia("(min-width: 1024px)").matches) return;

    const id = window.setInterval(() => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      if (el.scrollLeft >= max - 1) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollLeft += 1;
      }
    }, 70);

    return () => window.clearInterval(id);
  }, [autoScroll]);

  const handleScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  return (
    <section
      className="w-full px-6 md:px-12 py-16 md:py-24"
      style={{ background: "#050505" }}
      aria-label="Certifications and partnerships"
    >
      <div className="max-w-6xl mx-auto">
        <p
          className="text-white mb-6"
          style={{ fontSize: "clamp(1.2rem, 1.6vw, 1.6rem)", fontWeight: 700 }}
        >
          {t.certifications.title}
        </p>

        <div
          ref={scrollerRef}
          onScroll={handleScroll}
          onPointerDown={() => setAutoScroll(false)}
          onTouchStart={() => setAutoScroll(false)}
          onWheel={() => setAutoScroll(false)}
          className="no-scrollbar flex overflow-x-auto lg:grid lg:grid-cols-6 lg:overflow-visible"
          style={{ gap: GUTTER }}
        >
          {PARTNERS.map((partner) => (
            <PartnerTile key={partner.key} src={partner.src} alt={partner.alt} />
          ))}
        </div>

        {/* Scroll progress line — mobile / tablet only */}
        <div className="lg:hidden mt-5 h-px w-full bg-white/15">
          <div
            className="h-px bg-white transition-[width] duration-150 ease-out"
            style={{ width: `${12 + progress * 88}%` }}
          />
        </div>
      </div>
    </section>
  );
}
