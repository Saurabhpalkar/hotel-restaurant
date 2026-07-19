import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  return (
    <section id="reviews" className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-cream/25 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Title */}
        <div className="max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold block">
            GUEST EXPERIENCES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B3D91] tracking-tight">
            Hear From Our <span className="text-gold italic font-serif">Guests</span>
          </h2>
          <div className="h-1.5 w-20 bg-gold rounded-full mx-auto" />
        </div>

        {/* Carousel Viewport */}
        <div className="relative min-h-[300px] flex items-center justify-center">
          
          {/* Quote Icon Background */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 text-primary/5 select-none pointer-events-none">
            <Quote className="w-40 h-40 fill-current" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-6 max-w-3xl"
            >
              {/* Star rating cards */}
              <div className="flex items-center justify-center space-x-1">
                {[...Array(TESTIMONIALS_DATA[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-current" />
                ))}
              </div>

              {/* Guest Comment */}
              <p className="font-sans text-base sm:text-xl md:text-2xl text-gray-700 leading-relaxed font-light italic">
                "{TESTIMONIALS_DATA[activeIndex].comment}"
              </p>

              {/* Guest metadata */}
              <div className="flex items-center justify-center space-x-4 pt-4">
                <img
                  src={TESTIMONIALS_DATA[activeIndex].avatarUrl}
                  alt={TESTIMONIALS_DATA[activeIndex].name}
                  className="w-12 h-12 rounded-full border border-gold/30 object-cover shadow-md"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left space-y-0.5">
                  <h4 className="font-display font-bold text-[#0B3D91] text-base tracking-wide">
                    {TESTIMONIALS_DATA[activeIndex].name}
                  </h4>
                  <p className="font-mono text-xs text-gray-500 tracking-wide uppercase">
                    {TESTIMONIALS_DATA[activeIndex].location} • {TESTIMONIALS_DATA[activeIndex].date}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Left/Right manual click controls */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-[#0B3D91]/40 hover:text-gold transition-colors p-2 rounded-full border border-gray-100 hover:border-gold/50 bg-white/50 backdrop-blur-sm shadow-md cursor-pointer hidden md:block"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-[#0B3D91]/40 hover:text-gold transition-colors p-2 rounded-full border border-gray-100 hover:border-gold/50 bg-white/50 backdrop-blur-sm shadow-md cursor-pointer hidden md:block"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Dots indicators */}
        <div className="flex justify-center space-x-2.5 mt-8">
          {TESTIMONIALS_DATA.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                activeIndex === idx ? 'w-8 bg-[#0B3D91]' : 'w-2 bg-gray-200'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
