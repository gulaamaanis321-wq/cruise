"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Apa saja syarat sewa mobil di JogjaCruise?",
    answer: "Syarat sewa mobil sangat mudah: 1) KTP/ SIM A aktif sebagai identitas, 2) Deposit (cash atau transfer) yang akan dikembalikan setelah mobil kembali, 3) Kontrak sewa ditandatangani saat handover mobil.",
  },
  {
    question: "Apakah bensin sudah termasuk dalam harga sewa?",
    answer: "Tidak, bensin belum termasuk dalam harga sewa. Kami berikan tangki full saat handover dan diharapkan dikembalikan dengan tangki full juga. Ini untuk memastikan transparansi harga.",
  },
  {
    question: "Apakah bisa sewa mobil dengan sopir?",
    answer: "Tentu bisa! Kami menyediakan opsi sewa dengan sopir profesional. Harga sudah termasuk bensin untuk sopir dan makan sopir. Sopir kami berpengalaman dan menguasai rute wisata di Yogyakarta.",
  },
  {
    question: "Bagaimana sistem pembayarannya?",
    answer: "Pembayaran bisa dilakukan via transfer bank (BCA, Mandiri, BNI, BRI), GoPay/OVO, atau cash. Deposit 50% saat booking,剩下的50% saat handover mobil.",
  },
  {
    question: "Apa jam operasional layanan penjemputan?",
    answer: "Kami melayani penjemputan 24 jam untuk semua kebutuhan. Office hours kami adalah 08.00 - 22.00 untuk konsultasi dan booking. Tim kami tetap siaga 24/7 untuk emergency.",
  },
  {
    question: "Apakah armada dilengkapi asuransi?",
    answer: "Ya, semua armada JogjaCruise dilengkapi asuransi ALL RISK untuk ketenangan pikiran Anda selama perjalanan. Asuransi sudah termasuk dalam paket sewa.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-xs font-medium tracking-widest uppercase mb-4 text-primary">
            FAQ
          </p>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-gray-900">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="text-lg" style={{ color: '#737373' }}>
            Temukan jawaban untuk pertanyaan umum tentang layanan kami.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="rounded-xl border overflow-hidden glass"
              style={{ borderColor: '#e5e5e5' }}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-medium text-gray-900 pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96" : "max-h-0"
                }`}
              >
                <p className="p-6 pt-0 leading-relaxed" style={{ color: '#737373' }}>
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="mb-4" style={{ color: '#737373' }}>Still have questions?</p>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary hover:text-primary-hover transition-colors"
          >
            <span>Chat dengan kami via WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
