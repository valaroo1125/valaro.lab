import React from "react";
import Navbar from "@/components/Navbar";
import PortfolioNav from "@/components/portfolio/PortfolioNav";
import ProjectCard from "@/components/portfolio/ProjectCard";
import ScrollProgressLine from "@/components/ScrollProgressLine";
import Footer from "@/components/Footer";
import useHorizontalAutoScroll from "@/hooks/useHorizontalAutoScroll";
import { useLanguage } from "@/lib/LanguageContext";
import { getProjects } from "@/data/portfolioProjects";

export default function Websites() {
  const { lang } = useLanguage();
  const projects = getProjects(lang);
  const { ref, progress, onScroll, stop } = useHorizontalAutoScroll();

  return (
    <div className="min-h-screen w-full" style={{ background: "#050505" }}>
      <Navbar />

      <div className="w-full pt-24 lg:pt-28 px-6">
        <PortfolioNav />
      </div>

      <div className="px-6 md:px-10 lg:px-14 py-10 lg:py-14">
        <div
          ref={ref}
          onScroll={onScroll}
          onPointerDown={stop}
          onTouchStart={stop}
          onWheel={stop}
          className="no-scrollbar flex items-stretch overflow-x-auto lg:grid lg:grid-cols-8 gap-4 md:gap-5 max-w-[1500px] mx-auto"
        >
          {projects.map((project, i) => (
            <ProjectCard
              key={project.title}
              project={project}
              className={`w-[82vw] shrink-0 sm:w-[58vw] lg:w-auto lg:col-span-2 ${i === 4 ? "lg:col-start-4" : ""}`}
            />
          ))}
        </div>

        <ScrollProgressLine
          progress={progress}
          className="lg:hidden max-w-[1500px] mx-auto mt-5"
        />
      </div>

      <Footer />
    </div>
  );
}
