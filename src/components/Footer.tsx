import React, { useState } from 'react';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Compass, Send, Check } from 'lucide-react';
import { HOTEL_INFO } from '../data';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
        setSubscribed(false);
      }, 5000);
    }
  };

  return (
    <footer className="bg-[#0B3D91] text-white pt-20 pb-8 border-t border-gold/10 relative overflow-hidden">
      {/* Visual top border line */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-6 text-left">
            <div className="flex flex-col">
              <span className="font-display text-2xl font-bold tracking-wider text-white">
                HOTEL <span className="text-gold">HEMANT</span>
              </span>
              <span className="text-xs font-mono tracking-widest text-gold/80 -mt-1">
                MAHAD • MAHARASHTRA
              </span>
            </div>
            
            <p className="font-sans text-xs sm:text-sm text-white/70 leading-relaxed font-light">
              Premium modern accommodation located on the Mumbai-Goa Highway at Mahad. Resting right at the base of the ancient 2nd-century Gandharpale Buddhist Caves.
            </p>

            {/* Social Links */}
            <div className="flex space-x-3.5 pt-2">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-gold hover:text-[#1E1E1E] text-white p-2.5 rounded-full transition-all border border-white/10" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-gold hover:text-[#1E1E1E] text-white p-2.5 rounded-full transition-all border border-white/10" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="bg-white/5 hover:bg-gold hover:text-[#1E1E1E] text-white p-2.5 rounded-full transition-all border border-white/10" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-6 text-left">
            <h4 className="font-display font-bold text-sm tracking-widest text-gold uppercase">
              Quick Links
            </h4>
            <ul className="space-y-3 font-sans text-sm text-white/80 font-light">
              <li>
                <a href="#home" className="hover:text-gold transition-colors block">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-gold transition-colors block">About Us</a>
              </li>
              <li>
                <a href="#rooms" className="hover:text-gold transition-colors block">Suites & Rooms</a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-gold transition-colors block">Amenities</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-gold transition-colors block">Visual Gallery</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="lg:col-span-3 space-y-6 text-left">
            <h4 className="font-display font-bold text-sm tracking-widest text-gold uppercase">
              Find Us
            </h4>
            <ul className="space-y-4 font-sans text-xs sm:text-sm text-white/80 font-light">
              <li className="flex items-start space-x-3.5">
                <MapPin className="w-4.5 h-4.5 text-gold shrink-0 mt-0.5" />
                <span className="leading-relaxed text-white/70">
                  {HOTEL_INFO.address}
                </span>
              </li>
              <li className="flex items-center space-x-3.5">
                <Phone className="w-4.5 h-4.5 text-gold shrink-0" />
                <a href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`} className="hover:text-gold transition-colors">
                  {HOTEL_INFO.phone}
                </a>
              </li>
              <li className="flex items-center space-x-3.5">
                <Mail className="w-4.5 h-4.5 text-gold shrink-0" />
                <a href={`mailto:${HOTEL_INFO.email}`} className="hover:text-gold transition-colors break-all">
                  {HOTEL_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3 space-y-6 text-left">
            <h4 className="font-display font-bold text-sm tracking-widest text-gold uppercase">
              Newsletter
            </h4>
            <p className="font-sans text-xs text-white/70 leading-relaxed font-light">
              Subscribe to receive exclusive festive discounts, Raigad trekking schedules, and special travel offers.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full bg-white/5 border border-white/10 rounded-sm py-3 pl-4 pr-11 text-xs text-white focus:outline-none focus:border-gold transition-colors"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1/2 -translate-y-1/2 bg-gold hover:bg-gold-hover text-[#1E1E1E] p-2 rounded-sm transition-all cursor-pointer"
                  aria-label="Subscribe"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
                </button>
              </div>
              {subscribed && (
                <p className="font-mono text-[10px] text-green-400 animate-pulse">
                  ✓ Successfully subscribed! Check your inbox.
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar: Copyright and reference */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs font-mono text-white/40 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} {HOTEL_INFO.name}. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <a href="#about" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-white transition-colors">Terms of Stay</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
