import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_DATA } from '../data';

export default function Gallery() {
  const [activeTab, setActiveTab] = useState<'all' | 'rooms' | 'dining' | 'events' | 'surroundings'>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filterTabs = [
    { value: 'all', label: 'All Photos' },
    { value: 'rooms', label: 'Suites & Rooms' },
    { value: 'dining', label: 'Fine Dining' },
    { value: 'events', label: 'Banquets & Events' },
    { value: 'surroundings', label: 'Nature & Surroundings' },
  ] as const;

  const filteredItems = activeTab === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === activeTab);

  const handleOpenLightbox = (itemId: string) => {
    const index = GALLERY_DATA.findIndex(item => item.id === itemId);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNextLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % GALLERY_DATA.length);
    }
  };

  const handlePrevLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold block">
            VISUAL TOUR
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B3D91] tracking-tight">
            Explore the Luxury of <span className="text-gold italic font-serif">Hotel Hemant</span>
          </h2>
          <div className="h-1.5 w-24 bg-gold rounded-full mx-auto" />
          <p className="font-sans text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
            A photographic showcase of our premium suites, authentic dining tables, spacious celebrations hall, and the surrounding green ridges of the Sahyadri.
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filterTabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-5 py-2.5 text-xs sm:text-sm font-display font-medium rounded-full border transition-all cursor-pointer ${
                activeTab === tab.value
                  ? 'bg-primary border-primary text-gold font-bold shadow-md'
                  : 'bg-white border-gray-200 text-gray-600 hover:text-primary hover:border-primary'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid with Framer Motion Layout animations */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -5 }}
                onClick={() => handleOpenLightbox(item.id)}
                className="group relative h-72 rounded-xl overflow-hidden shadow-md hover:shadow-2xl cursor-zoom-in border border-gray-100"
              >
                <img
                  src={item.url}
                  alt={item.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                
                {/* Image Info Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-left">
                  <div className="bg-gold/10 text-gold border border-gold/30 p-1.5 rounded-full w-8 h-8 flex items-center justify-center mb-3">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-gold uppercase font-bold">
                    {item.category}
                  </span>
                  <p className="font-sans text-xs sm:text-sm text-white font-medium tracking-wide mt-1 line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox Modal (Full Screen Overlay) */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-50 flex flex-col justify-center items-center p-4 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={handleCloseLightbox}
                className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Navigation Controls */}
              <button
                onClick={handlePrevLightbox}
                className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={handleNextLightbox}
                className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur-md transition-colors cursor-pointer"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Zoomable Image Container */}
              <div className="max-w-5xl max-h-[70vh] relative flex justify-center items-center">
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  src={GALLERY_DATA[lightboxIndex].url}
                  alt={GALLERY_DATA[lightboxIndex].caption}
                  className="max-w-full max-h-[70vh] object-contain rounded shadow-2xl border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Bottom Caption Overlay */}
              <div className="max-w-2xl text-center text-white mt-8 space-y-2 px-4">
                <span className="font-mono text-xs text-gold uppercase tracking-widest font-bold">
                  Image {lightboxIndex + 1} of {GALLERY_DATA.length} — {GALLERY_DATA[lightboxIndex].category}
                </span>
                <p className="font-sans text-sm sm:text-base text-white/80 leading-relaxed">
                  {GALLERY_DATA[lightboxIndex].caption}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
