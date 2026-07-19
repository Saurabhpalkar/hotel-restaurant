import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Clock, Compass, ChevronRight, HelpCircle } from 'lucide-react';
import { ATTRACTIONS_DATA, HOTEL_INFO } from '../data';

export default function Attractions() {
  const [selectedAttractionId, setSelectedAttractionId] = useState(ATTRACTIONS_DATA[0].id);

  const selectedAttraction = ATTRACTIONS_DATA.find(a => a.id === selectedAttractionId) || ATTRACTIONS_DATA[0];

  const handleDirectionsClick = (attractionName: string) => {
    const origin = encodeURIComponent(HOTEL_INFO.address);
    const destination = encodeURIComponent(attractionName + ', Mahad, Maharashtra');
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}`;
    window.open(mapsUrl, '_blank');
  };

  return (
    <section id="attractions" className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute top-1/3 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold block">
            LOCAL EXPLORATION
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B3D91] tracking-tight">
            Discover Historic <span className="text-gold italic font-serif">Mahad</span>
          </h2>
          <div className="h-1.5 w-24 bg-gold rounded-full mx-auto" />
          <p className="font-sans text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
            We are perfectly positioned to serve as your headquarters while you explore ancient caves, majestic hill fortresses, and holy cascading monsoonal waterfalls.
          </p>
        </div>

        {/* Dynamic Bento Split screen layout for Attractions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left list of attractions */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            {ATTRACTIONS_DATA.map((attraction) => {
              const isActive = attraction.id === selectedAttractionId;
              return (
                <button
                  key={attraction.id}
                  onClick={() => setSelectedAttractionId(attraction.id)}
                  className={`w-full text-left p-6 rounded-xl border transition-all cursor-pointer flex items-center justify-between group ${
                    isActive
                      ? 'bg-primary border-primary text-white shadow-xl'
                      : 'bg-white border-gray-100 text-gray-700 hover:border-gold/50 shadow-md'
                  }`}
                >
                  <div className="space-y-2">
                    <h3 className={`font-serif font-bold text-lg ${isActive ? 'text-gold' : 'text-[#0B3D91]'}`}>
                      {attraction.name}
                    </h3>
                    
                    {/* Distance Indicators */}
                    <div className="flex items-center space-x-4 text-xs font-mono">
                      <span className="flex items-center text-gray-400">
                        <MapPin className="w-3.5 h-3.5 mr-1 text-gold" />
                        {attraction.distance}
                      </span>
                      <span className="flex items-center text-gray-400">
                        <Clock className="w-3.5 h-3.5 mr-1 text-gold" />
                        {attraction.travelTime}
                      </span>
                    </div>
                  </div>

                  <ChevronRight className={`w-5 h-5 transition-transform duration-300 ${
                    isActive ? 'text-gold translate-x-1' : 'text-gray-300 group-hover:translate-x-1'
                  }`} />
                </button>
              );
            })}

            {/* Quick Helper Note Card */}
            <div className="bg-[#0B3D91]/5 border border-[#0B3D91]/10 rounded-xl p-5 text-left flex space-x-3.5">
              <HelpCircle className="w-5 h-5 text-[#0B3D91] shrink-0 mt-0.5" />
              <p className="font-sans text-xs text-gray-600 leading-relaxed font-light">
                <span className="font-semibold text-[#0B3D91]">Planning a Group Tour?</span> Speak with our guest relation executives at reception. We arrange local government-registered history guides, tour taxi hires, and ropeway passes for Raigad Fort.
              </p>
            </div>
          </div>

          {/* Right dynamic visual details panel */}
          <div className="lg:col-span-7">
            <motion.div
              key={selectedAttraction.id}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xl flex flex-col h-full text-left"
            >
              {/* Image box */}
              <div className="relative h-64 sm:h-80 w-full overflow-hidden shrink-0">
                <img
                  src={selectedAttraction.imageUrl}
                  alt={selectedAttraction.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-6 left-6 text-white">
                  <span className="font-mono text-xs text-gold uppercase tracking-widest font-bold">
                    Featured Destination
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-black mt-1">
                    {selectedAttraction.name}
                  </h3>
                </div>
              </div>

              {/* Description box */}
              <div className="p-6 sm:p-8 space-y-6 flex-grow flex flex-col justify-between">
                <div className="space-y-4">
                  <p className="font-sans text-sm sm:text-base text-gray-600 leading-relaxed font-light">
                    {selectedAttraction.description}
                  </p>

                  <div className="bg-cream border border-gold/10 rounded-xl p-4 sm:p-5 text-left space-y-2">
                    <h4 className="font-display font-bold text-xs text-gold uppercase tracking-wider flex items-center">
                      <Compass className="w-4 h-4 mr-2" />
                      Historical Background
                    </h4>
                    <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed font-light italic">
                      "{selectedAttraction.history}"
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center space-x-6 text-xs font-mono">
                    <div>
                      <span className="text-gray-400 block uppercase text-[9px]">Distance from Hotel</span>
                      <span className="text-primary font-bold text-sm">{selectedAttraction.distance}</span>
                    </div>
                    <div className="w-px h-8 bg-gray-200" />
                    <div>
                      <span className="text-gray-400 block uppercase text-[9px]">Approx. Duration</span>
                      <span className="text-primary font-bold text-sm">{selectedAttraction.travelTime}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDirectionsClick(selectedAttraction.name)}
                    className="bg-gold hover:bg-gold-hover text-[#1E1E1E] font-display text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-sm transition-all shadow-md flex items-center cursor-pointer"
                  >
                    <span>Get Directions</span>
                    <ChevronRight className="w-4 h-4 ml-1.5" />
                  </button>
                </div>
              </div>

            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
