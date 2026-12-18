import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/lib/LanguageContext";

export default function LegalLayout({ doc }) {
  const { t } = useLanguage();

  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ background: "#050505", fontFamily: "'Inter', sans-serif" }}
    >
      <Navbar />

      <div className="w-full pt-24 lg:pt-28 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto flex justify-end">
          <Link
            to="/"
            className="flex items-center gap-2 text-[14px] text-white/50 hover:text-white transition-colors duration-300"
          >
            <ArrowLeft size={14} />
            <span>{t.portfolio.back}</span>
          </Link>
        </div>
      </div>

      <main className="flex-1 w-full px-6 lg:px-12 py-12 lg:py-20">
        <div className="max-w-3xl mx-auto">
          <h1
            className="text-white font-black leading-tight"
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3.5rem)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
            }}
          >
            {doc.title}
          </h1>
          <p className="mt-4 text-white/30 text-[13px]">{doc.updated}</p>

          <div className="mt-12 lg:mt-16 flex flex-col gap-9">
            {doc.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-white text-[16px] lg:text-[18px] font-bold">
                  {section.heading}
                </h2>
                <p className="mt-2 text-white/50 text-[14px] lg:text-[15px] leading-relaxed">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
