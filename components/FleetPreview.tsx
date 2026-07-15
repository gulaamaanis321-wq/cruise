"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Users, Gauge, Fuel, Star } from "lucide-react";

const cars = [
  {
    id: 5,
    name: "Honda HR-V",
    type: "SUV",
    capacity: 5,
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
    price: 700000,
    isPopular: true,
  },
  {
    id: 9,
    name: "Toyota Agya",
    type: "City Car",
    capacity: 5,
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
    price: 350000,
    isPopular: true,
  },
  {
    id: 3,
    name: "Toyota Innova Zenix",
    type: "Premium MPV",
    capacity: 7,
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80",
    price: 950000,
    isPopular: true,
  },
  {
    id: 4,
    name: "Mitsubishi Xforce",
    type: "SUV",
    capacity: 5,
    transmission: "Automatic",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    price: 650000,
    isPopular: true,
  },
];

export default function FleetPreview() {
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
            Armada Kami
          </p>
          <h2 className="fade-in text-3xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">
            Pilihan Mobil untuk Setiap Kebutuhan
          </h2>
          <p className="fade-in text-lg max-w-xl mx-auto" style={{ color: '#737373' }}>
            Dari city car hingga MPV premium, semua armada terawat dengan baik dan siap menemani perjalananmu.
          </p>
        </div>

        {/* Car Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {cars.map((car) => (
            <div
              key={car.id}
              className="fade-in group rounded-2xl overflow-hidden border card-hover glass"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {car.isPopular && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-primary text-white">
                    Popular
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#f97316' }}>
                    {car.type}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{car.name}</h3>

                {/* Features */}
                <div className="flex items-center gap-4 mb-4 text-sm" style={{ color: '#737373' }}>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{car.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge className="w-4 h-4" />
                    <span>{car.transmission}</span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm" style={{ color: '#737373' }}>Per hari</p>
                    <p className="text-xl font-bold text-primary">{formatPrice(car.price)}</p>
                  </div>
                  <Link
                    href={`/booking?car=${car.id}`}
                    className="p-2 rounded-full btn-primary text-white"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="fade-in text-center">
          <Link
            href="/armada"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover transition-colors font-medium"
          >
            <span>Lihat Semua Armada</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
