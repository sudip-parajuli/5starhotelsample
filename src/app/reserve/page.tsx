"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Calendar, Users, Home as HomeIcon, MessageSquare, Phone, Mail, User } from "lucide-react";

function ReservationForm() {
  const searchParams = useSearchParams();
  const initialRoom = searchParams.get("room") || "river-view-suite";
  const initialInterest = searchParams.get("interest") || "";

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    roomType: initialRoom,
    guests: "2",
    specialRequests: initialInterest ? `Interested in: ${initialInterest}` : "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
      {/* Contact Card */}
      <div className="lg:col-span-4 flex flex-col justify-between space-y-8 lg:border-r lg:border-luxury-gold/15 lg:pr-12">
        <div className="space-y-6">
          <span className="text-[10px] tracking-widest text-luxury-gold font-sans uppercase">Exclusive Inquiries</span>
          <h2 className="font-serif text-3xl text-luxury-ivory font-light leading-tight">
            Reservations & Assistance
          </h2>
          <p className="text-xs font-sans text-luxury-stone/70 leading-relaxed">
            Our guest experience coordinators are available 24/7 to assist with your bookings, helicopter charter flight transfers, or dietary arrangements.
          </p>
        </div>

        <div className="space-y-4 text-xs font-sans text-luxury-stone/80">
          <div className="flex items-center space-x-3">
            <Phone size={14} className="text-luxury-gold" />
            <span>+977-1-4422330</span>
          </div>
          <div className="flex items-center space-x-3">
            <Mail size={14} className="text-luxury-gold" />
            <span>experience@sunkoshioasis.com</span>
          </div>
        </div>
      </div>

      {/* Form Area */}
      <div className="lg:col-span-8 bg-luxury-charcoal border border-luxury-gold/5 p-8 md:p-12 relative overflow-hidden">
        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="h-full flex flex-col items-center justify-center text-center py-12"
          >
            <div className="w-12 h-12 rounded-full border border-luxury-gold flex items-center justify-center mb-6">
              <span className="text-luxury-gold text-lg">✓</span>
            </div>
            <h3 className="font-serif text-2xl text-luxury-ivory mb-3">Inquiry Logged</h3>
            <p className="text-xs font-sans text-luxury-stone/70 max-w-sm leading-relaxed mb-6">
              Thank you, <span className="text-luxury-ivory">{formData.fullName}</span>. Your reservation request for the <span className="text-luxury-ivory">{formData.roomType.replace(/-/g, " ").toUpperCase()}</span> has been securely logged. Our Guest Experience team will call you within 2 hours.
            </p>
            <button
              onClick={() => setIsSubmitted(false)}
              className="text-[10px] tracking-widest text-luxury-gold hover:text-luxury-ivory transition-colors border-b border-luxury-gold/30 hover:border-luxury-ivory pb-0.5"
            >
              SUBMIT ANOTHER REQUEST
            </button>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] tracking-widest text-luxury-stone/60 font-sans uppercase">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-stone/40" size={14} />
                  <input
                    type="text"
                    required
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full bg-luxury-black/50 border border-luxury-gold/10 focus:border-luxury-gold px-10 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] tracking-widest text-luxury-stone/60 font-sans uppercase">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-stone/40" size={14} />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-luxury-black/50 border border-luxury-gold/10 focus:border-luxury-gold px-10 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors"
                    placeholder="name@example.com"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Phone */}
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] tracking-widest text-luxury-stone/60 font-sans uppercase">Phone Number</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-stone/40" size={14} />
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-luxury-black/50 border border-luxury-gold/10 focus:border-luxury-gold px-10 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors"
                    placeholder="+977-9800000000"
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] tracking-widest text-luxury-stone/60 font-sans uppercase">Number of Guests</label>
                <div className="relative">
                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-stone/40" size={14} />
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full bg-luxury-black/50 border border-luxury-gold/10 focus:border-luxury-gold px-10 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors appearance-none cursor-pointer"
                  >
                    <option value="1" className="bg-luxury-charcoal">1 Guest</option>
                    <option value="2" className="bg-luxury-charcoal">2 Guests</option>
                    <option value="3" className="bg-luxury-charcoal">3 Guests</option>
                    <option value="4" className="bg-luxury-charcoal">4+ Guests</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Check-In */}
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] tracking-widest text-luxury-stone/60 font-sans uppercase">Check-In Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-stone/40 z-10 pointer-events-none" size={14} />
                  <input
                    type="date"
                    required
                    value={formData.checkIn}
                    onChange={(e) => setFormData({ ...formData, checkIn: e.target.value })}
                    onClick={(e) => { try { e.currentTarget.showPicker(); } catch {} }}
                    onFocus={(e) => { try { e.currentTarget.showPicker(); } catch {} }}
                    className="w-full bg-luxury-black/50 border border-luxury-gold/10 focus:border-luxury-gold pl-10 pr-4 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors cursor-pointer"
                  />
                </div>
              </div>

              {/* Check-Out */}
              <div className="flex flex-col space-y-2">
                <label className="text-[10px] tracking-widest text-luxury-stone/60 font-sans uppercase">Check-Out Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-stone/40 z-10 pointer-events-none" size={14} />
                  <input
                    type="date"
                    required
                    value={formData.checkOut}
                    onChange={(e) => setFormData({ ...formData, checkOut: e.target.value })}
                    onClick={(e) => { try { e.currentTarget.showPicker(); } catch {} }}
                    onFocus={(e) => { try { e.currentTarget.showPicker(); } catch {} }}
                    className="w-full bg-luxury-black/50 border border-luxury-gold/10 focus:border-luxury-gold pl-10 pr-4 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Room Choice */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] tracking-widest text-luxury-stone/60 font-sans uppercase">Sanctuary Type</label>
              <div className="relative">
                <HomeIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-luxury-stone/40" size={14} />
                <select
                  value={formData.roomType}
                  onChange={(e) => setFormData({ ...formData, roomType: e.target.value })}
                  className="w-full bg-luxury-black/50 border border-luxury-gold/10 focus:border-luxury-gold px-10 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="river-view-suite" className="bg-luxury-charcoal">River View Suite (95 SQ.M. | From $350)</option>
                  <option value="valley-villa" className="bg-luxury-charcoal">Valley Premium Villa (140 SQ.M. | From $550)</option>
                  <option value="oasis-room" className="bg-luxury-charcoal">Oasis Deluxe Room (60 SQ.M. | From $250)</option>
                  <option value="presidential-suite" className="bg-luxury-charcoal">Himalayan Presidential Suite (220 SQ.M. | From $950)</option>
                </select>
              </div>
            </div>

            {/* Special Request */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] tracking-widest text-luxury-stone/60 font-sans uppercase">Special requests / Transfers</label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-4 text-luxury-stone/40" size={14} />
                <textarea
                  value={formData.specialRequests}
                  onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                  rows={4}
                  className="w-full bg-luxury-black/50 border border-luxury-gold/10 focus:border-luxury-gold px-10 py-3 text-xs text-luxury-ivory font-sans focus:outline-none transition-colors resize-none"
                  placeholder="E.g. helicopter transfer, dietary requirements, spa scheduling..."
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-luxury-gold hover:bg-luxury-goldHover disabled:bg-luxury-gold/50 text-luxury-black text-xs font-sans tracking-widest font-semibold transition-all duration-300 hover:tracking-[0.2em]"
            >
              {loading ? "TRANSMITTING INQUIRY..." : "SEND RESERVATION REQUEST"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function ReservePage() {
  return (
    <div className="bg-luxury-black text-luxury-ivory min-h-screen pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <Suspense fallback={<div className="text-center py-24 text-xs font-sans tracking-widest text-luxury-gold">LOADING PORTAL...</div>}>
          <ReservationForm />
        </Suspense>
      </div>
    </div>
  );
}
