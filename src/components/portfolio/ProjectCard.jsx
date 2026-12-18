import React from "react";
import { ArrowUpRight } from "lucide-react";
import LaptopMockup from "@/components/portfolio/LaptopMockup";

export default function ProjectCard({ project, className = "" }) {
  return (
    <article
      className={`relative flex flex-col overflow-hidden ${className}`}
      style={{
        backgroundImage: `url(${project.bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: 0,
        minHeight: 360,
      }}
    >
      {/* Keeps the labels readable over the texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.08) 38%, rgba(0,0,0,0.58) 100%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-start justify-between gap-3 px-5 pt-5">
        <span className="text-white/75 text-[12px]" style={{ fontFamily: "'Inter', sans-serif" }}>
          {project.type}
        </span>
        <span
          className="text-white/55 text-[12px]"
          style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace" }}
        >
          {project.index}
        </span>
      </div>

      <div className="relative z-10 flex-1 flex items-end justify-center px-6 pt-10 pb-6">
        <LaptopMockup screen={project.screen} />
      </div>

      <div className="relative z-10 px-5 pb-6">
        <div className="flex items-center gap-1.5">
          <h3 className="text-white font-bold text-[17px]" style={{ fontFamily: "'Inter', sans-serif" }}>
            {project.title}
          </h3>
          <ArrowUpRight size={16} className="text-white" />
        </div>
        <p className="text-white/70 text-[13px] leading-relaxed mt-2" style={{ fontFamily: "'Inter', sans-serif" }}>
          {project.desc}
        </p>
      </div>
    </article>
  );
}
