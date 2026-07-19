import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Users, Calculator, MessageSquare, Check, Sparkles } from 'lucide-react';
import { ROOMS_DATA, HOTEL_INFO } from '../data';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoomId?: string;
  preselectedDates?: { checkIn: string; checkOut: string; guests: number };
}

export default function BookingModal({
  isOpen,
  onClose,
  preselectedRoomId,
  preselectedDates,
}: BookingModalProps) {
  const [roomId, setRoomId] = useState(preselectedRoomId || ROOMS_DATA[0].id);
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  // Sync state if preselected values change
  useEffect(() => {
    if (preselectedRoomId) {
      setRoomId(preselectedRoomId);
    }
  }, [preselectedRoomId]);

  useEffect(() => {
    if (preselectedDates) {
      setCheckIn(preselectedDates.checkIn);
      setCheckOut(preselectedDates.checkOut);
      setGuests(preselectedDates.guests);
    } else {
      const today = new Date();
      const tomorrow = new Date();
      tomorrow.setDate(today.getDate() + 1);
      
      setCheckIn(today.toISOString().split('T')[0]);
      setCheckOut(tomorrow.toISOString().split('T')[0]);
    }
  }, [preselectedDates, isOpen]);

  // Calculations
  const selectedRoom = ROOMS_DATA.find((r) => r.id === roomId) || ROOMS_DATA[0];
  
  const [nights, setNights] = useState(1);
  const [totalPrice, setTotalPrice] = useState(selectedRoom.price);

  useEffect(() => {
    if (checkIn && checkOut) {
      const d1 = new Date(checkIn);
      const d2 = new Date(checkOut);
      const diffTime = Math.abs(d2.getTime() - d1.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNights(diffDays || 1);
    } else {
      setNights(1);
    }
  }, [checkIn, checkOut]);

  useEffect(() => {
    setTotalPrice(selectedRoom.price * nights);
  }, [selectedRoom, nights]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Compile WhatsApp Prefilled Text
    const formattedCheckIn = new Date(checkIn).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const formattedCheckOut = new Date(checkOut).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const msg = `Hello Hotel Hemant! I would like to request room availability and confirm a booking:
• Name: ${name}
• Contact: ${phone}
• Accommodation: ${selectedRoom.name}
• Check-In: ${formattedCheckIn}
• Check-Out: ${formattedCheckOut}
• Stay Length: ${nights} Night(s)
• Total Guests: ${guests}
• Est. Price: ₹${totalPrice}
${specialRequests ? `• Requests: ${specialRequests}` : ''}

Please confirm if this reservation is available!`;

    const encodedMsg = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsapp}?text=${encodedMsg}`;
    
    // Open in new tab
    window.open(whatsappUrl, '_blank');

    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
      // Reset inputs
      setName('');
      setPhone('');
      setSpecialRequests('');
    }, 5000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Overlay Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0B3D91]/85 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="bg-white rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl border border-gold/10 relative z-10 text-left flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-[#0B3D91] text-white p-6 relative">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gold/5 rounded-full blur-xl pointer-events-none" />
              <button
                onClick={onClose}
                className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5.5 h-5.5" />
              </button>
              <span className="font-mono text-[10px] tracking-widest text-gold uppercase font-bold">
                Direct Booking Portal
              </span>
              <h3 className="font-serif text-xl sm:text-2xl font-bold mt-1 tracking-wide">
                Reservations at Hotel Hemant
              </h3>
            </div>

            {/* Scrollable Content */}
            <div className="overflow-y-auto p-6 space-y-6 flex-grow max-h-[calc(90vh-120px)] no-scrollbar">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="booking-form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-4"
                  >
                    {/* Select Room */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">
                        Choose Accommodation
                      </label>
                      <select
                        value={roomId}
                        onChange={(e) => setRoomId(e.target.value)}
                        className="w-full bg-cream border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all appearance-none"
                      >
                        {ROOMS_DATA.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} (₹{room.price}/night)
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Dates Selection (Row) */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">
                          Check-In
                        </label>
                        <input
                          type="date"
                          required
                          value={checkIn}
                          min={new Date().toISOString().split('T')[0]}
                          onChange={(e) => setCheckIn(e.target.value)}
                          className="w-full bg-cream border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">
                          Check-Out
                        </label>
                        <input
                          type="date"
                          required
                          value={checkOut}
                          min={checkIn || new Date().toISOString().split('T')[0]}
                          onChange={(e) => setCheckOut(e.target.value)}
                          className="w-full bg-cream border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Guests Count */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">
                        Number of Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(Number(e.target.value))}
                        className="w-full bg-cream border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all appearance-none"
                      >
                        <option value="1">1 Guest</option>
                        <option value="2">2 Guests</option>
                        <option value="3">3 Guests</option>
                        <option value="4">4 Guests</option>
                        <option value="5">5+ Guests (Large family)</option>
                      </select>
                    </div>

                    {/* Guest Information divider */}
                    <div className="pt-2 border-t border-gray-100 space-y-4">
                      <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold block">
                        Your Contact Information
                      </span>

                      {/* Name */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full bg-cream border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all"
                        />
                      </div>

                      {/* Phone */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">
                          Mobile Phone (preferably WhatsApp)
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full bg-cream border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all"
                        />
                      </div>

                      {/* Special Requests */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">
                          Special Requests (Optional)
                        </label>
                        <input
                          type="text"
                          value={specialRequests}
                          onChange={(e) => setSpecialRequests(e.target.value)}
                          placeholder="Extra bed, veg lunch, Raigad guide, etc."
                          className="w-full bg-cream border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Estimator display */}
                    <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 flex justify-between items-center text-left">
                      <div className="space-y-0.5">
                        <span className="text-[9px] font-mono uppercase tracking-wider text-gray-400 flex items-center">
                          <Calculator className="w-3 h-3 mr-1 text-gold" />
                          Rate Calculation
                        </span>
                        <p className="font-sans text-xs text-gray-600 font-light">
                          ₹{selectedRoom.price} x {nights} Night(s)
                        </p>
                      </div>
                      <div className="text-right">
                        <span className="text-[9px] font-mono uppercase tracking-wider text-gray-400 block">Est. Total</span>
                        <span className="font-display text-lg font-bold text-gold">₹{totalPrice}</span>
                      </div>
                    </div>

                    {/* CTA Submit Button via WhatsApp */}
                    <button
                      type="submit"
                      className="w-full bg-green-600 hover:bg-green-700 text-white font-display text-xs font-bold uppercase tracking-wider py-4 rounded-lg transition-all shadow-md flex items-center justify-center space-x-2 border border-green-500 cursor-pointer mt-2"
                      id="modal-whatsapp-confirm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Confirm Stay via WhatsApp</span>
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col justify-center items-center py-12 space-y-6 text-center"
                  >
                    <div className="bg-green-100 text-green-600 p-4.5 rounded-full shadow-inner animate-bounce">
                      <Check className="w-10 h-10" />
                    </div>
                    
                    <div className="space-y-2">
                      <h4 className="font-display text-2xl font-bold text-[#0B3D91]">
                        Request Sent!
                      </h4>
                      <p className="font-sans text-sm text-gray-500 max-w-sm leading-relaxed font-light">
                        We have opened <span className="font-bold text-primary">WhatsApp</span> on your device with your prefilled booking info. Please hit send to complete the reservation!
                      </p>
                    </div>

                    <div className="flex items-center space-x-1.5 bg-gold/10 border border-gold/20 px-3.5 py-1.5 rounded-full text-xs font-mono text-gold uppercase tracking-wider">
                      <Sparkles className="w-3.5 h-3.5 animate-spin" />
                      <span>Direct Rate Secured</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
