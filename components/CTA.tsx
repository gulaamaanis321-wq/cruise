"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";

export default function CTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll(".fade-in");
    elements?.forEach((el, index) => {
      setTimeout(() => el.classList.add("visible"), 200 + index * 150);
    });
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="fade-in relative rounded-3xl overflow-hidden p-12 md:p-16 text-center border glass">
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">
              Siap Jelajahi Yogyakarta?
            </h2>
            <p className="text-lg mb-8 max-w-xl mx-auto" style={{ color: '#737373' }}>
              Hubungi kami sekarang untuk booking mobil atau konsultasi itinerary perjalananmu.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/booking"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white btn-primary"
              >
                <span>Booking Sekarang</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="tel:+6281234567890"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 hover:bg-orange-50 transition-colors text-primary" style={{ borderColor: '#f97316' }}
                style={{ color: '#1a1a1a', borderColor: '#e5e5e5' }}
              >
                <Phone className="w-4 h-4" />
                <span>+62 812-3456-7890</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
