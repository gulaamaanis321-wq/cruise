# PRD - Website Rental Mobil Yogyakarta

## 1. Concept & Vision

### Project Overview
Website booking rental mobil untuk Wisatawan & Traveler yang посещают Yogyakarta dan sekitarnya. Desain mengadopsi gaya dark theme dengan accent color vibrant (seperti referensi portfolio Harun) untuk kesan premium namun tetap modern.

### Brand Name: **JogjaCruise**
*Serasa cruise/touring santai untuk menjelajahi Yogyakarta*

Brand name final - confirmation dari client

### Design Language
Mengikuti referensi alras-portfolio dengan modifikasi:
- **Dark Theme**: `#0a0a0a` (background), `#141414` (card)
- **Primary Accent**: `#f97316` (Orange - melambangkan kehangatan Yogyakarta & sunset Candi)
- **Secondary Accent**: `#fbbf24` (Golden - kemewahan & hospitality)
- **Text**: `#ffffff` (primary), `rgba(255,255,255,0.6)` (secondary)
- **Typography**: Clash Display (headings), Inter (body)
- **Border**: `rgba(255,255,255,0.05)` - `rgba(255,255,255,0.1)`
- **Glassmorphism**: Backdrop blur dengan opacity rendah
- **Grid Pattern**: Subtle grid overlay untuk depth

---

## 2. Design & Structure

### Color Palette
```
Background:     #0a0a0a (deep black)
Card BG:       #141414 (elevated surface)
Card Border:   #1f1f1f (subtle borders)

Primary:       #f97316 (Orange - main CTA, highlights)
Primary Hover: #fb923c (Lighter orange)

Text Primary:  #ffffff
Text Secondary:#a3a3a3 (gray-400)
Text Muted:    #737373 (gray-500)

Success:       #22c55e (green-500)
Warning:       #eab308 (yellow-500)
Error:         #ef4444 (red-500)
```

### Page Structure

#### Homepage (/)
1. **Hero Section**
   - Full-screen hero dengan tagline compelling
   - Background: Animated gradient dengan warna orange
   - Main CTA: "Pesan Mobil Sekarang" → Redirect ke booking page
   - Secondary CTA: "Lihat Armada"
   - Stats counter: Total armada, Pelanggan puas, Tahun beroperasi
   - Floating WhatsApp button

2. **Fleet/ Armada Section**
   - Grid display mobil dengan image, nama, kapasitas, harga per hari
   - Filter by: Tipe (City Car, SUV, MPV, Premium), Kapasitas
   - Each card menampilkan: Foto, Nama, Kapasitas Penumpang, Fitur Utama, Harga
   - Hover effect dengan overlay dan "Pesan Sekarang" button

3. **Why Choose Us Section**
   - Icon grid dengan benefits:
     - ✅ Armada Terawat
     - ✅ Harga Transparan
     - ✅ Sopir Profesional
     - ✅ 24/7 Support
     - ✅ Asuransi Termasuk
     - ✅ Free Delivery Area Jogya

4. **Popular Routes/ Paket Section**
   - Card display untuk pakettour populer:
     - Yogyakarta City Tour
     - Borobudur - Prambanan Tour
     - Malioboro Shopping
     - Heha Sky View Trip
     - Kawah Ijen Tour (optional)
   - Each card: Destinations covered, Duration, Includes

5. **Testimonials Section**
   - Carousel/ grid dengan review pelanggan
   - Rating stars, nama, asal kota, review text
   - Google Reviews integration indicator

6. **FAQ Section**
   - Accordion style FAQ
   - Top questions:
     - "Apa saja syarat sewa mobil?"
     - "Apakah termasuk bensin?"
     - "Bisa dengan sopir?"
     - "Bagaimana sistem pembayarannya?"
     - "Apa jam operasional?"

7. **CTA Section**
   - Full-width CTA banner
   - "Siap Jelajahi Yogyakarta?"
   - WhatsApp & Phone contact

8. **Footer**
   - Logo & tagline
   - Quick links: Home, Armada, Paket Tour, Tentang Kami, Kontak
   - Contact info: WhatsApp, Phone, Email, Address
   - Social media: Instagram, TikTok, Google Maps
   - Copyright

#### Fleet Page (/armada)
- Full fleet listing dengan advanced filtering
- Sort by: Price (low-high, high-low), Kapasitas, Popularity
- Detail modal/ page untuk setiap mobil

#### Fleet Detail Page (/armada/[slug])
- Full-width car image gallery
- Specifications: Tahun, Kapasitas, Transmisi, AC, Bagasi
- Fitur tambahan: GPS, Audio, Wifi (jika ada)
- Daily/ weekly/ monthly pricing
- Availability calendar (integrated with booking)
- "Pesan Mobil Ini" CTA
- Related cars

#### Paket Tour Page (/paket)
- Grid listing pakettour
- Each card: Image, Judul, Duration, Destinations, Price
- Filter by: Duration (half day, full day, multi-day), Type

#### Paket Detail Page (/paket/[slug])
- Full itinerary dengan timeline
- What's included/ excluded
- Meeting point & time
- Price breakdown
- Booking CTA

#### Booking Page (/booking)
- Multi-step booking form:
  1. **Step 1**: Pilih Mobil (from fleet or packages)
  2. **Step 2**: Detail Booking (Tanggal, Durasi, Lokasi Jemput)
  3. **Step 3**: Data Diri (Nama, WhatsApp, Email)
  4. **Step 4**: Review & Submit
- Real-time price calculation
- WhatsApp confirmation after submit

#### About Page (/tentang)
- Company story
- Visi Misi
- Team/ our drivers
- Office location with map

#### Contact Page (/kontak)
- Contact form
- WhatsApp direct link
- Google Maps embed
- Office hours
- Phone numbers

---

## 3. Features & Interactions

### Core Features

#### 1. Online Booking System (Full System with Calendar)
**Flow:**
1. User selects car or package
2. User picks date range with **availability calendar**
3. System shows available/ unavailable dates
4. System calculates price automatically
5. User fills personal data
6. User selects payment method
7. User submits booking
8. System saves to database
9. System sends confirmation to user email/ WhatsApp
10. Admin reviews and confirms via dashboard
11. User receives final confirmation

**Availability Calendar Features:**
- Color-coded dates (available, booked, maintenance)
- Real-time availability check
- Blocked dates management
- Minimum rental period (e.g., 1 day minimum)
- Maximum advance booking (e.g., 30 days)

**Pricing Logic:**
```
Base Price = Daily Rate × Days
Additional:
  - With Driver: +Rp 150.000-250.000/day
  - Full Day (12+ hours): +50% base price
  - Outside Yogyakarta: Fuel surcharge applies
Weekend (Fri-Sun): +10% base price
Holiday: +20% base price
```

#### 2. Fleet Management (Admin)
- CRUD operations for cars
- Update availability
- Manage pricing
- View booking list
- Confirm/ reject bookings

#### 3. WhatsApp Integration
- Floating WhatsApp button on all pages
- Pre-filled message template:
  ```
  Halo JogjaRide, saya ingin booking mobil:
  - Nama: [User Name]
  - Mobil: [Car Name]
  - Tanggal: [Date Range]
  - Durasi: [Days]
  ```
- Send booking details directly via WhatsApp API

#### 4. Search & Filter
- Filter by: Type, Capacity, Price range
- Sort by: Price, Popularity, Capacity
- Search by name

#### 5. Image Gallery
- Lightbox for car images
- Multiple images per car
- Lazy loading for performance

### Interactions

#### Car Card Hover
- Scale up 1.02
- Border glow with accent color
- Overlay with "Lihat Detail" & "Pesan" buttons

#### Booking Form
- Step indicator showing progress
- Smooth transition between steps
- Real-time validation
- Price updates dynamically
- Success animation on submit

#### Navigation
- Sticky navbar on scroll with blur background
- Mobile hamburger menu with slide-in drawer
- Smooth scroll to sections on homepage
- Page transition animations

#### FAQ Accordion
- Smooth expand/ collapse animation
- Only one open at a time
- Icon rotation on open

---

## 4. Component Inventory

### Global Components

#### Navbar
- **Default**: Transparent background, white text
- **Scrolled**: Blur background, border bottom
- **Mobile**: Hamburger menu, slide-in drawer
- Links: Home, Armada, Paket Tour, Tentang, Kontak
- CTA Button: "Pesan Sekarang" (orange)

#### Footer
- Dark background (#0a0a0a)
- Multi-column layout
- Social icons with hover effect

#### Floating WhatsApp Button
- Fixed position bottom-right
- Pulse animation on idle
- Expand on hover to show "Chat WhatsApp"

#### Back to Top Button
- Appears after scrolling 500px
- Smooth scroll to top on click

#### Scroll Progress Bar
- Top of page
- Orange accent color
- Shows reading progress

### Page-Specific Components

#### Hero
- Full viewport height
- Animated gradient background
- Badge/ label
- Large heading with gradient text
- Subtitle
- CTA buttons
- Stats counter

#### Car Card
- Image (aspect ratio 16:9)
- Badge (Popular, Available, New)
- Title & capacity
- Features icons (AC, transmisi, etc)
- Price per day
- Hover overlay with CTAs

#### Booking Form
- Step indicators (numbered circles)
- Input fields with labels
- Date range picker
- Dropdown selects
- Radio/ checkbox groups
- Price summary sidebar
- Submit button

#### Testimonial Card
- Avatar/ Initial
- Name & location
- Star rating
- Quote text
- Date

#### FAQ Item
- Question with icon
- Expandable answer
- Border separator

---

## 5. Technical Approach

### Stack
- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (or custom)
- **Icons**: Lucide React
- **Fonts**: Clash Display, Inter (via Fontshare)
- **Animation**: Framer Motion
- **State**: React Hooks / Zustand
- **Forms**: React Hook Form + Zod validation
- **Date Picker**: react-day-picker or similar
- **Database**: Supabase (PostgreSQL) for bookings & availability
- **WhatsApp**: WhatsApp API / wa.me links
- **Maps**: Google Maps Embed / Leaflet

### Data Model

```typescript
// Car
interface Car {
  id: string;
  slug: string;
  name: string;
  type: 'city' | 'suv' | 'mpv' | 'premium';
  images: string[];
  capacity: number;
  transmission: 'manual' | 'automatic';
  year: number;
  features: string[];
  pricePerDay: number;
  priceWithDriver: number;
  isPopular: boolean;
  isAvailable: boolean;
}

// Package
interface Package {
  id: string;
  slug: string;
  title: string;
  description: string;
  duration: 'half_day' | 'full_day' | 'multi_day';
  destinations: string[];
  includes: string[];
  excludes: string[];
  price: number;
  images: string[];
}

// Booking
interface Booking {
  id: string;
  carId?: string;
  packageId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  startDate: Date;
  endDate: Date;
  withDriver: boolean;
  pickupLocation: string;
  notes?: string;
  totalPrice: number;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  createdAt: Date;
}

// Testimonial
interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  avatar?: string;
  createdAt: Date;
}
```

### API Endpoints (Future/ Backend)

```
GET    /api/cars              - List all cars
GET    /api/cars/[slug]       - Get car details
GET    /api/packages          - List all packages
GET    /api/packages/[slug]   - Get package details
POST   /api/bookings          - Create new booking
GET    /api/bookings          - List bookings (admin)
PATCH  /api/bookings/[id]     - Update booking status
GET    /api/testimonials      - List testimonials
```

### Pages Structure
```
app/
├── layout.tsx              - Root layout with navbar, footer
├── page.tsx               - Homepage
├── globals.css            - Global styles
├── armada/
│   ├── page.tsx           - Fleet listing
│   └── [slug]/page.tsx    - Car detail
├── paket/
│   ├── page.tsx           - Packages listing
│   └── [slug]/page.tsx    - Package detail
├── booking/
│   └── page.tsx           - Booking form
├── tentang/
│   └── page.tsx           - About page
├── kontak/
│   └── page.tsx           - Contact page
└── api/                   - API routes (future)
```

---

## 6. Content Strategy

### Sample Car Fleet
1. **Honda Brio** - City Car, 4 Penumpang, Rp 350.000/day
2. **Toyota Avanza** - MPV, 7 Penumpang, Rp 500.000/day
3. **Toyota Rush** - SUV, 5 Penumpang, Rp 450.000/day
4. **Honda CR-V** - SUV Premium, 5 Penumpang, Rp 850.000/day
5. **Toyota Alphard** - MPV Premium, 7 Penumpang, Rp 1.500.000/day
6. **Daihatsu Sigra** - City Car, 5 Penumpang, Rp 300.000/day

### Sample Package Tours
1. **Jogja City Tour** - Malioboro, Tugu, Beringgal, Alun-alun, Rp 450.000
2. **Borobudur Sunrise** - Borobudur, Punthuk Setumbu, Rp 750.000
3. **Prambanan Temple Tour** - Prambanan, Plaosan, Ratu Boko, Rp 600.000
4. **Yogyakarta Culinary Tour** - food tour around Jogjakarta, Rp 500.000

### FAQ Content
1. **Syarat Sewa**
   - KTP/ SIM A aktif
   - Deposit (cash/ transfer)
   - Kontrak sewa ditandatangani

2. **Include Bensin?**
   - Tidak termasuk bensin
   - Tangki full saat handover
   - Return dengan tangki full

3. **Dengan Sopir?**
   - Tersedia opsi dengan/ tanpa sopir
   - Sopir termasuk bensin & makan sopir

4. **Jam Operasional**
   - 24 jam untuk penjemputan
   - Office hours: 08.00 - 22.00

---

## 7. Implementation Phases

### Phase 1: MVP (Foundation)
- [ ] Setup Next.js project with Tailwind
- [ ] Create design system (colors, typography, components)
- [ ] Homepage with hero, fleet preview, why us, CTA
- [ ] Fleet listing page
- [ ] Fleet detail page
- [ ] About page
- [ ] Contact page
- [ ] Mobile responsive
- [ ] WhatsApp floating button
- [ ] Basic SEO

### Phase 2: Booking System
- [ ] Booking flow/ wizard
- [ ] Date picker integration
- [ ] Price calculation
- [ ] WhatsApp integration for booking
- [ ] Booking confirmation

### Phase 3: Enhancement
- [ ] Package tour pages
- [ ] Testimonials section
- [ ] FAQ accordion
- [ ] Animations & interactions
- [ ] Performance optimization

### Phase 4: Admin & Scale
- [ ] Database setup (SQLite/ PostgreSQL/ Supabase)
- [ ] Admin dashboard
- [ ] Car management (add/ edit/ delete)
- [ ] Booking management (confirm/ reject)
- [ ] Calendar management (block dates)
- [ ] Email notifications (booking confirmation)
- [ ] WhatsApp API integration (auto message)

---

## 8. Success Metrics

- Page load time < 3s
- Mobile usability score 90+
- WhatsApp booking conversion rate
- Time on page (engagement)
- Low bounce rate on homepage

---

## Notes
- Semua harga dalam IDR dan akan ditentukan kemudian
- Asset gambar mobil akan menggunakan placeholder/ stock atau dari client
- WhatsApp integration menggunakan wa.me links untuk MVP
- Dark theme konsisten dengan referensi design
