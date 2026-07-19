import { motion } from 'motion/react';
import { HOTEL_INFO, STATS_DATA } from '../data';
import { Compass, ShieldCheck, Heart, Award } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function About() {
  const { language, t } = useLanguage();

  const features = [
    {
      icon: Compass,
      title: language === 'en' ? 'Historical Proximity' : 'ऐतिहासिक स्थान',
      text: language === 'en' 
        ? 'Directly adjacent to the 2nd-century Gandharpale Buddhist Caves and just 24km from the legendary Raigad Fort.'
        : '२ऱ्या शतकातील प्राचीन गांधारपाले बौद्ध लेण्यांच्या अगदी जवळ आणि रायगड किल्ल्यापासून अवघ्या २४ किमी अंतरावर.',
    },
    {
      icon: Award,
      title: language === 'en' ? 'Heritage Hospitality' : 'आदरातिथ्य परंपरा',
      text: language === 'en'
        ? 'Providing premium comfort and warm, attentive services customized for leisure, corporate, and transit travelers.'
        : 'पर्यटक, व्यावसायिक आणि हायवे प्रवाशांसाठी उत्तम आराम आणि जिव्हाळ्याची सेवा.',
    },
    {
      icon: Heart,
      title: language === 'en' ? 'Family & Group Safe' : 'सुरक्षित कुटुंब प्रवास',
      text: language === 'en'
        ? 'Offering expansive multi-bed family rooms, secure CCTV parking, and private mountain gardens.'
        : 'कुटुंबासाठी मोठ्या खोल्या, सीसीटीव्ही सुरक्षित पार्किंग आणि सुंदर डोंगर देखावे.',
    },
    {
      icon: ShieldCheck,
      title: language === 'en' ? 'Top-Tier Hygiene' : 'सर्वोच्च स्वच्छता',
      text: language === 'en'
        ? 'Rigorous daily sanitization, crisp luxury linen sheets, and reliable hot/cold water showers in every suite.'
        : 'दररोज निर्जंतुकीकरण, ताजी आणि स्वच्छ चादरी आणि २४ तास गरम/थंड पाण्याची सोय.',
    },
  ];

  return (
    <section id="about" className="py-24 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Story text and credentials */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-8 text-left"
          >
            <div className="space-y-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-gold block">
                {t('about.badge')}
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black text-[#0B3D91] tracking-tight leading-tight">
                {language === 'en' ? 'Luxury Comfort Meets' : 'उत्कृष्ट सोयीसुविधा आणि'} <br />
                <span className="text-gold italic font-serif">{language === 'en' ? 'Ancient Legacy' : 'समृद्ध परंपरा'}</span>
              </h2>
              <div className="h-1.5 w-20 bg-gold rounded-full" />
            </div>

            <p className="font-sans text-base text-gray-600 leading-relaxed font-light">
              {language === 'en' 
                ? HOTEL_INFO.aboutBrief 
                : 'तीन दशकांहून अधिक काळ, हॉटेल हेमंत हे मुंबई-गोवा हायवेवरील प्रवाशांसाठी आराम आणि उत्कृष्ट सेवेचे हक्काचे ठिकाण राहिले आहे. ऐतिहासिक महाड शहरात वसलेले, सह्याद्रीच्या डोंगररांगा आणि प्राचीन गांधारपाले बौद्ध लेण्यांच्या कुशीत आमचे हॉटेल स्थानिक कोकणी आपुलकी आणि आधुनिक सुविधांचा सुंदर मेळ घालते.'}
            </p>

            {/* Grid of Key Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {features.map((feat, index) => {
                const Icon = feat.icon;
                return (
                  <div key={index} className="flex space-x-3.5 items-start">
                    <div className="bg-primary/10 text-primary p-2 rounded-md shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-0.5">
                      <h4 className="font-display font-bold text-[#0B3D91] text-sm tracking-wide">
                        {feat.title}
                      </h4>
                      <p className="font-sans text-xs text-gray-500 leading-relaxed">
                        {feat.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Premium Image & Bento Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 space-y-8 relative"
          >
            {/* Visual background accents */}
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

            {/* Split Screen Graphic with Gold Border decoration */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1200"
                alt="Scenic resort and mountain ranges near Hotel Hemant"
                className="w-full h-[320px] sm:h-[400px] object-cover hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-6 left-6 right-6 z-20 text-white text-left">
                <span className="font-mono text-[10px] tracking-widest text-gold uppercase font-bold">
                  {language === 'en' ? 'The Sahyadri Panorama' : 'निसर्गरम्य सह्याद्री डोंगर'}
                </span>
                <h3 className="font-display text-xl font-bold tracking-wide mt-1">
                  {language === 'en' ? 'Nestled in the lush valleys of Mahad, Raigad' : 'महाड, रायगडच्या हिरव्यागार दरीत वसलेले'}
                </h3>
              </div>
            </div>

            {/* Grid of Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {STATS_DATA.map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-[#0B3D91]/10 rounded-xl p-4 shadow-md text-center flex flex-col justify-center items-center h-28"
                >
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-gold tracking-tight">
                    {stat.value}
                  </span>
                  <span className="font-sans text-[10px] sm:text-xs font-bold text-[#0B3D91] tracking-wide uppercase mt-1">
                    {stat.label === 'Years' 
                      ? (language === 'en' ? 'Years' : 'वर्षे')
                      : stat.label === 'Happy Guests'
                      ? (language === 'en' ? 'Happy Guests' : 'आनंदी ग्राहक')
                      : stat.label === 'Suites'
                      ? (language === 'en' ? 'Suites' : 'खोल्या')
                      : stat.label === 'Dishes'
                      ? (language === 'en' ? 'Dishes' : 'स्वादिष्ट पदार्थ')
                      : stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
}
