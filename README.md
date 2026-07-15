# JogjaCruise - Rental Mobil Yogyakarta

Website rental mobil untuk Wisatawan & Traveler di Yogyakarta. Dibuat dengan Next.js 14, Tailwind CSS, dan design system dark theme dengan accent orange.

## 🚗 Demo

Buka [http://localhost:3000](http://localhost:3000) untuk melihat website.

## ✨ Features

### Pages
- **Homepage** - Hero, Fleet Preview, Why Us, Paket Tour, Testimonials, FAQ, CTA
- **Armada** - Daftar mobil lengkap dengan filter dan sorting
- **Paket Tour** - Paket tour siap pakai
- **Booking** - Form booking 4-step dengan kalkulasi harga
- **Tentang** - About page dengan company story
- **Kontak** - Contact form dan informasi kontak

### Components
- Dark theme dengan accent orange (#f97316)
- Glassmorphism navigation
- Floating WhatsApp button
- Scroll progress bar
- Fade-in animations
- Responsive design (mobile-first)

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Clash Display, Satoshi (via Fontshare)

## 📁 Project Structure

```
jogja-cruise/
├── app/
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Homepage
│   ├── globals.css         # Global styles
│   ├── armada/page.tsx     # Fleet listing
│   ├── paket/page.tsx     # Tour packages
│   ├── booking/page.tsx    # Booking form
│   ├── tentang/page.tsx    # About page
│   └── kontak/page.tsx     # Contact page
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── FleetPreview.tsx
│   ├── WhyUs.tsx
│   ├── PaketPreview.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   ├── CTA.tsx
│   ├── WhatsAppFloat.tsx
│   └── ScrollProgress.tsx
└── tailwind.config.ts
```

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 📋 PRD

Lihat file `PRD-RENTAL-MOBIL-JOGJA.md` untuk detail product requirements document.

## 🎨 Design System

### Colors
```css
--background: #0a0a0a (deep black)
--primary: #f97316 (orange)
--secondary: #fbbf24 (golden)
--text-primary: #ffffff
--text-secondary: rgba(255,255,255,0.6)
```

### Typography
- Headings: Clash Display
- Body: Satoshi

## 📝 Catatan Development

### Phase 1 (MVP) - DONE ✅
- Homepage dengan semua sections
- Fleet listing dengan filter
- Paket tour listing
- Booking form 4-step
- About & Contact pages
- WhatsApp integration
- Responsive design

### Phase 2 - Next Steps
- [ ] Detail page untuk setiap mobil
- [ ] Calendar availability untuk booking
- [ ] Database integration (Supabase)
- [ ] Admin dashboard
- [ ] Email notifications
- [ ] Payment integration

## 📞 Contact

- WhatsApp: +62 812-3456-7890
- Email: info@jogjacruise.com
- Location: Jl. Malioboro, Yogyakarta

---

Built with ❤️ for Yogyakarta travelers
