"use client";

import { useEffect, useRef } from "react";
import { Car, CreditCard, UserCheck, Clock, ShieldCheck, MapPin } from "lucide-react";

const features = [
  {
    icon: Car,
    title: "Armada Terawat",
    description: "Semua mobil dirawat secara rutin untuk keamanan dan kenyamanan maksimal.",
  },
  {
    icon: CreditCard,
    title: "Harga Transparan",
    description: "Tanpa biaya tersembunyi. Harga yang Anda lihat adalah harga yang Anda bayar.",
  },
  {
    icon: UserCheck,
    title: "Sopir Profesional",
    description: "Sopir berpengalaman dan menguasai rute wisata di Yogyakarta.",
  },
  {
    icon: Clock,
    title: "Layanan 24/7",
    description: "Tim kami siap membantu kapan saja, termasuk hari libur dan tanggal merah.",
  },
  {
    icon: ShieldCheck,
    title: "Asuransi Lengkap",
    description: "Semua armada dilengkapi asuransi untuk ketenangan pikiran Anda.",
  },
  {
    icon: MapPin,
    title: "Free Delivery",
    description: "Gratis antar jemput di area Yogyakarta kota dan airport.",
  },
];

export default function WhyUs() {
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

  return (
    <section ref={sectionRef} className="py-24 px-6" style={{ backgroundColor: '#fff5eb' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="fade-in text-xs font-medium tracking-widest uppercase mb-4 text-primary">
            Mengapa Kami
          </p>
          <h2 className="fade-in text-3xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">
            Kenapa Pilih JogjaCruise?
          </h2>
          <p className="fade-in text-lg max-w-xl mx-auto" style={{ color: '#737373' }}>
            Komitmen kami untuk memberikan pengalaman terbaik dalam setiap perjalanan.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="fade-in group cursor-default"
            >
              <div className="h-full rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 shadow-sm hover:shadow-md border glass">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6" style={{ background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.15), rgba(249, 115, 22, 0.05))', border: '1px solid rgba(249, 115, 22, 0.2)' }}>
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>

                <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#737373' }}>
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
