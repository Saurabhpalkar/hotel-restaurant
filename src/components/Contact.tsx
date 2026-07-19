import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Send, CheckCircle, MessageSquare } from 'lucide-react';
import { HOTEL_INFO, ROOMS_DATA } from '../data';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'General Inquiry',
    message: '',
    roomSelection: 'none',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API request or trigger success
    setIsSubmitted(true);
    setTimeout(() => {
      // Auto reset success screen after 5 seconds
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: 'General Inquiry',
        message: '',
        roomSelection: 'none',
      });
    }, 5000);
  };

  const handleWhatsAppDirect = () => {
    // Generate a prefilled WhatsApp text from form inputs
    const selectedRoom = ROOMS_DATA.find(r => r.id === formData.roomSelection);
    const roomText = selectedRoom ? `regarding a ${selectedRoom.name}` : '';
    const text = `Hello Hotel Hemant! My name is ${formData.name}. I am writing ${roomText}. Here are my details:
- Phone: ${formData.phone}
- Email: ${formData.email}
- Message: ${formData.message}`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${HOTEL_INFO.whatsapp}?text=${encodedText}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-cream relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold block">
            GET IN TOUCH
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B3D91] tracking-tight">
            Connect With Our <span className="text-gold italic font-serif">Concierge</span>
          </h2>
          <div className="h-1.5 w-24 bg-gold rounded-full mx-auto" />
          <p className="font-sans text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Have questions about room availability, banquet bookings, or tourist travel guides? Write us a line or start a chat with our reception team instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Direct Info & Google Map */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6 text-left">
              <h3 className="font-serif text-2xl font-bold text-[#0B3D91] tracking-wide">
                Direct Contact
              </h3>
              
              <div className="space-y-4">
                {/* Address */}
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-gold p-2.5 rounded-lg shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Address</span>
                    <p className="font-sans text-sm text-gray-600 leading-relaxed font-light mt-0.5">
                      {HOTEL_INFO.address}
                    </p>
                  </div>
                </div>

                {/* Phones */}
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-gold p-2.5 rounded-lg shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Mobile & Landline</span>
                    <p className="font-sans text-sm text-gray-600 font-light mt-0.5">
                      <a href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-primary font-medium transition-colors">{HOTEL_INFO.phone}</a>
                      <span className="mx-2 text-gray-300">|</span>
                      <a href={`tel:${HOTEL_INFO.landline.replace(/\s+/g, '')}`} className="hover:text-primary transition-colors">{HOTEL_INFO.landline}</a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4">
                  <div className="bg-primary/10 text-gold p-2.5 rounded-lg shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-gray-400 block">Email Address</span>
                    <a href={`mailto:${HOTEL_INFO.email}`} className="font-sans text-sm text-gray-600 font-light mt-0.5 hover:text-primary transition-colors block">
                      {HOTEL_INFO.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Embedded Google Map iframe */}
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100 bg-white h-72 sm:h-80 flex-grow">
              <iframe
                title="Hotel Hemant Location Map"
                src={HOTEL_INFO.googleMapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right Column: Interactive Booking/Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-xl p-6 sm:p-8 relative overflow-hidden h-full">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-4 sm:space-y-6 text-left"
                  >
                    <h3 className="font-serif text-2xl font-bold text-[#0B3D91] tracking-wide mb-2">
                      Send Enquiry
                    </h3>

                    {/* Row 1: Name and Email */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">Full Name</label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your Name"
                          className="w-full bg-cream/50 border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@email.com"
                          className="w-full bg-cream/50 border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all"
                        />
                      </div>
                    </div>

                    {/* Row 2: Phone and Room selection option */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">Phone Number</label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 9XXXX XXXXX"
                          className="w-full bg-cream/50 border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">Interested Suite (Optional)</label>
                        <select
                          name="roomSelection"
                          value={formData.roomSelection}
                          onChange={handleChange}
                          className="w-full bg-cream/50 border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all appearance-none"
                        >
                          <option value="none">General Question / Banquet</option>
                          {ROOMS_DATA.map(r => (
                            <option key={r.id} value={r.id}>{r.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message Box */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-mono font-semibold uppercase tracking-wider text-gray-400">Your message</label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Please write down your requirements, dates of travel, or food catering preferences..."
                        className="w-full bg-cream/50 border border-gray-200 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-gold focus:bg-white transition-all resize-none"
                      />
                    </div>

                    {/* Actions and Submit Buttons row */}
                    <div className="pt-2 flex flex-col sm:flex-row gap-4">
                      {/* Standard Enquiry Email Submit */}
                      <button
                        type="submit"
                        className="flex-1 bg-primary hover:bg-[#072d6e] text-white font-display text-xs font-bold uppercase tracking-wider py-4 rounded-lg transition-all shadow-md flex items-center justify-center space-x-2 cursor-pointer"
                        id="submit-enquiry-email"
                      >
                        <Send className="w-4 h-4 text-gold" />
                        <span>Send Email Inquiry</span>
                      </button>

                      {/* Direct WhatsApp Message Submit */}
                      <button
                        type="button"
                        disabled={!formData.name || !formData.phone}
                        onClick={handleWhatsAppDirect}
                        className={`flex-1 font-display text-xs font-bold uppercase tracking-wider py-4 rounded-lg transition-all shadow-md flex items-center justify-center space-x-2 border cursor-pointer ${
                          formData.name && formData.phone
                            ? 'bg-green-600 hover:bg-green-700 text-white border-green-500 hover:shadow-green-500/20'
                            : 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed'
                        }`}
                        id="submit-enquiry-whatsapp"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>Inquire via WhatsApp</span>
                      </button>
                    </div>

                  </motion.form>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col justify-center items-center h-full text-center py-12 space-y-6"
                  >
                    <div className="bg-green-100 text-green-600 p-4 rounded-full">
                      <CheckCircle className="w-12 h-12" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-display text-2xl font-bold text-[#0B3D91]">
                        Enquiry Sent Successfully!
                      </h3>
                      <p className="font-sans text-sm text-gray-500 max-w-md mx-auto leading-relaxed">
                        Thank you for reaching out to <span className="font-bold text-primary">Hotel Hemant</span>. A guest experience executive will contact you shortly over your provided details.
                      </p>
                    </div>
                    <div className="h-1 w-24 bg-gold rounded-full" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
