import { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { LanguageProvider } from './context/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingBar from './components/BookingBar';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Dining from './components/Dining';
import Gallery from './components/Gallery';
import Attractions from './components/Attractions';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import { MessageSquare, PhoneCall } from 'lucide-react';
import { HOTEL_INFO } from './data';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedRoomId, setSelectedRoomId] = useState<string | undefined>(undefined);
  const [selectedDates, setSelectedDates] = useState<{ checkIn: string; checkOut: string; guests: number } | undefined>(undefined);

  useEffect(() => {
    // Initialize Lenis scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
    });

    // RAF Loop
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Clean up on unmount
    return () => {
      lenis.destroy();
    };
  }, []);

  const handleOpenBooking = (
    roomId?: string,
    dates?: { checkIn: string; checkOut: string; guests: number }
  ) => {
    setSelectedRoomId(roomId);
    setSelectedDates(dates);
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
    setSelectedRoomId(undefined);
    setSelectedDates(undefined);
  };

  const handleFloatingWhatsApp = () => {
    const defaultMsg = encodeURIComponent(
      'Hello Hotel Hemant! I am interested in booking a stay at your hotel. Please guide me regarding room availability and rates.'
    );
    window.open(`https://wa.me/${HOTEL_INFO.whatsapp}?text=${defaultMsg}`, '_blank');
  };

  return (
    <LanguageProvider>
      <div className="relative min-h-screen bg-cream selection:bg-gold selection:text-[#0B3D91]">
        {/* Navigation */}
        <Navbar onOpenBooking={() => handleOpenBooking()} />

        {/* Main Sections */}
        <Hero />
        <BookingBar onOpenBooking={handleOpenBooking} />
        <About />
        <Rooms onOpenBooking={(roomId) => handleOpenBooking(roomId)} />
        <Amenities />
        <Dining />
        <Gallery />
        <Attractions />
        <Testimonials />
        <Contact />
        <Footer />

        {/* Interactive Booking Modal */}
        <BookingModal
          isOpen={bookingModalOpen}
          onClose={handleCloseBooking}
          preselectedRoomId={selectedRoomId}
          preselectedDates={selectedDates}
        />

        {/* Premium Floating Actions (Lower Right Corner) */}
        <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 items-end pointer-events-none">
          
          {/* Call Floating Action */}
          <a
            href={`tel:${HOTEL_INFO.phone.replace(/\s+/g, '')}`}
            className="pointer-events-auto bg-primary hover:bg-[#072d6e] text-white p-3.5 rounded-full shadow-lg border border-gold/20 transition-all hover:scale-110 flex items-center justify-center group"
            title="Call Hotel Hemant Front Desk"
            id="floating-call-action"
          >
            <PhoneCall className="w-5 h-5" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-display text-xs font-bold uppercase tracking-wider text-gold">
              Call Front Desk
            </span>
          </a>

          {/* WhatsApp Floating Action */}
          <button
            onClick={handleFloatingWhatsApp}
            className="pointer-events-auto bg-green-600 hover:bg-green-700 text-white p-4 rounded-full shadow-2xl border border-green-500 transition-all hover:scale-110 flex items-center justify-center group relative animate-pulse"
            title="Chat with Hotel Hemant via WhatsApp"
            id="floating-whatsapp-action"
          >
            <MessageSquare className="w-6 h-6 fill-current" />
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-display text-xs font-bold uppercase tracking-wider text-white">
              Chat on WhatsApp
            </span>
            {/* Subtle notification badge */}
            <span className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full border border-white" />
          </button>

        </div>
      </div>
    </LanguageProvider>
  );
}
