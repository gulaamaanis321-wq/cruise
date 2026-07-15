"use client";

import { MessageCircle } from "lucide-react";

export default function WhatsAppFloat() {
  const phoneNumber = "6281234567890";
  const message = encodeURIComponent(
    "Halo JogjaCruise, saya ingin booking mobil. Bisa info lebih lanjut?"
  );
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-50 flex items-center gap-3 px-4 py-3 rounded-full bg-green-500 text-white shadow-lg hover:bg-green-600 transition-all hover:scale-105 pulse-animation"
      aria-label="Chat WhatsApp"
    >
      <MessageCircle className="w-6 h-6" />
      <span className="hidden sm:inline font-semibold">Chat WhatsApp</span>
    </a>
  );
}
