"use client";

import { useState } from "react";

export default function MarqueeText() {
  const [isPaused, setIsPaused] = useState(false);

  const textItems = [
    "Rental Mobil Yogyakarta",
    "Armada Terawat",
    "Sopir Profesional",
    "Harga Transparan",
    "Layanan 24 Jam",
    "Asuransi Lengkap",
    "Tour Borobudur",
    "Tour Prambanan",
    "Jogja City Tour",
    "Free WiFi di Mobil",
    "GPS Navigation",
    "AC Dingin",
    "Antar Jemput",
    "Best Service",
    "Trusted Partner",
  ];

  return (
    <div
      className="py-6 overflow-hidden relative"
      style={{ background: "linear-gradient(90deg, #f97316, #fb923c, #f97316, #fb923c)" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 z-10" style={{ background: "linear-gradient(to right, white, transparent)" }} />

      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 z-10" style={{ background: "linear-gradient(to left, white, transparent)" }} />

      {/* Scrolling text */}
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `marqueeScroll ${isPaused ? 'paused' : 'running'} 30s linear infinite`,
        }}
      >
        {/* First set */}
        <div className="flex items-center gap-6 md:gap-8 pr-6 md:pr-8">
          {textItems.map((item, index) => (
            <span key={`1-${index}`} className="flex items-center gap-2 md:gap-4 text-white font-semibold text-xs md:text-sm">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>

        {/* Duplicate for seamless loop */}
        <div className="flex items-center gap-6 md:gap-8 pr-6 md:pr-8">
          {textItems.map((item, index) => (
            <span key={`2-${index}`} className="flex items-center gap-2 md:gap-4 text-white font-semibold text-xs md:text-sm">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-white flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      <style jsx global>{`
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </div>
  );
}
