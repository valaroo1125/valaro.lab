import React from "react";

export default function LaptopMockup({ screen }) {
  return (
    <div className="w-full max-w-[230px]">
      <div
        className="rounded-t-[10px] p-[5px] pb-0"
        style={{
          background: "#151515",
          border: "1px solid rgba(255,255,255,0.14)",
          borderBottom: "none",
        }}
      >
        <div className="w-full overflow-hidden" style={{ aspectRatio: "16/10", background: "#000000" }}>
          {screen && (
            <img
              src={screen}
              alt=""
              className="w-full h-full object-cover object-top"
              loading="lazy"
            />
          )}
        </div>
      </div>
      <div
        className="rounded-b-[5px]"
        style={{
          height: 8,
          marginLeft: "-6%",
          width: "112%",
          background: "#1e1e1e",
          border: "1px solid rgba(255,255,255,0.10)",
        }}
      />
    </div>
  );
}
