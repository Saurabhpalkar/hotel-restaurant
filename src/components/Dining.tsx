import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { DISHES_DATA } from '../data';
import { Dish } from '../types';
import { Flame, Utensils, Award, ChefHat, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function Dining() {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const { language } = useLanguage();

  const categories = [
    { value: 'all', label: language === 'en' ? 'Complete Menu' : 'संपूर्ण मेनू' },
    { value: 'konkani', label: language === 'en' ? 'Konkani Specialties' : 'कोकणी विशेष पदार्थ' },
    { value: 'north-indian', label: language === 'en' ? 'North Indian & Tandoor' : 'उत्तर भारतीय आणि तंदूर' },
    { value: 'breakfast', label: language === 'en' ? 'South Indian Breakfast' : 'दक्षिण भारतीय नाश्ता' },
    { value: 'chinese', label: language === 'en' ? 'Chinese Starters' : 'चायनीज स्टार्टर्स' },
    { value: 'desserts', label: language === 'en' ? 'Drinks & Desserts' : 'पेये आणि मिष्टान्न' },
  ];

  const getDishName = (name: string, id: string) => {
    if (language === 'en') return name;
    if (id === 'surmai-thali') return 'सुरमई फ्राय स्पेशल थाळी';
    if (id === 'pomfret-masala') return 'ताजी पापलेट कोळीवाडा थाळी';
    if (id === 'chicken-sukka') return 'अस्सल कोकणी चिकन सुक्का';
    if (id === 'tandoori-platter') return 'जंबो तंदुरी कबाब प्लेटर';
    if (id === 'solkadhi') return 'ताजी कोकम सोलकढी';
    if (id === 'paneer-tikka') return 'तंदुरी पनीर टिक्का मसाला';
    if (id === 'ukadiche-modak') return 'गरमागरम उकडीचे मोदक (साजूक तुपासह)';
    if (id === 'masala-papad') return 'खमंग मसाला पापड';
    if (id === 'idli-sambar') return 'मऊ कापसासारखी इडली सांबार';
    if (id === 'kolhapuri-mutton') return 'झणझणीत कोल्हापुरी मटण सुक्का';
    if (id === 'fish-koliwada') return 'कुरकुरीत फिश कोळीवाडा फ्राय';
    return name;
  };

  const getDishDesc = (description: string, id: string) => {
    if (language === 'en') return description;
    if (id === 'surmai-thali') return 'कुरकुरीत तळलेली सुरमई, अस्सल कोकणी सार, भाकरी किंवा चपाती, आणि सोलकढीसह एक परिपूर्ण तृप्तता.';
    if (id === 'pomfret-masala') return 'मसालेदार पापलेट फ्राय, समुद्राच्या पाण्याच्या रश्श्यात शिजवलेली पारंपरिक पद्धतीची पापलेट थाळी.';
    if (id === 'chicken-sukka') return 'ताजे किसलेले खोबरे आणि पारंपरिक मालवणी मसाल्यांमध्ये बनवलेले चमचमीत सुके चिकन.';
    if (id === 'tandoori-platter') return 'भट्टीत भाजलेले चवदार चिकन टिक्का, तंदुरी कबाब आणि पुदिना चटणीचा अप्रतिम मिलाफ.';
    if (id === 'solkadhi') return 'ताजे नारळाचे दूध आणि कोकमाचे पाणी एकत्र करून बनवलेले पचनासाठी उत्तम आणि थंडगार पेय.';
    if (id === 'paneer-tikka') return 'गावरान मसाल्यात मुरुवलेले आणि मातीच्या भट्टीत भाजलेले मऊ पनीर टिक्के.';
    if (id === 'ukadiche-modak') return 'तांदळाच्या पिठाची उकड काढून आतील नारळ-गुळाच्या गोड सारणाने सजवलेला पारंपरिक मोदक.';
    if (id === 'masala-papad') return 'बारीक चिरलेला कांदा, टोमॅटो, कोथिंबीर आणि चाट मसाल्याने सजवलेला कुरकुरीत उडीद पापड.';
    if (id === 'idli-sambar') return 'तांदूळ-उडीद डाळीची वाफेवर बनवलेली पांढरीशुभ्र इडली, गरमागरम डाळ सांबार आणि खोबऱ्याच्या चटणीसह.';
    if (id === 'kolhapuri-mutton') return 'खास कोल्हापुरी मसाल्यांची फोडणी देऊन तयार केलेले मसालेदार आणि झणझणीत मटण सुक्के.';
    if (id === 'fish-koliwada') return 'बेसन आणि पारंपरिक लाल तिखट लावून खोल तेलात तळलेले माशांचे चवदार तुकडे.';
    return description;
  };

  const filteredDishes = activeCategory === 'all'
    ? DISHES_DATA
    : DISHES_DATA.filter((dish) => dish.category === activeCategory);

  return (
    <section id="dining" className="py-24 bg-cream/30 relative overflow-hidden">
      {/* Decorative background vectors */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center space-x-2 mb-3"
          >
            <ChefHat className="w-5 h-5 text-gold" />
            <span className="font-mono text-xs tracking-widest text-gold uppercase font-bold">
              {language === 'en' ? 'Culinary Destination on Mumbai-Goa Highway' : 'मुंबई-गोवा हायवेवरील चविष्ट खाद्य सफर'}
            </span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-[#0B3D91] tracking-tight"
          >
            {language === 'en' ? 'Hemant Darbar Restaurant' : 'हेमंत दरबार रेस्टॉरंट'}
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-sans text-sm sm:text-base text-gray-600 mt-4 leading-relaxed font-light"
          >
            {language === 'en' 
              ? 'A legendary highway stop famous for pristine hygiene, exceptionally flavorful local spices, and authentic Konkani seafood thalis. Every dish is freshly prepared by master chefs using local, time-honored coastal recipes.'
              : 'मुंबई-गोवा हायवेवरील एक सुप्रसिद्ध ठिकाण, जे उत्कृष्ट स्वच्छता, अस्सल कोकणी मसाले आणि अप्रतिम सीफूड थाळीसाठी ओळखले जाते. कोकणी आदरातिथ्य आणि चवीची परंपरा जपणारा आमचा प्रत्येक पदार्थ खास शेफद्वारे तयार केला जातो.'}
          </motion.p>
        </div>

        {/* Brand Highlights Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {[
            { 
              icon: Sparkles, 
              title: language === 'en' ? "100% Fresh Seafood" : "१००% ताजे सीफूड", 
              desc: language === 'en' ? "Sourced daily from coastal docks" : "समुद्रकिनाऱ्यावरून दररोज आणलेले ताजे मासे" 
            },
            { 
              icon: Award, 
              title: language === 'en' ? "Authentic Recipes" : "अस्सल घरगुती चव", 
              desc: language === 'en' ? "Passed down through generations" : "पिढ्यानपिढ्या जतन केलेल्या कोकणी पाककृती" 
            },
            { 
              icon: Utensils, 
              title: language === 'en' ? "Pristine Kitchen" : "अतिशय स्वच्छ स्वयंपाकघर", 
              desc: language === 'en' ? "Highest hygiene & sanitation standards" : "स्वच्छता आणि आरोग्याची सर्वोच्च काळजी" 
            },
            { 
              icon: Flame, 
              title: language === 'en' ? "Clay Tandoor" : "मातीची तंदूर भट्टी", 
              desc: language === 'en' ? "Traditional slow charcoal smoking" : "कोळशाच्या धगीवर भाजलेले चवदार कबाब" 
            },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-white/80 backdrop-blur-sm p-5 rounded-2xl border border-gray-100/80 shadow-sm flex flex-col items-center text-center hover:shadow-md transition-all group"
            >
              <div className="w-10 h-10 bg-primary/5 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <item.icon className="w-5 h-5 text-gold" />
              </div>
              <h4 className="font-display font-bold text-sm text-[#0B3D91] tracking-wide mb-1">
                {item.title}
              </h4>
              <p className="font-sans text-xs text-gray-500">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-5 py-2.5 text-xs sm:text-sm font-display font-medium rounded-full border transition-all cursor-pointer ${
                activeCategory === cat.value
                  ? 'bg-[#0B3D91] border-[#0B3D91] text-gold font-bold shadow-md'
                  : 'bg-white border-gray-200 text-gray-600 hover:text-primary hover:border-primary'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Menu Cards Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredDishes.map((dish: Dish) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                key={dish.id}
                className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full group"
              >
                {/* Dish Photo */}
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={dish.imageUrl}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                  
                  {/* Badges Overlay */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2 z-10">
                    {/* Diet Badge (Indian standard veg/non-veg dot) */}
                    <div className="bg-white px-2.5 py-1 rounded-md shadow-md flex items-center space-x-1.5 border border-gray-100">
                      <span className={`w-3 h-3 flex items-center justify-center border ${
                        dish.type === 'veg' ? 'border-green-600' : 'border-red-600'
                      }`}>
                        <span className={`w-1.5 h-1.5 rounded-full ${
                          dish.type === 'veg' ? 'bg-green-600' : 'bg-red-600'
                        }`} />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Dish Info */}
                <div className="p-6 flex flex-col flex-1 text-left">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-[#0B3D91] leading-tight group-hover:text-gold transition-colors">
                      {getDishName(dish.name, dish.id)}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-gray-500 leading-relaxed font-light mb-4 flex-1">
                    {getDishDesc(dish.description, dish.id)}
                  </p>

                  {/* Spicy meter & classification */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto text-xs font-mono">
                    <span className="text-gray-400 uppercase tracking-widest text-[10px]">
                      {dish.category === 'konkani' 
                        ? (language === 'en' ? 'Local Konkan' : 'कोकणी स्वाद') 
                        : dish.category === 'north-indian' 
                        ? (language === 'en' ? 'Tandoori' : 'तंदुरी स्पेशल') 
                        : dish.category === 'breakfast' 
                        ? (language === 'en' ? 'South Indian' : 'दाक्षिणात्य नाश्ता') 
                        : (language === 'en' ? dish.category : 'विशेष पदार्थ')}
                    </span>
                    
                    {dish.spicyLevel !== undefined && dish.spicyLevel > 0 && (
                      <div className="flex items-center space-x-1" title={`Spicy Level: ${dish.spicyLevel}/3`}>
                        <span className="text-gray-400 text-[10px] mr-1 uppercase tracking-wider">
                          {language === 'en' ? 'Spice:' : 'तिखट:'}
                        </span>
                        {Array.from({ length: 3 }).map((_, i) => (
                          <Flame
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < (dish.spicyLevel || 0)
                                ? 'text-orange-500 fill-orange-500'
                                : 'text-gray-200'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fine-print callout */}
        <div className="mt-16 bg-[#0B3D91] rounded-2xl p-8 text-white text-center sm:text-left shadow-xl border border-gold/10 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold/5 to-transparent pointer-events-none" />
          <div className="space-y-1.5 relative z-10 max-w-xl">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-gold">
              {language === 'en' ? 'In-Room Dining Available' : 'खोलीमध्ये जेवणाची उत्तम सोय'}
            </h3>
            <p className="font-sans text-sm text-gray-200 font-light leading-relaxed">
              {language === 'en'
                ? 'Prefer dining in the luxury of your room? Hotel Hemant guests enjoy 24/7 in-room dining services with rapid delivery so you can savor piping hot Konkani curries right in your suite.'
                : 'तुम्हाला तुमच्या खोलीच्या आरामात जेवणाचा आनंद घ्यायचा आहे का? हॉटेल हेमंत मधील पाहुण्यांसाठी २४/७ तत्पर इन-रूम सर्व्हिस उपलब्ध आहे जेणेकरून गरमागरम कोकणी थाळी तुमच्या दारात पोहचेल.'}
            </p>
          </div>
          <a
            href="#contact"
            className="bg-gold hover:bg-gold-hover text-[#1E1E1E] px-6 py-3.5 rounded-sm font-display text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:shadow-lg whitespace-nowrap relative z-10 shadow-md cursor-pointer"
          >
            {language === 'en' ? 'Reserve Table / Order' : 'टेबल आरक्षित करा / ऑर्डर करा'}
          </a>
        </div>

      </div>
    </section>
  );
}
