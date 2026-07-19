import React from 'react';
import { motion } from 'motion/react';
import * as Lucide from 'lucide-react';

interface AmenityDisplay {
  name: string;
  description: string;
  iconName: keyof typeof Lucide;
}

const AMENITIES_LIST: AmenityDisplay[] = [
  {
    name: 'Hemant Darbar Restaurant',
    description: 'Our celebrated in-house dining venue serving legendary Punjabi, Chinese, South Indian, and authentic coastal Konkani thalis.',
    iconName: 'Utensils',
  },
  {
    name: 'Conference & Event Hall',
    description: 'A sophisticated banquet space equipped with high-tech acoustics, presentation aids, and banquet seating for grand celebrations.',
    iconName: 'Award',
  },
  {
    name: 'Ultra High-Speed Wi-Fi',
    description: 'Uncompromised Wi-Fi connectivity seamlessly covering the entire property for both remote work and streaming.',
    iconName: 'Wifi',
  },
  {
    name: 'Secure CCTV Parking',
    description: 'Extensive paved parking lot directly on the highway, monitored 24/7 by CCTV and dedicated security personnel.',
    iconName: 'Car',
  },
  {
    name: '24/7 Room Service',
    description: 'Round-the-clock professional culinary and housekeeping services at the simple press of a button.',
    iconName: 'BellRing',
  },
  {
    name: 'Sparkling Swimming Pool',
    description: 'A beautifully designed, pristine blue pool for a refreshing swim after a long highway drive or mountain trek.',
    iconName: 'Waves',
  },
  {
    name: 'Scenic Panoramic Garden',
    description: 'Manicured lawns and visual flower gardens right at the base of the mountains, ideal for peaceful morning tea.',
    iconName: 'Trees',
  },
  {
    name: 'Coastal Beach Access',
    description: 'Convenient gateway with detailed maps and travel plans for famous beaches like Harihareshwar and Diveagar within driving distance.',
    iconName: 'Palmtree',
  },
];

export default function Amenities() {
  return (
    <section id="amenities" className="py-24 bg-cream relative overflow-hidden">
      {/* Visual top/bottom accents */}
      <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-white to-transparent pointer-events-none" />
      <div className="absolute -bottom-16 -right-16 w-80 h-80 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold block">
            PREMIUM AMENITIES
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B3D91] tracking-tight">
            Crafted for Luxurious <span className="text-gold italic font-serif">Indulgence</span>
          </h2>
          <div className="h-1.5 w-24 bg-gold rounded-full mx-auto" />
          <p className="font-sans text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Whether staying for a weekend of historical exploration or stopping by during a highway journey, enjoy our pristine, modern facilities designed for complete relaxation.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {AMENITIES_LIST.map((amenity, index) => {
            // Dynamically extract the Lucide icon element safely
            const IconComponent = Lucide[amenity.iconName] as React.ComponentType<React.SVGProps<SVGSVGElement>>;
            
            return (
              <motion.div
                key={amenity.name}
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ 
                  y: -10, 
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                  borderColor: 'rgba(212, 175, 55, 0.4)'
                }}
                className="bg-white rounded-xl p-6 text-left border border-gray-100 shadow-md transition-all flex flex-col h-full justify-between"
              >
                <div className="space-y-4">
                  {/* Icon wrap with pulsing gold border */}
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center border border-gold/10 hover:bg-primary/15 transition-colors">
                    {IconComponent && <IconComponent className="w-6 h-6 text-gold" />}
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="font-serif font-bold text-base text-[#0B3D91] tracking-wide">
                      {amenity.name}
                    </h3>
                    <p className="font-sans text-xs text-gray-500 leading-relaxed font-light">
                      {amenity.description}
                    </p>
                  </div>
                </div>

                <div className="pt-4 flex items-center text-[10px] font-mono uppercase tracking-widest text-gold font-bold">
                  <span>Complimentary</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
