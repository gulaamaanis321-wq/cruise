"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Calendar, User, MapPin, Check, Clock } from "lucide-react";

const steps = [
  { id: 1, title: "Pilih Mobil" },
  { id: 2, title: "Detail Booking" },
  { id: 3, title: "Data Diri" },
  { id: 4, title: "Konfirmasi" },
];

const cars = [
  { id: 5, name: "Honda HR-V", price: 700000, image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=200&q=80" },
  { id: 9, name: "Toyota Agya", price: 350000, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=200&q=80" },
  { id: 3, name: "Toyota Innova Zenix", price: 950000, image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=200&q=80" },
  { id: 4, name: "Mitsubishi Xforce", price: 650000, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=200&q=80" },
  { id: 1, name: "Toyota Avanza", price: 500000, image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?w=200&q=80" },
  { id: 2, name: "Honda Brio", price: 300000, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=200&q=80" },
  { id: 7, name: "Toyota Rush", price: 450000, image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=200&q=80" },
  { id: 8, name: "Honda WR-V", price: 550000, image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=200&q=80" },
];

export default function BookingPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedCar, setSelectedCar] = useState<typeof cars[0] | null>(null);
  const [withDriver, setWithDriver] = useState(true);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [notes, setNotes] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(price);
  };

  const calculateDays = () => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffDays = Math.ceil(Math.abs(end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays < 1 ? 1 : diffDays + 1;
  };

  const calculateTotal = () => {
    if (!selectedCar) return 0;
    const basePrice = withDriver ? selectedCar.price + 150000 : selectedCar.price;
    return basePrice * calculateDays();
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    const phoneNumber = "6281234567890";
    const message = encodeURIComponent(`Halo JogjaCruise, saya ingin booking mobil:\n\n📋 Detail Booking:\n• Nama: ${customerName}\n• Mobil: ${selectedCar?.name}\n• Tanggal: ${startDate} - ${endDate}\n• Durasi: ${calculateDays()} hari\n• Sopir: ${withDriver ? "Ya" : "Tidak"}\n• Lokasi: ${pickupLocation}\n\n📞 HP: ${customerPhone}\n📧 Email: ${customerEmail}\n\nTotal: ${formatPrice(calculateTotal())}\n\nTerima kasih!`);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      window.open(`https://wa.me/${phoneNumber}?text=${message}`, "_blank");
    }, 1500);
  };

  const canProceed = () => {
    if (currentStep === 1) return selectedCar !== null;
    if (currentStep === 2) return startDate !== "" && endDate !== "" && pickupLocation !== "";
    if (currentStep === 3) return customerName !== "" && customerPhone !== "";
    return true;
  };

  if (isSubmitted) {
    return (
      <div className="pt-24 pb-16 px-6 min-h-screen flex items-center justify-center">
        <div className="max-w-md mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Check className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Booking Submitted!</h1>
          <p className="mb-8" style={{ color: '#737373' }}>Detail booking sudah dikirim via WhatsApp. Tim kami akan menghubungi Anda untuk konfirmasi.</p>
          <Link href="/" className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-medium text-white btn-primary">Kembali ke Homepage</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-16 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-gray-900">Booking Mobil</h1>
          <p className="text-lg" style={{ color: '#737373' }}>Isi form di bawah untuk booking mobil impianmu</p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center mb-12">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`flex items-center justify-center w-10 h-10 rounded-full font-semibold transition-colors ${currentStep >= step.id ? "bg-primary text-white" : "bg-gray-200 text-gray-400"}`}>
                {currentStep > step.id ? <Check className="w-5 h-5" /> : step.id}
              </div>
              <span className={`ml-3 text-sm hidden md:inline ${currentStep >= step.id ? "text-gray-900" : "text-gray-400"}`}>{step.title}</span>
              {index < steps.length - 1 && <div className={`w-12 md:w-20 h-0.5 mx-4 ${currentStep > step.id ? "bg-primary" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <div className="rounded-2xl border p-6 md:p-8 shadow-sm glass">
          {/* Step 1 */}
          {currentStep === 1 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Pilih Mobil</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {cars.map((car) => (
                  <div key={car.id} onClick={() => setSelectedCar(car)} className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedCar?.id === car.id ? "border-primary bg-orange-50" : "border-gray-200 hover:border-gray-300"}`}>
                    <div className="flex items-center gap-4">
                      <img src={car.image} alt={car.name} className="w-20 h-14 object-cover rounded-lg" />
                      <div>
                        <p className="font-medium text-gray-900">{car.name}</p>
                        <p className="text-primary font-semibold">{formatPrice(car.price)}/hari</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div
                className="mt-6 p-4 rounded-xl border transition-colors"
                style={{
                  borderColor: withDriver ? '#22c55e' : '#e5e5e5',
                  backgroundColor: withDriver ? 'rgba(34, 197, 94, 0.1)' : '#f9fafb'
                }}
              >
                <label className="flex items-center gap-4 cursor-pointer select-none">
                  <div className="relative">
                    <input
                      type="checkbox"
                      checked={withDriver}
                      onChange={(e) => setWithDriver(e.target.checked)}
                      className="sr-only"
                    />
                    <div
                      className="w-6 h-6 rounded border-2 flex items-center justify-center transition-colors"
                      style={{
                        backgroundColor: withDriver ? '#22c55e' : 'white',
                        borderColor: withDriver ? '#22c55e' : '#d1d5db'
                      }}
                    >
                      {withDriver && (
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Include Sopir</p>
                    <p className="text-sm" style={{ color: withDriver ? '#16a34a' : '#737373' }}>+Rp 150.000/hari</p>
                  </div>
                </label>
              </div>
            </div>
          )}

          {/* Step 2 */}
          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Detail Booking</h2>
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#737373' }}><Calendar className="w-4 h-4 inline mr-2" />Tanggal Mulai</label>
                    <input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} min={new Date().toISOString().split("T")[0]} className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                  </div>
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#737373' }}><Calendar className="w-4 h-4 inline mr-2" />Tanggal Selesai</label>
                    <input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} min={startDate || new Date().toISOString().split("T")[0]} className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                  </div>
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#737373' }}><MapPin className="w-4 h-4 inline mr-2" />Lokasi Penjemputan</label>
                  <input type="text" value={pickupLocation} onChange={(e) => setPickupLocation(e.target.value)} placeholder="Contoh: Hotel Marriott Yogyakarta" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                </div>
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#737373' }}>Catatan (opsional)</label>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Catatan tambahan" rows={3} className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white resize-none" style={{ borderColor: '#e5e5e5' }} />
                </div>
              </div>
            </div>
          )}

          {/* Step 3 */}
          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Data Diri</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#737373' }}><User className="w-4 h-4 inline mr-2" />Nama Lengkap</label>
                  <input type="text" value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="Masukkan nama lengkap" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#737373' }}>No. WhatsApp</label>
                    <input type="tel" value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="08xxxxxxxxxx" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                  </div>
                  <div>
                    <label className="block text-sm mb-2" style={{ color: '#737373' }}>Email</label>
                    <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="email@example.com" className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-primary bg-white" style={{ borderColor: '#e5e5e5' }} />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 4 */}
          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-6">Konfirmasi Booking</h2>
              <div className="space-y-6">
                <div className="p-6 rounded-xl border bg-gray-50" style={{ borderColor: '#e5e5e5' }}>
                  <h3 className="font-semibold text-gray-900 mb-4">Ringkasan Booking</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between"><span style={{ color: '#737373' }}>Mobil</span><span className="text-gray-900">{selectedCar?.name}</span></div>
                    <div className="flex justify-between"><span style={{ color: '#737373' }}>Sopir</span><span className="text-gray-900">{withDriver ? "Ya (+Rp 150.000/hari)" : "Tidak"}</span></div>
                    <div className="flex justify-between"><span style={{ color: '#737373' }}>Tanggal</span><span className="text-gray-900">{startDate} - {endDate}</span></div>
                    <div className="flex justify-between"><span style={{ color: '#737373' }}>Durasi</span><span className="text-gray-900">{calculateDays()} hari</span></div>
                    <div className="flex justify-between"><span style={{ color: '#737373' }}>Lokasi</span><span className="text-gray-900">{pickupLocation}</span></div>
                  </div>
                </div>
                <div className="p-6 rounded-xl border bg-gray-50" style={{ borderColor: '#e5e5e5' }}>
                  <h3 className="font-semibold text-gray-900 mb-4">Data Pemesan</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between"><span style={{ color: '#737373' }}>Nama</span><span className="text-gray-900">{customerName}</span></div>
                    <div className="flex justify-between"><span style={{ color: '#737373' }}>WhatsApp</span><span className="text-gray-900">{customerPhone}</span></div>
                    <div className="flex justify-between"><span style={{ color: '#737373' }}>Email</span><span className="text-gray-900">{customerEmail || "-"}</span></div>
                  </div>
                </div>
                <div className="p-6 rounded-xl border" style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)', borderColor: 'rgba(249, 115, 22, 0.3)' }}>
                  <div className="flex justify-between items-center">
                    <span className="text-lg text-gray-900">Total</span>
                    <span className="text-3xl font-bold text-primary">{formatPrice(calculateTotal())}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t" style={{ borderColor: '#e5e5e5' }}>
            <button onClick={() => setCurrentStep(currentStep - 1)} disabled={currentStep === 1} className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-colors ${currentStep === 1 ? "opacity-30 cursor-not-allowed" : "border-2 hover:bg-orange-50"}`} style={{ color: '#f97316', borderColor: '#f97316' }}>
              <ArrowLeft className="w-4 h-4" />Kembali
            </button>
            {currentStep < 4 ? (
              <button onClick={() => setCurrentStep(currentStep + 1)} disabled={!canProceed()} className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium ${canProceed() ? "btn-primary text-white" : "opacity-50 cursor-not-allowed bg-gray-200"}`}>
                Lanjut<ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button onClick={handleSubmit} disabled={isSubmitting} className="flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-white btn-primary">
                {isSubmitting ? "Mengirim..." : "Submit Booking"}
                {!isSubmitting && <ArrowRight className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
