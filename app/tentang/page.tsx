import Link from "next/link";
import { Target, Eye, Heart } from "lucide-react";

export default function TentangPage() {
  return (
    <div className="pt-24 pb-16 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-20">
          <p className="text-xs font-medium tracking-widest uppercase mb-4 text-primary">Tentang Kami</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6 text-gray-900">
            Kenyamanan Perjalanan Anda,<br />
            <span className="gradient-text">Komitmen Kami</span>
          </h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#737373' }}>
            JogjaCruise hadir untuk memberikan pengalaman sewa mobil yang tak terlupakan di Yogyakarta.
          </p>
        </div>

        {/* Story */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">Cerita Kami</h2>
            <div className="space-y-4" style={{ color: '#737373' }}>
              <p>Berawal dari kecintaan terhadap kota Yogyakarta dan semangat hospitality Jawa, JogjaCruise didirikan pada tahun 2020 dengan visi menjadi partner transportasi terpercaya bagi setiap traveler.</p>
              <p>Kami percaya bahwa setiap perjalanan harus dimulai dengan nyaman. Oleh karena itu, kami tidak hanya menyediakan mobil - kami menyediakan pengalaman.</p>
              <p>Meskipun sempat terpengaruh oleh situasi pandemi, kami tetap berdiri dan terus berkembang. Saat ini, JogjaCruise telah melayani lebih dari 5000+ pelanggan dari berbagai kota di Indonesia.</p>
            </div>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80" alt="JogjaCruise Story" className="rounded-2xl w-full aspect-[4/3] object-cover" />
            <div className="absolute -bottom-6 -left-6 p-6 rounded-xl bg-white shadow-lg border" style={{ borderColor: '#e5e5e5' }}>
              <p className="text-4xl font-bold text-primary mb-1">4+</p>
              <p className="text-sm" style={{ color: '#737373' }}>Tahun Pengalaman</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-20">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-12 text-gray-900">Nilai-Nilai Kami</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Target, title: "Misi", desc: "Memberikan layanan rental mobil yang reliable, aman, dan nyaman dengan harga transparan." },
              { icon: Eye, title: "Visi", desc: "Menjadi pilihan utama rental mobil di Yogyakarta yang dikenal dengan pelayanan excellent." },
              { icon: Heart, title: "Nilai", desc: "Integrity, Customer First, Continuous Improvement. Kepuasan customer di atas segalanya." },
            ].map((item) => (
              <div key={item.title} className="text-center p-8 rounded-2xl border shadow-sm glass">
                <div className="w-16 h-16 rounded-full bg-orange-50 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-gray-900">{item.title}</h3>
                <p className="text-sm" style={{ color: '#737373' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mb-20 p-12 rounded-3xl border" style={{ background: 'linear-gradient(135deg, rgba(249, 115, 22, 0.1), rgba(251, 191, 36, 0.05))', borderColor: 'rgba(249, 115, 22, 0.2)' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "15+", label: "Unit Armada" },
              { value: "5000+", label: "Pelanggan Puas" },
              { value: "4+", label: "Tahun Pengalaman" },
              { value: "4.9", label: "Rating Google" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.value}</p>
                <p className="text-sm" style={{ color: '#737373' }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4 text-gray-900">Siap Memulai Perjalanan?</h2>
          <p className="mb-8" style={{ color: '#737373' }}>Hubungi kami sekarang untuk booking mobil atau konsultasi itinerary.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/booking" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-white btn-primary">Booking Sekarang</Link>
            <Link href="/kontak" className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold border-2 hover:bg-orange-50 transition-colors text-primary" style={{ borderColor: '#f97316' }}>Hubungi Kami</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
