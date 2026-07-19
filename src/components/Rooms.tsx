import { useState } from 'react';
import { motion } from 'motion/react';
import { Maximize, Users, Bed, ChevronRight, Sparkles, CheckCircle2, Scale } from 'lucide-react';
import { ROOMS_DATA } from '../data';
import CompareModal from './CompareModal';
import { useLanguage } from '../context/LanguageContext';

interface RoomsProps {
  onOpenBooking: (roomType: string) => void;
}

export default function Rooms({ onOpenBooking }: RoomsProps) {
  // Store the active image index for each room card
  const [activeImageIndices, setActiveImageIndices] = useState<Record<string, number>>({});
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const { language, t } = useLanguage();

  const getRoomDesc = (roomId: string, defaultDesc: string) => {
    if (language === 'en') return defaultDesc;
    if (roomId === 'maharajah') {
      return 'कुटुंबासाठी आणि ग्रुपसाठी आमची सर्वात मोठी आणि आलिशान खोली. ५ हून अधिक पाहुण्यांसाठी योग्य, सुंदर डोंगर देखावे आणि उत्कृष्ट आराम.';
    }
    if (roomId === 'corporate') {
      return 'व्यावसायिक प्रवाशांसाठी खास डिझाइन केलेली प्रशस्त खोली. किंग-साईज बेड, हाय-स्पीड वाय-फाय आणि कामासाठी स्वतंत्र डेस्क उपलब्ध.';
    }
    if (roomId === 'transit') {
      return 'हायवेवरील प्रवाशांसाठी झटपट विश्रांती घेण्यासाठी सर्वोत्तम खोली. स्वच्छ बेड, गरम पाण्याची सोय आणि उत्तम जोडणी.';
    }
    if (roomId === 'scenic') {
      return 'गांधारपाले डोंगरांचे आणि बौद्ध लेण्यांचे विहंगम दृश्य दाखवणारी खाजगी बाल्कनी असलेली जोडप्यांसाठी सर्वोत्तम खोली.';
    }
    return defaultDesc;
  };

  const getRoomSize = (size: string) => {
    if (language === 'en') return size;
    return size.replace('sq ft', 'चौ. फूट');
  };

  const getRoomOccupancy = (occupancy: string) => {
    if (language === 'en') return occupancy;
    return occupancy.replace('Adults', 'प्रौढ').replace('Adult', 'प्रौढ');
  };

  const getRoomBedType = (bedType: string) => {
    if (language === 'en') return bedType;
    return bedType.replace('King Bed', 'किंग बेड').replace('Double Beds', 'डबल बेड').replace('Queen Bed', 'क्वीन बेड');
  };

  const getRoomName = (name: string, id: string) => {
    if (language === 'en') return name;
    if (id === 'maharajah') return 'महाराजा सुपर डिलक्स फॅमिली रूम';
    if (id === 'corporate') return 'कॉर्पोरेट एक्झिक्युटिव्ह किंग रूम';
    if (id === 'transit') return 'स्टँडर्ड हायवे ट्रान्झिट रूम';
    if (id === 'scenic') return 'निसर्गरम्य गांधारपाले बाल्कनी डबल रूम';
    return name;
  };

  const getAmenityLabel = (amenity: string) => {
    if (language === 'en') return amenity;
    const map: Record<string, string> = {
      'Private Scenic Balcony': 'खाजगी डोंगर दृश्य बाल्कनी',
      'Air Conditioning': 'वातानुकूलित (AC)',
      'Free High-Speed Wi-Fi': 'मोफत हाय-स्पीड वाय-फाय',
      'Flat-Screen Smart TV': 'फ्लॅट स्क्रीन स्मार्ट टीव्ही',
      '24/7 Premium Room Service': '२४/७ प्रीमियम रूम सर्व्हिस',
      'Secured Parking Access': 'सुरक्षित पार्किंग सुविधा',
      'King-Size Premium Bed': 'किंग-साईज प्रीमियम बेड',
      'Dedicated Work Space': 'स्वतंत्र कामाचा टेबल',
      'Complimentary Mineral Water': 'मोफत मिनरल वॉटर',
      'Premium Clean Linen': 'स्वच्छ प्रीमियम चादरी',
      'Modern Attached Bath': 'जोडलेले आधुनिक बाथरूम',
      'Hot & Cold Shower': 'गरम आणि थंड पाण्याचा शॉवर'
    };
    return map[amenity] || amenity;
  };

  const handleThumbnailClick = (roomId: string, index: number) => {
    setActiveImageIndices((prev) => ({
      ...prev,
      [roomId]: index,
    }));
  };

  return (
    <section id="rooms" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vector background */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cream/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold block">
            {language === 'en' ? 'OUR PRESTIGE ACCOMMODATIONS' : 'आमची उत्कृष्ट राहण्याची सोय'}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B3D91] tracking-tight">
            {language === 'en' ? 'Designed for Perfect' : 'उत्कृष्ट आरामासाठी'} <span className="text-gold italic font-serif">{language === 'en' ? 'Serenity' : 'डिझाईन केलेल्या खोल्या'}</span>
          </h2>
          <div className="h-1.5 w-24 bg-gold rounded-full mx-auto" />
          <p className="font-sans text-sm text-gray-500 max-w-2xl mx-auto leading-relaxed">
            {t('rooms.subtitle')}
          </p>
          <div className="pt-2">
            <button
              onClick={() => setIsCompareOpen(true)}
              className="mx-auto border border-gold/40 hover:border-gold hover:bg-[#0B3D91] hover:text-white text-[#0B3D91] font-display text-xs font-bold uppercase tracking-widest px-5 py-3 rounded-full transition-all duration-300 shadow-sm flex items-center space-x-2 cursor-pointer bg-cream/25 hover:shadow-md"
              id="compare-rooms-btn"
            >
              <Scale className="w-4 h-4 text-gold animate-pulse" />
              <span>{t('rooms.compareBtn')}</span>
            </button>
          </div>
        </div>

        {/* Room Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {ROOMS_DATA.map((room, roomIdx) => {
            const currentImgIndex = activeImageIndices[room.id] || 0;
            const currentImage = room.images[currentImgIndex];

            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: roomIdx * 0.15 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-xl hover:shadow-2xl hover:border-gold/30 transition-all flex flex-col h-full group"
              >
                {/* Image Section */}
                <div className="relative h-64 sm:h-76 w-full overflow-hidden shrink-0">
                  <img
                    src={currentImage}
                    alt={room.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* View indicator tag */}
                  {room.mountainView && (
                    <div className="absolute top-4 left-4 bg-primary/95 text-white border border-gold/40 text-[10px] font-mono tracking-widest uppercase font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center space-x-1 z-10">
                      <Sparkles className="w-3 h-3 text-gold animate-pulse" />
                      <span>Mountain & Cave View</span>
                    </div>
                  )}

                  <div className="absolute top-4 right-4 bg-white/95 text-[#0B3D91] text-[10px] font-mono tracking-widest uppercase font-bold px-3 py-1.5 rounded-md shadow-md z-10">
                    {room.category}
                  </div>

                  {/* Gradient shadow overlay over image */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent z-0 pointer-events-none" />

                  {/* Image Thumbnails Overlay Selector */}
                  <div className="absolute bottom-4 right-4 flex space-x-2 z-10">
                    {room.images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleThumbnailClick(room.id, idx)}
                        className={`w-10 h-7 rounded border overflow-hidden transition-all shadow-md ${
                          currentImgIndex === idx
                            ? 'border-gold ring-1 ring-gold scale-110'
                            : 'border-white/50 opacity-70 hover:opacity-100'
                        }`}
                        aria-label={`View image ${idx + 1}`}
                      >
                        <img
                          src={img}
                          alt=""
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 sm:p-8 flex flex-col justify-between grow text-left space-y-6">
                  <div className="space-y-4">
                    {/* Header: Title and Specs */}
                    <div className="space-y-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B3D91] group-hover:text-gold transition-colors">
                        {getRoomName(room.name, room.id)}
                      </h3>
                      
                      {/* Technical Specs row */}
                      <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-gray-500">
                        <span className="flex items-center">
                          <Maximize className="w-3.5 h-3.5 mr-1.5 text-gold" />
                          {getRoomSize(room.size)}
                        </span>
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                        <span className="flex items-center">
                          <Users className="w-3.5 h-3.5 mr-1.5 text-gold" />
                          {getRoomOccupancy(room.occupancy)}
                        </span>
                        <span className="w-1.5 h-1.5 bg-gray-300 rounded-full" />
                        <span className="flex items-center">
                          <Bed className="w-3.5 h-3.5 mr-1.5 text-gold" />
                          {getRoomBedType(room.bedType)}
                        </span>
                      </div>
                    </div>

                    <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                      {getRoomDesc(room.id, room.description)}
                    </p>

                    {/* Compact list of amenities with bullet style */}
                    <div className="space-y-1.5 pt-2">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-gold block mb-2">
                        {language === 'en' ? 'Included Amenities:' : 'समाविष्ट सोयीसुविधा:'}
                      </span>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                        {room.amenities.slice(0, 4).map((amenity, idx) => (
                          <div key={idx} className="flex items-center space-x-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                            <span className="text-[11px] sm:text-xs text-gray-600 truncate">
                              {getAmenityLabel(amenity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pricing and CTA bar */}
                  <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono tracking-widest text-gray-400 uppercase block">
                        {language === 'en' ? 'Direct Rate' : 'थेट दर'}
                      </span>
                      <div className="flex items-baseline space-x-1">
                        <span className="font-display text-2xl sm:text-3xl font-extrabold text-gold">
                          ₹{room.price}
                        </span>
                        <span className="text-xs text-gray-500 font-sans font-light">
                          {language === 'en' ? '/ night' : '/ रात्र'}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => onOpenBooking(room.id)}
                      className="bg-primary hover:bg-[#072d6e] text-white font-display text-xs font-bold uppercase tracking-wider px-5 py-3.5 rounded-sm transition-all flex items-center group/btn shadow-md cursor-pointer"
                    >
                      <span>{t('rooms.bookNow')}</span>
                      <ChevronRight className="w-4 h-4 ml-1.5 transition-transform duration-300 group-hover/btn:translate-x-1 text-gold" />
                    </button>
                  </div>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Compare Rooms Modal */}
      <CompareModal
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onSelectRoomForBooking={(roomId) => onOpenBooking(roomId)}
      />
    </section>
  );
}
