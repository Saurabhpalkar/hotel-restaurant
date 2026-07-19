import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, Sparkles } from 'lucide-react';
import { HERO_SLIDES } from '../data';
import { useLanguage } from '../context/LanguageContext';

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { language, t } = useLanguage();

  const slideTitles = [
    t('hero.title1'),
    t('hero.title2'),
    t('hero.title3')
  ];

  const slideSubtitles = [
    t('hero.subtitle1'),
    t('hero.subtitle2'),
    t('hero.subtitle3')
  ];

  // Auto-advance slides every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div id="home" className="relative h-screen w-full overflow-hidden bg-black">
      
      {/* Background Slides */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1] }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Premium Neutral Overlays - Soft dark layer at top/bottom for text contrast, allowing original colors to breathe */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/85 z-10" />
          <div className="absolute inset-0 bg-black/25 z-10" />
          <img
            src={HERO_SLIDES[currentSlide].image}
            alt={HERO_SLIDES[currentSlide].title}
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </AnimatePresence>

      {/* Floating Sparkle Particles */}
      <div className="absolute inset-0 pointer-events-none z-20 overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{
              opacity: 0,
              y: '100vh',
              x: `${15 + i * 15}vw`,
              scale: Math.random() * 0.5 + 0.5,
            }}
            animate={{
              opacity: [0, 0.4, 0.4, 0],
              y: '-10vh',
              x: [`${15 + i * 15}vw`, `${15 + i * 15 + (Math.random() * 10 - 5)}vw`],
            }}
            transition={{
              duration: 12 + Math.random() * 8,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 2,
            }}
            className="absolute text-gold/30"
          >
            <Sparkles className="w-3.5 h-3.5 fill-current" />
          </motion.div>
        ))}
      </div>

      {/* Main Content Area (Centered typography and spacious layouts) */}
      <div className="relative max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-center pt-24 z-30">
        <div className="max-w-3xl text-left space-y-8">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center space-x-2 bg-gold/10 border border-gold/30 px-3.5 py-1.5 rounded-full"
          >
            <Sparkles className="w-4 h-4 text-gold animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-wider text-gold uppercase">
              {t('hero.badge')}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            key={`title-${currentSlide}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-7xl font-black text-white tracking-tight leading-tight"
          >
            {slideTitles[currentSlide].split(' ').map((word, index) => {
              const highlights = [
                'Hemant', 'Caves', 'Retreat', 'Grandeur', 
                'भव्यता', 'सीफूड', 'कोकणी', 'रायगड', 'स्थानिक', 'ऐतिहासिक'
              ];
              if (highlights.includes(word)) {
                return <span key={index} className="text-gold block sm:inline">{word} </span>;
              }
              return word + ' ';
            })}
          </motion.h1>

          {/* Subtitle description */}
          <motion.p
            key={`sub-${currentSlide}`}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-white/90 font-sans max-w-2xl leading-relaxed font-light"
          >
            {slideSubtitles[currentSlide]}
          </motion.p>

          {/* Core Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a
              href="#rooms"
              className="bg-gold hover:bg-gold-hover text-[#1E1E1E] font-display text-xs sm:text-sm font-bold uppercase tracking-widest px-6 py-4 rounded-sm transition-all duration-300 shadow-lg hover:shadow-gold/20 flex items-center group cursor-pointer"
              id="hero-rooms-cta"
            >
              {t('hero.explore')}
              <ChevronRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#about"
              className="bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/45 text-white font-display text-xs sm:text-sm font-bold uppercase tracking-widest px-6 py-4 rounded-sm transition-all duration-300 backdrop-blur-sm cursor-pointer"
              id="hero-about-cta"
            >
              {language === 'en' ? 'Our Story' : 'आमची कहाणी'}
            </a>
          </motion.div>
        </div>
      </div>

      {/* Carousel Dot Indicators */}
      <div className="absolute bottom-10 right-8 sm:right-12 z-30 flex space-x-2">
        {HERO_SLIDES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
              currentSlide === index ? 'bg-gold w-8' : 'bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Down Chevron Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 hidden sm:block">
        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="text-white/60 hover:text-gold transition-colors"
        >
          <span className="sr-only">Scroll down</span>
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.a>
      </div>
    </div>
  );
}
