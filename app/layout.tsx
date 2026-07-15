import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import ScrollProgress from "@/components/ScrollProgress";
import AnimatedGradient from "@/components/AnimatedGradient";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "JogjaCruise | Rental Mobil Yogyakarta",
  description: "Rental mobil terpercaya di Yogyakarta. Armada terawat, sopir profesional, harga transparan. Booking sekarang!",
  keywords: ["rental mobil jogja", "sewa mobil yogya", "jogja cruise", "rental mobil jogjakarta", "sewa mobil murah jogja"],
  openGraph: {
    title: "JogjaCruise | Rental Mobil Yogyakarta",
    description: "Rental mobil terpercaya di Yogyakarta. Armada terawat, sopir profesional.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=clash-display@200,300,400,500,600,700&display=swap"
          rel="stylesheet"
        />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2280%22>🚗</text></svg>" />
      </head>
      <body className="min-h-screen flex flex-col antialiased cursor-none md:cursor-none" style={{ fontFamily: "'Clash Display', system-ui, sans-serif" }}>
        {/* Global Grid Background - placed behind AnimatedGradient */}
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: -2,
            pointerEvents: 'none',
            backgroundColor: '#f5f5f5',
            backgroundImage: `
              linear-gradient(to right, rgba(249, 115, 22, 0.06) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(249, 115, 22, 0.06) 1px, transparent 1px),
              linear-gradient(to right, rgba(249, 115, 22, 0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(249, 115, 22, 0.03) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px, 60px 60px, 15px 15px, 15px 15px',
          }}
        />

        <CustomCursor />
        <AnimatedGradient />
        <ScrollProgress />
        <Navbar />
        <main className="flex-1 relative">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
