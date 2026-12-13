import React from "react";

export default function PartnerTile({ src, alt }) {
  return (
    <div className="w-[40vw] shrink-0 sm:w-[26vw] lg:w-auto">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover"
        style={{ aspectRatio: "1/1" }}
      />
    </div>
  );
}
