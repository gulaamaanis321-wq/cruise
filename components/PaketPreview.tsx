"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, CheckCircle, Star } from "lucide-react";

const packages = [
  {
    id: 1,
    title: "Jogja City Tour",
    destinations: ["Malioboro", "Tugu Yogyakarta", "Beringharjo", "Alun-alun"],
    duration: "8 Jam",
    price: 450000,
    includes: ["Mobil + Sopir", "Bensin", "Parkir"],
    image: "https://images.unsplash.com/photo-1580743271820-6d8a2e739d76?w=800&q=80",
  },
  {
    id: 2,
    title: "Borobudur Sunrise",
    destinations: ["Borobudur", "Punthuk Setumbu", "Mendut"],
    duration: "Full Day",
    price: 750000,
    includes: ["Mobil + Sopir", "Bensin", "Parkir", "Tiket Masuk"],
    image: "https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?w=800&q=80",
  },
  {
    id: 3,
    title: "Prambanan Temple Tour",
    destinations: ["Prambanan", "Ratu Boko", "Plaosan"],
    duration: "6 Jam",
    price: 600000,
    includes: ["Mobil + Sopir", "Bensin", "Parkir"],
    image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80",
  },
];

export default function PaketPreview() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    });

    const elements = sectionRef.current?.querySelectorAll(".fade-in");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <section ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="fade-in text-xs font-medium tracking-widest uppercase mb-4 text-primary">
            Paket Tour
          </p>
          <h2 className="fade-in text-3xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">
            Tour Terpopuler di Yogyakarta
          </h2>
          <p className="fade-in text-lg max-w-xl mx-auto" style={{ color: '#737373' }}>
            Pilih paket tour siap pakai atau custom sesuai keinginanmu.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className="fade-in group rounded-2xl overflow-hidden border card-hover glass"
              style={{ borderColor: '#e5e5e5' }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">{pkg.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Destinations */}
                <div className="flex items-start gap-2 mb-4">
                  <MapPin className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                  <div className="flex flex-wrap gap-1">
                    {pkg.destinations.map((dest) => (
                      <span key={dest} className="text-xs" style={{ color: '#737373' }}>
                        {dest}
                        {dest !== pkg.destinations[pkg.destinations.length - 1] && ","}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2 mb-4 text-sm" style={{ color: '#737373' }}>
                  <Clock className="w-4 h-4" />
                  <span>{pkg.duration}</span>
                </div>

                {/* Includes */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {pkg.includes.map((item) => (
                    <span key={item} className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-green-50 text-green-600">
                      <CheckCircle className="w-3 h-3" />
                      {item}
                    </span>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t" style={{ borderColor: '#e5e5e5' }}>
                  <div>
                    <p className="text-sm" style={{ color: '#737373' }}>Mulai dari</p>
                    <p className="text-xl font-bold text-primary">{formatPrice(pkg.price)}</p>
                  </div>
                  <Link
                    href={`/booking?package=${pkg.id}`}
                    className="px-4 py-2 rounded-full btn-primary text-white text-sm font-medium"
                  >
                    Detail
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="fade-in text-center">
          <Link
            href="/paket"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover transition-colors font-medium"
          >
            <span>Lihat Semua Paket</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
