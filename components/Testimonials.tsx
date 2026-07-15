"use client";

import { useEffect, useRef } from "react";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Rina Wijaya",
    location: "Jakarta",
    rating: 5,
    comment: "Pelayanan sangat memuaskan! Mobil bersih dan sopirnya ramah. Recommended banget untuk yang ke Jogya!",
    date: "Juni 2024",
  },
  {
    id: 2,
    name: "Ahmad Fadillah",
    location: "Bandung",
    rating: 5,
    comment: "Pelayanan top! Sopir sangat ramah dan helpful. Harga sesuai kualitas. Pasti balik lagi!",
    date: "Mei 2024",
  },
  {
    id: 3,
    name: "Sari Dewi",
    location: "Surabaya",
    rating: 5,
    comment: "Booking via WhatsApp sangat mudah dan responsnya cepat. Mobilnya sesuai foto, tidak mengecewakan!",
    date: "Juni 2024",
  },
  {
    id: 4,
    name: "Budi Santoso",
    location: "Semarang",
    rating: 5,
    comment: "Sudah 3x sewa di JogjaCruise dan tidak pernah kecewa. Armadanya lengkap dan terawat. Terima kasih!",
    date: "April 2024",
  },
];

export default function Testimonials() {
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
    <section ref={sectionRef} className="py-24 px-6" style={{ backgroundColor: '#fafafa' }}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="fade-in text-xs font-medium tracking-widest uppercase mb-4 text-primary">
            Testimoni
          </p>
          <h2 className="fade-in text-3xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">
            Apa Kata Pelanggan Kami
          </h2>
          <p className="fade-in text-lg max-w-xl mx-auto" style={{ color: '#737373' }}>
            Lebih dari 5000+ pelanggan puas dengan layanan kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="fade-in rounded-2xl p-8 border transition-colors glass"
              style={{ borderColor: '#e5e5e5' }}
            >
              {/* Quote icon */}
              <Quote className="w-8 h-8 text-primary/30 mb-4" />

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4"
                    fill={i < testimonial.rating ? "#f97316" : "none"}
                    color={i < testimonial.rating ? "#f97316" : "#d1d5db"}
                  />
                ))}
              </div>

              {/* Comment */}
              <p className="text-base leading-relaxed mb-6" style={{ color: '#4b5563' }}>
                &ldquo;{testimonial.comment}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm" style={{ color: '#9ca3af' }}>{testimonial.location}</p>
                </div>
                <span className="text-xs" style={{ color: '#d1d5db' }}>{testimonial.date}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Google Badge */}
        <div className="fade-in text-center mt-12">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border glass">
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span className="text-sm" style={{ color: '#737373' }}>Rated 4.9/5 on Google</span>
          </div>
        </div>
      </div>
    </section>
  );
}
