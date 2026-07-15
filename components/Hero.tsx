"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Car, Users, Clock, Shield } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    // Check if desktop
    setIsDesktop(window.innerWidth >= 768);

    const handleResize = () => setIsDesktop(window.innerWidth >= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll(".fade-in");
    elements?.forEach((el, index) => {
      setTimeout(() => el.classList.add("visible"), 200 + index * 150);
    });
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        setMousePos({
          x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
          y: ((e.clientY - rect.top) / rect.height - 0.5) * 20,
        });
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      if (section) {
        section.removeEventListener("mousemove", handleMouseMove);
      }
    };
  }, [isDesktop]);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden"
    >
      {/* Animated floating elements - Desktop only */}
      {isDesktop && (
        <>
          <div className="absolute top-20 left-20 w-32 h-32 border border-orange-200/30 rounded-lg rotate-12 animate-pulse hidden md:block" />
          <div className="absolute bottom-32 right-32 w-24 h-24 border border-orange-300/20 rounded-full hidden md:block" />
          <div className="absolute top-1/3 right-1/4 w-16 h-16 border border-orange-200/25 rotate-45 hidden md:block" />
          <div className="absolute bottom-1/4 left-1/3 w-20 h-20 border border-orange-300/15 rounded-lg -rotate-12 hidden md:block" />
        </>
      )}

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        {/* Heading */}
        <h1
          className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-tight"
          style={{
            transform: isDesktop ? `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` : "none",
            transition: isDesktop ? "transform 0.1s ease-out" : "none",
          }}
        >
          <span className="text-gray-900 block">Jelajahi Yogyakarta</span>
          <span
            className="gradient-text block"
            style={{
              transform: isDesktop ? `translate(${mousePos.x * 0.8}px, ${mousePos.y * 0.8}px)` : "none",
              textShadow: "0 0 60px rgba(249, 115, 22, 0.3)",
            }}
          >
            Dengan Kenyamanan Maksimal
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-lg md:text-xl max-w-2xl mx-auto mb-10"
          style={{
            color: '#737373',
            transform: isDesktop ? `translate(${mousePos.x * 0.3}px, ${mousePos.y * 0.3}px)` : "none",
            transition: isDesktop ? "transform 0.15s ease-out" : "none",
          }}
        >
          Armada terawat, sopir profesional, dan harga transparan. Nikmati perjalanan
          santai mengelilingi kota Gudeg dan sekitarnya.
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
          style={{
            transform: isDesktop ? `translate(${mousePos.x * 0.2}px, ${mousePos.y * 0.2}px)` : "none",
            transition: isDesktop ? "transform 0.2s ease-out" : "none",
          }}
        >
          <Link
            href="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm text-white btn-primary"
          >
            <span>Pesan Mobil Sekarang</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/armada"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-sm border-2 hover:bg-orange-50 transition-colors text-primary" style={{ borderColor: '#f97316' }}
            style={{ color: '#1a1a1a', borderColor: '#e5e5e5' }}
          >
            Lihat Armada
          </Link>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 pt-10 border-t"
          style={{
            borderColor: '#e5e5e5',
            transform: isDesktop ? `translate(${mousePos.x * 0.1}px, ${mousePos.y * 0.1}px)` : "none",
            transition: isDesktop ? "transform 0.25s ease-out" : "none",
          }}
        >
          {[
            { icon: Car, value: "15+", label: "Unit Armada" },
            { icon: Users, value: "5000+", label: "Pelanggan Puas" },
            { icon: Clock, value: "24/7", label: "Layanan Siaga" },
            { icon: Shield, value: "100%", label: "Asuransi" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="text-3xl md:text-4xl font-bold text-primary">{stat.value}</p>
              <p className="text-xs mt-2 uppercase tracking-wider" style={{ color: '#737373' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator - Desktop only */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3 hidden md:flex">
        <span className="text-xs uppercase tracking-widest" style={{ color: '#d1d5db' }}>Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-gray-300 to-transparent" />
      </div>
    </section>
  );
}
