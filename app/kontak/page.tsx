"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, Check, MessageCircle } from "lucide-react";

export default function KontakPage() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const phoneNumber = "6281234567890";
    const message = encodeURIComponent(`Halo JogjaCruise,\n\nSaya ingin bertanya:\n\nNama: ${formData.name}\nEmail: ${formData.email}\nNo. HP: ${formData.phone}\nSubjek: ${formData.subject}\n\nPesan:\n${formData.message}\n\nTerima kasih!`);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
    }, 1500);
  };

  const contacts = [
    { icon: Phone, title: "Telepon / WhatsApp", value: "+62 812-3456-7890", href: "https://wa.me/6281234567890", color: "bg-green-500" },
    { icon: Mail, title: "Email", value: "info@jogjacruise.com", href: "mailto:info@jogjacruise.com", color: "bg-blue-500" },
    { icon: MapPin, title: "Alamat", value: "Jl. Malioboro No. 123, Yogyakarta 55213", href: "https://maps.google.com/?q=Malioboro+Yogyakarta", color: "bg-red-500" },
    { icon: Clock, title: "Jam Operasional", value: "24 Jam (WhatsApp), Office: 08.00 - 22.00", href: null, color: "bg-purple-500" },
  ];

  return (
    <div className="pt-24 pb-16 px-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-medium tracking-widest uppercase mb-4 text-primary">Hubungi Kami</p>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">Kami Siap Membantu</h1>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#737373' }}>Punya pertanyaan atau butuh bantuan? Jangan ragu untuk menghubungi kami.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Informasi Kontak</h2>
            <div className="space-y-4 mb-8">
              {contacts.map((contact) => (
                <a key={contact.title} href={contact.href || undefined} target={contact.href ? "_blank" : undefined} rel="noopener noreferrer" className={`flex items-center gap-4 p-4 rounded-xl border hover:bg-gray-50 transition-colors glass ${!contact.href ? "cursor-default" : ""}`}>
                  <div className={`w-12 h-12 rounded-full ${contact.color} flex items-center justify-center flex-shrink-0`}><contact.icon className="w-5 h-5 text-white" /></div>
                  <div><p className="font-medium text-gray-900">{contact.title}</p><p className="text-sm" style={{ color: '#737373' }}>{contact.value}</p></div>
                </a>
              ))}
            </div>
            <div className="p-6 rounded-xl border glass"
              <div className="flex items-center gap-4 mb-4">
                <MessageCircle className="w-8 h-8 text-green-500" />
                <div><p className="font-semibold text-gray-900">Chat WhatsApp</p><p className="text-sm" style={{ color: '#737373' }}>Respon lebih cepat via WhatsApp</p></div>
              </div>
              <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-white bg-green-500 hover:bg-green-600 transition-colors">
                <MessageCircle className="w-5 h-5" />Chat Sekarang
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-bold mb-6 text-gray-900">Kirim Pesan</h2>
            {isSubmitted ? (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6"><Check className="w-10 h-10 text-green-500" /></div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Pesan Terkirim!</h3>
                <p className="mb-6" style={{ color: '#737373' }}>Pesan Anda sudah dikirim via WhatsApp. Tim kami akan segera merespons.</p>
                <button onClick={() => setIsSubmitted(false)} className="text-primary hover:text-primary-hover">Kirim pesan lain</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 p-6 rounded-2xl border glass">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#737373' }}>Nama Lengkap</label>
                    <input type="text" name="name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required placeholder="Masukkan nama lengkap" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                  </div>
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#737373' }}>Email</label>
                    <input type="email" name="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="email@example.com" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#737373' }}>No. WhatsApp</label>
                    <input type="tel" name="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required placeholder="08xxxxxxxxxx" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                  </div>
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#737373' }}>Subjek</label>
                    <select name="subject" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} required className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }}>
                      <option value="">Pilih subjek</option>
                      <option value="Booking">Booking Mobil</option>
                      <option value="Inquiry">Pertanyaan Umum</option>
                      <option value="Custom Tour">Custom Tour</option>
                      <option value="Corporate">Kerjasama Corporate</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#737373' }}>Pesan</label>
                  <textarea name="message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} required placeholder="Tulis pesan Anda di sini..." rows={5} className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white resize-none" style={{ borderColor: '#e5e5e5' }} />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-white btn-primary disabled:opacity-50">
                  {isSubmitting ? "Mengirim..." : <><Send className="w-5 h-5" /> Kirim via WhatsApp</>}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Map */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 text-center">Lokasi Kami</h2>
          <div className="rounded-2xl overflow-hidden border h-80" style={{ borderColor: '#e5e5e5' }}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.35!2d110.3677!3d-7.7956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zN8KwNDcnNDMuMCJTIDExMMKwMjInMDYuNiJF!5e0!3m2!1sen!2sid!4v1234567890" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300" />
          </div>
        </div>
      </div>
    </div>
  );
}
