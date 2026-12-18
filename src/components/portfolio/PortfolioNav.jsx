import React from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/lib/LanguageContext";

export default function PortfolioNav() {
  const { t } = useLanguage();

  const items = [
    { label: t.portfolio.navWebsites, to: "/portfolio/websites" },
    { label: t.portfolio.navResults, to: "/portfolio/results" },
    { label: t.portfolio.navExamples, to: "/portfolio/examples" },
  ];

  const backClass =
    "flex items-center gap-2 text-[14px] text-white/50 hover:text-white transition-colors duration-300";

  return (
    <div className="relative w-full">
      <div className="flex justify-center">
        <nav
          className="flex items-center gap-1 rounded-full p-1.5"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,255,255,0.82) 0%, rgba(255,255,255,0.60) 100%)",
            backdropFilter: "blur(26px) saturate(180%)",
            WebkitBackdropFilter: "blur(26px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.70)",
            boxShadow:
              "0 10px 34px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.95), inset 0 -1px 0 rgba(255,255,255,0.35)",
          }}
          aria-label="Portfolio sections"
        >
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `px-6 py-2.5 text-[15px] rounded-full transition-colors duration-300 ${
                  isActive ? "text-black font-semibold" : "text-black/55 hover:text-black font-medium"
                }`
              }
              style={({ isActive }) => ({
                fontFamily: "'Inter', sans-serif",
                letterSpacing: "0.01em",
                background: isActive ? "rgba(0,0,0,0.10)" : "transparent",
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <Link
        to="/"
        className={`${backClass} hidden md:flex absolute right-0 top-1/2 -translate-y-1/2`}
      >
        <ArrowLeft size={14} />
        <span>{t.portfolio.back}</span>
      </Link>

      <div className="flex md:hidden justify-end mt-4">
        <Link to="/" className={backClass}>
          <ArrowLeft size={14} />
          <span>{t.portfolio.back}</span>
        </Link>
      </div>
    </div>
  );
}
