import React from "react";
import Navbar from "@/components/Navbar";
import PortfolioNav from "@/components/portfolio/PortfolioNav";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/LanguageContext";

export default function Examples() {
  const { t } = useLanguage();
  const p = t.portfolio;

  return (
    <div className="min-h-screen w-full" style={{ background: "#050505" }}>
      <Navbar />

      <div className="w-full pt-24 lg:pt-28 px-6">
        <PortfolioNav />
      </div>

      <div className="flex flex-col items-center justify-center text-center px-6 py-28 lg:py-36">
        <div className="inline-block border border-white/10 px-6 py-2 text-[13px] text-white/30 tracking-widest uppercase mb-6">
          {p.comingSoon}
        </div>
        <p className="text-white/25 text-[15px] leading-relaxed max-w-md" style={{ fontFamily: "'Inter', sans-serif" }}>
          {p.comingDesc}
        </p>
      </div>

      <Footer />
    </div>
  );
}
