import React from "react";

export default function ScrollProgressLine({ progress = 0, className = "" }) {
  return (
    <div className={`h-px w-full bg-white/15 ${className}`}>
      <div
        className="h-px bg-white transition-[width] duration-150 ease-out"
        style={{ width: `${12 + progress * 88}%` }}
      />
    </div>
  );
}
