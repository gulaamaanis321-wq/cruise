"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Users, Gauge, Fuel, Star, Filter } from "lucide-react";

const cars = [
  {
    id: 1,
    name: "Toyota Alphard",
    type: "Premium MPV",
    capacity: 7,
    transmission: "Automatic",
    year: 2024,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&q=80",
    price: 1500000,
    priceWithDriver: 1800000,
    isPopular: true,
    features: ["AC", "Audio System", "GPS", "Leather Seat", "TV", "Privacy Glass"],
  },
  {
    id: 2,
    name: "Honda CR-V",
    type: "SUV Premium",
    capacity: 5,
    transmission: "Automatic",
    year: 2024,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
    price: 850000,
    priceWithDriver: 1050000,
    isPopular: true,
    features: ["AC", "Audio System", "GPS", "Leather Seat", "Sunroof"],
  },
  {
    id: 3,
    name: "Toyota Innova Zenix",
    type: "Premium MPV",
    capacity: 7,
    transmission: "Automatic",
    year: 2024,
    fuel: "Hybrid",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80",
    price: 950000,
    priceWithDriver: 1150000,
    isPopular: true,
    features: ["AC", "Audio System", "GPS", "Leather Seat", "Wireless Charging"],
  },
  {
    id: 4,
    name: "Mitsubishi Xforce",
    type: "SUV",
    capacity: 5,
    transmission: "Automatic",
    year: 2024,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    price: 650000,
    priceWithDriver: 800000,
    isPopular: true,
    features: ["AC", "Audio System", "GPS", "Digital Key", "Balance Sensor"],
  },
  {
    id: 5,
    name: "Honda HR-V",
    type: "SUV",
    capacity: 5,
    transmission: "Automatic",
    year: 2024,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
    price: 700000,
    priceWithDriver: 850000,
    isPopular: true,
    features: ["AC", "Audio System", "GPS", "Honda Sensing", "Panoramic Roof"],
  },
  {
    id: 6,
    name: "Toyota Avanza",
    type: "MPV",
    capacity: 7,
    transmission: "Automatic",
    year: 2023,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&q=80",
    price: 500000,
    priceWithDriver: 650000,
    isPopular: true,
    features: ["AC", "Audio System", "GPS", "Airbag"],
  },
  {
    id: 7,
    name: "Toyota Rush",
    type: "SUV",
    capacity: 5,
    transmission: "Automatic",
    year: 2023,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
    price: 450000,
    priceWithDriver: 600000,
    isPopular: false,
    features: ["AC", "Audio System", "GPS", "Roof Rack"],
  },
  {
    id: 8,
    name: "Honda WR-V",
    type: "SUV Compact",
    capacity: 5,
    transmission: "Automatic",
    year: 2024,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
    price: 550000,
    priceWithDriver: 700000,
    isPopular: true,
    features: ["AC", "Audio System", "GPS", "Honda Sensing", "Wireless Charging"],
  },
  {
    id: 9,
    name: "Toyota Agya",
    type: "City Car",
    capacity: 5,
    transmission: "Automatic",
    year: 2024,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
    price: 350000,
    priceWithDriver: 500000,
    isPopular: true,
    features: ["AC", "Audio System", "Power Window", "Safety Bags"],
  },
  {
    id: 10,
    name: "Honda Brio",
    type: "City Car",
    capacity: 4,
    transmission: "Automatic",
    year: 2023,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
    price: 300000,
    priceWithDriver: 450000,
    isPopular: false,
    features: ["AC", "Audio System", "Power Window"],
  },
  {
    id: 11,
    name: "Daihatsu Sigra",
    type: "City Car",
    capacity: 5,
    transmission: "Manual",
    year: 2022,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80",
    price: 275000,
    priceWithDriver: 425000,
    isPopular: false,
    features: ["AC", "Audio System"],
  },
  {
    id: 12,
    name: "Toyota Calya",
    type: "City Car",
    capacity: 7,
    transmission: "Automatic",
    year: 2023,
    fuel: "Bensin",
    image: "https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&q=80",
    price: 300000,
    priceWithDriver: 450000,
    isPopular: false,
    features: ["AC", "Audio System", "Power Window"],
  },
];

const types = ["Semua", "City Car", "MPV", "SUV", "SUV Compact", "SUV Premium", "Premium MPV"];

export default function ArmadaPage() {
  const [selectedType, setSelectedType] = useState("Semua");
  const [sortBy, setSortBy] = useState("popular");

  const filteredCars = cars
    .filter((car) => selectedType === "Semua" || car.type === selectedType)
    .sort((a, b) => {
      if (sortBy === "popular") return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return 0;
    });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="pt-20 md:pt-24 pb-12 md:pb-16 px-4 md:px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <p className="text-xs font-medium tracking-widest uppercase mb-3 md:mb-4 text-primary">
            Armada Kami
          </p>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-3 md:mb-4 text-gray-900">
            Pilihan Mobil Lengkap
          </h1>
          <p className="text-sm md:text-base lg:text-lg max-w-2xl mx-auto" style={{ color: '#737373' }}>
            Lebih dari 12 pilihan mobil dari city car hemat hingga MPV premium untuk segala kebutuhan.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 md:gap-4 mb-6 md:mb-8 p-3 md:p-4 rounded-2xl border shadow-sm glass">
          {/* Type Filter */}
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 flex-shrink-0" style={{ color: '#737373' }} />
            {types.map((type) => (
              <button
                key={type}
                onClick={() => setSelectedType(type)}
                className={`px-3 md:px-4 py-2 rounded-full text-xs md:text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                  selectedType === type
                    ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/30 scale-105 ring-2 ring-orange-400 ring-offset-2"
                    : "bg-gray-100 hover:bg-gray-200 hover:scale-105"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3 md:px-4 py-2 rounded-full text-xs md:text-sm border focus:outline-none focus:border-primary bg-white"
            style={{ borderColor: '#e5e5e5', color: '#4b5563' }}
          >
            <option value="popular">Terpopuler</option>
            <option value="price-low">Harga: Rendah - Tinggi</option>
            <option value="price-high">Harga: Tinggi - Rendah</option>
          </select>
        </div>

        {/* Car Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="group rounded-2xl overflow-hidden border card-hover glass"
              style={{ borderColor: '#e5e5e5' }}
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {car.isPopular && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-primary text-white flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Popular
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">{car.name}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Type Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)', color: '#f97316' }}>
                    {car.type}
                  </span>
                  <span className="text-xs px-2 py-1 rounded-full bg-gray-100" style={{ color: '#737373' }}>
                    {car.year}
                  </span>
                </div>

                {/* Specs */}
                <div className="grid grid-cols-3 gap-4 mb-4 text-sm" style={{ color: '#737373' }}>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>{car.capacity}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Gauge className="w-4 h-4" />
                    <span>{car.transmission}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Fuel className="w-4 h-4" />
                    <span>{car.fuel}</span>
                  </div>
                </div>

                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {car.features.slice(0, 3).map((feature) => (
                    <span key={feature} className="text-xs px-2 py-1 rounded-full bg-gray-100" style={{ color: '#737373' }}>
                      {feature}
                    </span>
                  ))}
                  {car.features.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100" style={{ color: '#9ca3af' }}>
                      +{car.features.length - 3}
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="space-y-2 mb-6 pt-4 border-t" style={{ borderColor: '#e5e5e5' }}>
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: '#737373' }}>Tanpa Sopir</span>
                    <span className="font-bold text-gray-900">{formatPrice(car.price)}<span className="font-normal" style={{ color: '#9ca3af' }}>/hari</span></span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span style={{ color: '#737373' }}>Dengan Sopir</span>
                    <span className="font-bold text-primary">{formatPrice(car.priceWithDriver)}<span className="font-normal" style={{ color: '#9ca3af' }}>/hari</span></span>
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-3">
                  <Link
                    href={`/booking?car=${car.id}`}
                    className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-full font-medium text-sm text-white btn-primary"
                  >
                    Pesan
                  </Link>
                  <Link
                    href={`/armada/${car.id}`}
                    className="px-4 py-3 rounded-full font-medium text-sm border-2 hover:bg-orange-50 transition-colors text-primary" style={{ borderColor: '#f97316' }}
                    style={{ color: '#4b5563', borderColor: '#e5e5e5' }}
                  >
                    Detail
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredCars.length === 0 && (
          <div className="text-center py-16">
            <p style={{ color: '#737373' }}>Tidak ada mobil dengan filter tersebut.</p>
            <button
              onClick={() => setSelectedType("Semua")}
              className="mt-4 text-primary hover:text-primary-hover"
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
