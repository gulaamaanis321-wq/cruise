"use client";

import { useState } from "react";
import Link from "next/link";
import { MapPin, Clock, CheckCircle, ArrowRight, Users, Car, Star } from "lucide-react";

const packages = [
  {
    id: 1,
    title: "Jogja City Tour",
    description: "Tour keliling kota Yogyakarta untuk mengenal sejarah dan budaya ibukota Jawa ini.",
    destinations: ["Malioboro", "Tugu Yogyakarta", "Beringharjo", "Alun-alun Kidul", "Keraton Yogyakarta"],
    duration: "8 Jam",
    durationType: "full_day",
    price: 450000,
    minPerson: 1,
    includes: ["Mobil + Sopir", "Bensin", "Parkir", "Air Mineral"],
    excludes: ["Makan siang", "Tiket masuk museum", "Donasi keraton"],
    image: "https://images.unsplash.com/photo-1580743271820-6d8a2e739d76?w=800&q=80",
    isPopular: true,
  },
  {
    id: 2,
    title: "Borobudur Sunrise Tour",
    description: "Saksikan matahari terbit dari atas candi Buddha terbesar di dunia.",
    destinations: ["Borobudur", "Punthuk Setumbu", "Mendut", "Wisata kopi local"],
    duration: "12 Jam",
    durationType: "full_day",
    price: 750000,
    minPerson: 1,
    includes: ["Mobil + Sopir", "Bensin", "Parkir", "Tiket Masuk Borobudur", "Breakfast"],
    excludes: ["Makan siang", "Donasi Borobudur"],
    image: "https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?w=800&q=80",
    isPopular: true,
  },
  {
    id: 3,
    title: "Prambanan Temple Tour",
    description: "Kunjungi kompleks candi Hindu terbesar di Indonesia.",
    destinations: ["Prambanan", "Ratu Boko", "Plaosan", "Kalasan"],
    duration: "6 Jam",
    durationType: "half_day",
    price: 600000,
    minPerson: 1,
    includes: ["Mobil + Sopir", "Bensin", "Parkir", "Tiket Masuk Prambanan"],
    excludes: ["Makan siang", "Donasi"],
    image: "https://images.unsplash.com/photo-1555400038-63f5ba517a47?w=800&q=80",
    isPopular: false,
  },
  {
    id: 4,
    title: "Heha Sky View Adventure",
    description: "Nikmati pemandangan kota Yogyakarta dari ketinggian.",
    destinations: ["Heha Sky View", "Heha Ocean View", "Bunker Kaliadem", "Goa Yongoth"],
    duration: "5 Jam",
    durationType: "half_day",
    price: 500000,
    minPerson: 1,
    includes: ["Mobil + Sopir", "Bensin", "Parkir"],
    excludes: ["Tiket masuk wisata", "Makan siang"],
    image: "https://images.unsplash.com/photo-1518458028255-d4e4b1f1fbe8?w=800&q=80",
    isPopular: false,
  },
  {
    id: 5,
    title: "Yogyakarta Culinary Tour",
    description: "Jelajahi kulner legendaris Yogyakarta dari Gudeg hingga Bakpia.",
    destinations: ["Gudeg Wijilan", "Bakpia Pathok 25", "Angkringan", "Lesehan Malam"],
    duration: "6 Jam",
    durationType: "half_day",
    price: 400000,
    minPerson: 2,
    includes: ["Mobil + Sopir", "Bensin", "Parkir"],
    excludes: ["Makan dan minuman", "Belanja oleh-oleh"],
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&q=80",
    isPopular: false,
  },
  {
    id: 6,
    title: "Full Day Heritage Tour",
    description: "Tour komplit mengunjungi semua destinasi heritage Yogyakarta.",
    destinations: ["Keraton", "Taman Sari", "Borobudur", "Prambanan", "Malioboro"],
    duration: "10 Jam",
    durationType: "multi_day",
    price: 1200000,
    minPerson: 1,
    includes: ["Mobil + Sopir", "Bensin", "Parkir", "Tiket Masuk All Spot", "Makan siang"],
    excludes: ["Donasi", "Belanja oleh-oleh"],
    image: "https://images.unsplash.com/photo-1558629016-c946b3a77272?w=800&q=80",
    isPopular: true,
  },
];

const durations = [
  { value: "all", label: "Semua Durasi" },
  { value: "half_day", label: "Half Day (4-6 Jam)" },
  { value: "full_day", label: "Full Day (8-12 Jam)" },
  { value: "multi_day", label: "Multi Day" },
];

export default function PaketPage() {
  const [selectedDuration, setSelectedDuration] = useState("all");

  const filteredPackages = packages.filter(
    (pkg) => selectedDuration === "all" || pkg.durationType === selectedDuration
  );

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="pt-24 pb-16 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-xs font-medium tracking-widest uppercase mb-4 text-primary">
            Paket Tour
          </p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">
            Tour Terpopuler di Yogyakarta
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#737373' }}>
            Pilih paket tour siap pakai dengan destinasi pilihan atau custom itinerary sesuai keinginan.
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center justify-center gap-3 mb-12 overflow-x-auto pb-2">
          {durations.map((dur) => (
            <button
              key={dur.value}
              onClick={() => setSelectedDuration(dur.value)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedDuration === dur.value
                  ? "bg-primary text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
              style={selectedDuration !== dur.value ? { color: '#4b5563' } : undefined}
            >
              {dur.label}
            </button>
          ))}
        </div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPackages.map((pkg) => (
            <div
              key={pkg.id}
              className="group rounded-2xl overflow-hidden border card-hover glass"
              style={{ borderColor: '#e5e5e5' }}
            >
              {/* Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                {pkg.isPopular && (
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium bg-primary text-white flex items-center gap-1">
                    <Star className="w-3 h-3" />
                    Popular
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-xl font-bold text-white">{pkg.title}</h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 mb-4 text-sm" style={{ color: '#737373' }}>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{pkg.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>Min. {pkg.minPerson} orang</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm mb-4 line-clamp-2" style={{ color: '#737373' }}>
                  {pkg.description}
                </p>

                {/* Destinations */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {pkg.destinations.slice(0, 3).map((dest) => (
                    <span key={dest} className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-gray-100" style={{ color: '#737373' }}>
                      <MapPin className="w-3 h-3 text-primary" />
                      {dest}
                    </span>
                  ))}
                  {pkg.destinations.length > 3 && (
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100" style={{ color: '#9ca3af' }}>
                      +{pkg.destinations.length - 3}
                    </span>
                  )}
                </div>

                {/* Price */}
                <div className="mb-6 pt-4 border-t" style={{ borderColor: '#e5e5e5' }}>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs" style={{ color: '#9ca3af' }}>Mulai dari</p>
                      <p className="text-2xl font-bold text-primary">{formatPrice(pkg.price)}</p>
                    </div>
                    <Link
                      href={`/booking?package=${pkg.id}`}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm text-white btn-primary"
                    >
                      <span>Booking</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredPackages.length === 0 && (
          <div className="text-center py-16">
            <p style={{ color: '#737373' }}>Tidak ada paket dengan filter tersebut.</p>
            <button
              onClick={() => setSelectedDuration("all")}
              className="mt-4 text-primary hover:text-primary-hover"
            >
              Reset Filter
            </button>
          </div>
        )}

        {/* Custom Tour CTA */}
        <div className="mt-16 p-8 rounded-2xl border text-center glass">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Ingin Custom Tour?</h3>
          <p className="mb-6 max-w-lg mx-auto" style={{ color: '#737373' }}>
            Hubungi kami untuk membuat itinerary sesuai keinginanmu. Solo trip, family trip, atau corporate tour semua bisa!
          </p>
          <Link
            href="/kontak"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-white btn-primary"
          >
            <Car className="w-4 h-4" />
            <span>Konsultasi Gratis</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
