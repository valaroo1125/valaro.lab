import React from "react";
import useHorizontalAutoScroll from "@/hooks/useHorizontalAutoScroll";
import ScrollProgressLine from "@/components/ScrollProgressLine";

const FILES = "https://base44.app/api/apps/6a341209f510fd74c1fecf1f/files/mp/public/6a341209f510fd74c1fecf1f";

const LOGOS = [
  { src: `${FILES}/6f4c3d3fc91597ad18f3e15a603974c1_logo-acoperishome.png`, alt: "AcoperisHome" },
  { src: `${FILES}/3549ec66ffcadb560e05f53a3ea728a9_logo-vmzinc.png`, alt: "VMZINC" },
  { src: `${FILES}/14e46f33f5d16ad2c65138f464450336_logo-acaju.png`, alt: "ACAJU" },
  { src: `${FILES}/6f9bc66e1cad1713b7918b12eccad887_logo-iris.png`, alt: "Florăria Iris" },
  { src: `${FILES}/52d33573f16e6018c1097f1f1cf82341_logo-mmm-garage.png`, alt: "MMM Garage" },
  { src: `${FILES}/fd026bd4f467bfe691ce871675a1d480_logo-toff.png`, alt: "TOFF" },
  { src: `${FILES}/99f0688edebd6e877b423a0c0ac86145_logo-made-by-society.jpg`, alt: "Made by Society" },
  { src: `${FILES}/2e947fd345e5bfc77fba636c74e0d115_logo-wpp-performance.png`, alt: "WPP Performance" },
];

export default function ClientLogos() {
  const { ref, progress, onScroll, stop } = useHorizontalAutoScroll();

  return (
    <div className="w-full">
      <div
        ref={ref}
        onScroll={onScroll}
        onPointerDown={stop}
        onTouchStart={stop}
        onWheel={stop}
        className="no-scrollbar flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 md:gap-5"
      >
        {LOGOS.map((logo) => (
          <div
            key={logo.alt}
            className="w-[44vw] shrink-0 overflow-hidden sm:w-[31vw] lg:w-auto"
            style={{ aspectRatio: "1/1", background: "#0e1115", borderRadius: 20 }}
          >
            <img
              src={logo.src}
              alt={logo.alt}
              className="w-full h-full object-contain p-5 md:p-7"
              style={{ mixBlendMode: "screen" }}
              loading="lazy"
            />
          </div>
        ))}
      </div>

      <ScrollProgressLine progress={progress} className="lg:hidden mt-5" />
    </div>
  );
}
