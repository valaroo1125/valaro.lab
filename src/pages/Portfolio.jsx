import React from "react";
import Navbar from "@/components/Navbar";
import PortfolioNav from "@/components/portfolio/PortfolioNav";
import ClientLogos from "@/components/portfolio/ClientLogos";
import Footer from "@/components/Footer";

export default function Portfolio() {
  return (
    <div
      className="min-h-screen w-full flex flex-col"
      style={{ background: "#050505", fontFamily: "'Inter', sans-serif" }}
    >
      <Navbar />

      <div className="w-full pt-24 lg:pt-28 px-6">
        <PortfolioNav />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-6 py-16 lg:py-24">
        <div className="w-full max-w-5xl">
          <ClientLogos />
        </div>
      </div>

      <Footer />
    </div>
  );
}
