import { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, Globe } from 'lucide-react';
import { HOTEL_INFO } from '../data';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenBooking: (roomType?: string) => void;
}

export default function Navbar({ onOpenBooking }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: t('nav.about'), href: '#about' },
    { label: t('nav.rooms'), href: '#rooms' },
    { label: t('nav.amenities'), href: '#amenities' },
    { label: t('nav.dining'), href: '#dining' },
    { label: t('nav.gallery'), href: '#gallery' },
    { label: t('nav.attractions'), href: '#attractions' },
    { label: t('nav.reviews'), href: '#reviews' },
    { label: t('nav.contact'), href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B3D91]/90 backdrop-blur-md border-b border-gold/20 py-3 shadow-lg'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand */}
          <a href="#home" className="flex items-center gap-2.5 select-none">
            <div className="w-9 h-9 bg-primary border border-gold/30 rounded-full flex items-center justify-center shadow-lg shrink-0">
              <span className="text-gold font-serif font-black text-xl italic leading-none">H</span>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-serif text-lg sm:text-xl font-black tracking-tight text-white uppercase leading-none">
                HOTEL <span className="text-gold">HEMANT</span>
              </span>
              <span className="text-[9px] font-mono tracking-widest text-gold/80 mt-0.5">
                MAHAD • MAHARASHTRA
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <div className="flex space-x-5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-sm font-medium text-white/90 hover:text-gold transition-colors duration-200 relative group py-2"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center space-x-4 border-l border-white/20 pl-6">
              
              {/* Language Switcher Pill */}
              <div className="flex items-center bg-white/10 rounded-full p-0.5 border border-white/20 mr-1 shrink-0" title="Switch Language / भाषा बदला">
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase transition-all tracking-wider cursor-pointer ${
                    language === 'en'
                      ? 'bg-gold text-[#1E1E1E] shadow-md'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('mr')}
                  className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all tracking-wider cursor-pointer ${
                    language === 'mr'
                      ? 'bg-gold text-[#1E1E1E] shadow-md'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  मराठी
                </button>
              </div>

              <a
                href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center text-white/90 hover:text-gold transition-colors text-sm font-medium whitespace-nowrap"
                id="nav-call-btn"
              >
                <Phone className="w-4 h-4 mr-1.5 text-gold" />
                <span>Call Now</span>
              </a>
              <button
                onClick={() => onOpenBooking()}
                className="bg-gold hover:bg-gold-hover text-[#1E1E1E] font-display text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-sm transition-all duration-300 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] flex items-center whitespace-nowrap"
                id="nav-book-btn"
              >
                <Calendar className="w-4 h-4 mr-1.5" />
                {t('nav.book')}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center space-x-2.5">
            {/* Simple Mobile language selector */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'mr' : 'en')}
              className="flex items-center gap-1.5 bg-white/15 border border-white/25 text-white hover:text-gold px-2.5 py-1.5 rounded-full text-[10px] font-bold transition-all tracking-wide cursor-pointer"
              title="बदला भाषा / Switch Language"
            >
              <Globe className="w-3.5 h-3.5 text-gold" />
              <span>{language === 'en' ? 'मराठी' : 'EN'}</span>
            </button>

            <button
              onClick={() => onOpenBooking()}
              className="bg-gold text-[#1E1E1E] px-3 py-1.5 rounded-sm font-display text-[10px] font-bold uppercase tracking-widest flex items-center"
              id="mobile-nav-book"
            >
              <Calendar className="w-3.5 h-3.5 mr-1" />
              {language === 'en' ? 'Book' : 'बुकिंग'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white hover:text-gold transition-colors p-1 cursor-pointer"
              aria-label="Toggle menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B3D91] border-b border-gold/10 absolute left-0 right-0 top-full shadow-2xl transition-all duration-300">
          <div className="px-4 pt-3 pb-6 space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                className="block px-3 py-2.5 rounded-sm text-base font-medium text-white/90 hover:bg-white/5 hover:text-gold transition-all duration-200 text-left"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-white/10 flex flex-col space-y-3 px-3">
              <a
                href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center text-white/90 hover:text-gold transition-colors text-base font-medium py-1"
              >
                <Phone className="w-5 h-5 mr-3 text-gold" />
                <span>Call {HOTEL_INFO.phone}</span>
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-gold hover:bg-gold-hover text-[#1E1E1E] font-display text-sm font-bold uppercase tracking-wider py-3 rounded-sm transition-all text-center flex items-center justify-center cursor-pointer"
              >
                <Calendar className="w-4 h-4 mr-2" />
                {t('nav.book')}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
