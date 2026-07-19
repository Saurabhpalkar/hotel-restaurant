import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Maximize, Users, Bed, Sparkles, CheckCircle2 } from 'lucide-react';
import { ROOMS_DATA } from '../data';
import { useLanguage } from '../context/LanguageContext';

interface CompareModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRoomForBooking: (roomId: string) => void;
}

export default function CompareModal({ isOpen, onClose, onSelectRoomForBooking }: CompareModalProps) {
  if (!isOpen) return null;

  const { language } = useLanguage();

  const getRoomName = (name: string, id: string) => {
    if (language === 'en') return name;
    if (id === 'maharajah') return 'महाराजा सुपर डिलक्स फॅमिली रूम';
    if (id === 'corporate') return 'कॉर्पोरेट एक्झिक्युटिव्ह किंग रूम';
    if (id === 'transit') return 'स्टँडर्ड हायवे ट्रान्झिट रूम';
    if (id === 'scenic') return 'निसर्गरम्य गांधारपाले बाल्कनी डबल रूम';
    return name;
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

  // Gather all unique amenities across all rooms to show comparison checkboxes/bullets
  const allUniqueAmenities = Array.from(
    new Set(ROOMS_DATA.flatMap((room) => room.amenities))
  ).sort();

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#0B3D91]/80 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="bg-white rounded-3xl w-full max-w-6xl overflow-hidden shadow-2xl border border-gold/10 relative z-10 flex flex-col max-h-[90vh]"
          id="compare-rooms-modal"
        >
          {/* Header */}
          <div className="bg-[#0B3D91] text-white p-6 relative flex-shrink-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full blur-2xl pointer-events-none" />
            <div className="flex items-center justify-between relative z-10">
              <div className="space-y-1">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-gold animate-pulse" />
                  <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold">
                    {language === 'en' ? 'Accommodation Spec Matrix' : 'खोली वैशिष्ट्ये तुलना तक्ता'}
                  </span>
                </div>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
                  {language === 'en' ? 'Compare Room Types' : 'खोली प्रकारांची तुलना'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-all cursor-pointer border border-white/5"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Comparison Matrix Table Content */}
          <div className="p-6 overflow-y-auto flex-grow bg-cream/35">
            <div className="min-w-full overflow-x-auto rounded-2xl border border-gray-100 bg-white shadow-sm">
              <table className="w-full table-fixed border-collapse">
                
                {/* Table Header with Room Names and Photos */}
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="w-48 p-4 text-left font-display font-bold text-xs uppercase tracking-widest text-[#0B3D91] bg-cream/10 sticky left-0 z-20">
                      {language === 'en' ? 'Features' : 'वैशिष्ट्ये'}
                    </th>
                    {ROOMS_DATA.map((room) => (
                      <th key={room.id} className="p-4 w-64 min-w-[240px] text-left align-top bg-white border-l border-gray-100">
                        <div className="space-y-3">
                          <div className="relative h-28 rounded-xl overflow-hidden shadow-sm">
                            <img
                              src={room.images[0]}
                              alt={room.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                            {room.mountainView && (
                              <span className="absolute bottom-2 left-2 bg-[#0B3D91] text-gold text-[8px] font-mono font-bold tracking-wider uppercase px-2 py-0.5 rounded shadow-sm">
                                {language === 'en' ? 'Mountain View' : 'डोंगर देखावा'}
                              </span>
                            )}
                          </div>
                          <div>
                            <span className="text-[9px] font-mono tracking-widest text-gold uppercase font-bold block">
                              {language === 'en' ? room.category : (room.id === 'maharajah' ? 'लक्झरी फॅमिली' : 'प्रीमियम')}
                            </span>
                            <h4 className="font-serif font-bold text-sm sm:text-base text-[#0B3D91] leading-tight truncate">
                              {getRoomName(room.name, room.id)}
                            </h4>
                          </div>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>

                {/* Table Body */}
                <tbody className="divide-y divide-gray-100 text-sm font-sans">
                  
                  {/* Row: Price */}
                  <tr className="hover:bg-cream/10 transition-colors">
                    <td className="p-4 font-display font-semibold text-xs uppercase tracking-wider text-gray-500 sticky left-0 bg-white z-10 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                      {language === 'en' ? 'Nightly Rate' : 'एका रात्रीचे भाडे'}
                    </td>
                    {ROOMS_DATA.map((room) => (
                      <td key={room.id} className="p-4 border-l border-gray-100 text-left">
                        <div className="flex items-baseline space-x-0.5">
                          <span className="font-display font-extrabold text-xl sm:text-2xl text-gold">
                            ₹{room.price}
                          </span>
                          <span className="text-xs text-gray-400">
                            {language === 'en' ? '/night' : '/रात्र'}
                          </span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Row: Size */}
                  <tr className="hover:bg-cream/10 transition-colors">
                    <td className="p-4 font-display font-semibold text-xs uppercase tracking-wider text-gray-500 sticky left-0 bg-white z-10 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                      {language === 'en' ? 'Room Area' : 'खोलीचे क्षेत्रफळ'}
                    </td>
                    {ROOMS_DATA.map((room) => (
                      <td key={room.id} className="p-4 border-l border-gray-100 text-left font-mono text-xs text-gray-700">
                        <div className="flex items-center space-x-1.5">
                          <Maximize className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{getRoomSize(room.size)}</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Row: Bedding */}
                  <tr className="hover:bg-cream/10 transition-colors">
                    <td className="p-4 font-display font-semibold text-xs uppercase tracking-wider text-gray-500 sticky left-0 bg-white z-10 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                      {language === 'en' ? 'Bed Configuration' : 'बेड प्रकार'}
                    </td>
                    {ROOMS_DATA.map((room) => (
                      <td key={room.id} className="p-4 border-l border-gray-100 text-left text-xs text-gray-700">
                        <div className="flex items-center space-x-1.5">
                          <Bed className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{getRoomBedType(room.bedType)}</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Row: Occupancy */}
                  <tr className="hover:bg-cream/10 transition-colors">
                    <td className="p-4 font-display font-semibold text-xs uppercase tracking-wider text-gray-500 sticky left-0 bg-white z-10 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                      {language === 'en' ? 'Capacity' : 'क्षमता'}
                    </td>
                    {ROOMS_DATA.map((room) => (
                      <td key={room.id} className="p-4 border-l border-gray-100 text-left text-xs text-gray-700">
                        <div className="flex items-center space-x-1.5">
                          <Users className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{getRoomOccupancy(room.occupancy)}</span>
                        </div>
                      </td>
                    ))}
                  </tr>

                  {/* Row: View */}
                  <tr className="hover:bg-cream/10 transition-colors">
                    <td className="p-4 font-display font-semibold text-xs uppercase tracking-wider text-gray-500 sticky left-0 bg-white z-10 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                      {language === 'en' ? 'Scenic View' : 'निसर्ग देखावा'}
                    </td>
                    {ROOMS_DATA.map((room) => (
                      <td key={room.id} className="p-4 border-l border-gray-100 text-left text-xs">
                        {room.mountainView ? (
                          <div className="flex items-center space-x-1 text-green-700 font-medium">
                            <Check className="w-4 h-4 text-green-600 shrink-0" />
                            <span>{language === 'en' ? 'Mountain & Cave View' : 'डोंगर आणि बौद्ध लेणी'}</span>
                          </div>
                        ) : (
                          <span className="text-gray-400">{language === 'en' ? 'Standard Landscape' : 'स्टँडर्ड देखावा'}</span>
                        )}
                      </td>
                    ))}
                  </tr>

                  {/* Title Header for Amenities comparing */}
                  <tr>
                    <td colSpan={ROOMS_DATA.length + 1} className="p-3 bg-cream/20 text-left font-mono font-bold text-[10px] tracking-widest text-[#0B3D91] uppercase">
                      {language === 'en' ? 'In-Room Amenities Checklist' : 'खोलीतील सोयीसुविधांची यादी'}
                    </td>
                  </tr>

                  {/* Row per unique amenity */}
                  {allUniqueAmenities.map((amenity) => (
                    <tr key={amenity} className="hover:bg-cream/10 transition-colors">
                      <td className="p-4 font-sans text-xs text-gray-500 font-light sticky left-0 bg-white z-10 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)] whitespace-normal pr-2">
                        {getAmenityLabel(amenity)}
                      </td>
                      {ROOMS_DATA.map((room) => {
                        const hasAmenity = room.amenities.includes(amenity);
                        return (
                          <td key={room.id} className="p-4 border-l border-gray-100 text-left">
                            {hasAmenity ? (
                              <div className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-green-50 text-green-600">
                                <Check className="w-3.5 h-3.5" />
                              </div>
                            ) : (
                              <span className="text-gray-300">—</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}

                  {/* Row: Quick Action Booking */}
                  <tr className="bg-cream/10">
                    <td className="p-4 font-display font-semibold text-xs uppercase tracking-wider text-gray-500 sticky left-0 bg-[#FBF9F6] z-10 border-r border-gray-100 shadow-[2px_0_5px_-2px_rgba(0,0,0,0.05)]">
                      {language === 'en' ? 'Action' : 'कृती'}
                    </td>
                    {ROOMS_DATA.map((room) => (
                      <td key={room.id} className="p-4 border-l border-gray-100 text-left">
                        <button
                          onClick={() => {
                            onClose();
                            onSelectRoomForBooking(room.id);
                          }}
                          className="w-full bg-primary hover:bg-[#072d6e] text-white font-display text-xs font-bold uppercase tracking-wider py-3 rounded-md transition-all text-center flex items-center justify-center space-x-1 shadow cursor-pointer border border-primary"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0" />
                          <span>{language === 'en' ? 'Reserve' : 'आरक्षित करा'}</span>
                        </button>
                      </td>
                    ))}
                  </tr>

                </tbody>
              </table>
            </div>
          </div>

          {/* Footer Callout */}
          <div className="bg-white p-4 border-t border-gray-100 text-center text-xs text-gray-500 font-sans font-light flex-shrink-0">
            {language === 'en'
              ? '*All rates are inclusive of premium 24/7 room service & high-speed highway Wi-Fi connectivity.'
              : '*सर्व दरांमध्ये २४/७ प्रीमियम रूम सर्व्हिस आणि हाय-स्पीड हायवे वाय-फाय कनेक्टिव्हिटी समाविष्ट आहे.'}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
