import React, { createContext, useContext, useState, useEffect } from 'react';

export type Language = 'en' | 'mr';

const TRANSLATIONS = {
  en: {
    // Nav
    'nav.about': 'About',
    'nav.rooms': 'Rooms',
    'nav.amenities': 'Amenities',
    'nav.dining': 'Dining',
    'nav.gallery': 'Gallery',
    'nav.attractions': 'Attractions',
    'nav.reviews': 'Reviews',
    'nav.contact': 'Contact',
    'nav.book': 'Book Your Stay',

    // Hero
    'hero.badge': 'A Premier Haven of Serenity & Scenic Luxury in Mahad',
    'hero.title1': 'Luxury Meets Heritage on Mumbai-Goa Highway',
    'hero.title2': 'Savor Genuine Coastal Culinary Excellence',
    'hero.title3': 'Your Premium Basecamp to Explore Historical Raigad',
    'hero.subtitle1': 'A legacy of premium hospitality, exquisite dining, and scenic serenity in Mahad.',
    'hero.subtitle2': 'Home to the famous Hemant Darbar Restaurant, serving the finest Konkani seafood and local delicacies.',
    'hero.subtitle3': 'Ideally located near Gandharpale Caves, Raigad Fort, and pristine Konkan hot springs.',
    'hero.explore': 'Explore Rooms',
    'hero.bookBtn': 'Confirm Booking',
    'hero.form.room': 'Select Room Type',
    'hero.form.checkin': 'Check-In Date',
    'hero.form.checkout': 'Check-Out Date',
    'hero.form.guests': 'No. of Guests',

    // About
    'about.badge': 'Legacy & Heritage Since 1993',
    'about.title': 'A Premier Oasis of Hospitality & Taste in Mahad',
    'about.p1': 'For over three decades, Hotel Hemant has stood as a beacon of comfort and exceptional service for travelers on the Mumbai-Goa highway. Located in the historic town of Mahad, nestled against the breathtaking backdrop of the Western Ghats and ancient Gandharpale Buddhist Caves.',
    'about.p2': 'Our hotel elegantly blends local Konkani warmth with premium modern amenities. Whether you are visiting the historic Raigad Fort, pausing your highway journey, or seeking a culinary escapade, we welcome you with immaculate rooms and our legendary hospitality.',
    'about.feat.location': 'Premium Highway Location',
    'about.feat.location.desc': 'Easy access directly on the highway with massive secured private parking.',
    'about.feat.hygiene': 'Flawless Hygiene',
    'about.feat.hygiene.desc': 'Meticulous cleanliness audits across all guest rooms and kitchens.',
    'about.feat.view': 'Scenic Mountain Views',
    'about.feat.view.desc': 'Aesthetic private balconies overlooking Gandharpale mountain range.',
    'about.feat.dining': 'Legendary Dining',
    'about.feat.dining.desc': 'Hemant Darbar serves the best authentic coastal Konkani thalis.',

    // Rooms
    'rooms.title': 'Our Rooms & Luxury Suites',
    'rooms.subtitle': 'From corporate suites to expansive family quarters, our rooms deliver uncompromising comfort, pristine hygiene, and spectacular mountain views.',
    'rooms.compareBtn': 'Compare Rooms Side-by-Side',
    'rooms.size': 'Room Area',
    'rooms.bed': 'Bed Configuration',
    'rooms.capacity': 'Capacity',
    'rooms.view': 'Scenic View',
    'rooms.amenities': 'Amenities Included',
    'rooms.bookNow': 'Book This Room',

    // Dining
    'dining.badge': 'Culinary Destination on Mumbai-Goa Highway',
    'dining.title': 'Hemant Darbar Restaurant',
    'dining.subtitle': 'A legendary highway stop famous for pristine hygiene, exceptionally flavorful local spices, and authentic Konkani seafood thalis. Every dish is freshly prepared by master chefs using local, time-honored coastal recipes.',
    'dining.highlight1': '100% Fresh Seafood',
    'dining.highlight1.desc': 'Sourced daily from coastal docks',
    'dining.highlight2': 'Authentic Recipes',
    'dining.highlight2.desc': 'Passed down through generations',
    'dining.highlight3': 'Pristine Kitchen',
    'dining.highlight3.desc': 'Highest hygiene & sanitation standards',
    'dining.highlight4': 'Clay Tandoor',
    'dining.highlight4.desc': 'Traditional slow charcoal smoking',
    'dining.inroom': 'In-Room Dining Available',
    'dining.inroom.desc': 'Prefer dining in the luxury of your room? Hotel Hemant guests enjoy 24/7 in-room dining services with rapid delivery so you can savor piping hot Konkani curries right in your suite.',
    'dining.orderBtn': 'Reserve Table / Order',

    // Contacts
    'contact.title': 'Contact & Location',
    'contact.subtitle': 'Strategically situated directly on the Mumbai-Goa Highway in Mahad. Reach out for direct booking discounts, banquets, or dining reservations.',
    'contact.form.title': 'Send Direct Enquiry',
    'contact.form.name': 'Your Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.msg': 'Special Requests / Enquiries',
    'contact.form.submit': 'Submit Enquiry via Email',
    'contact.success': 'Enquiry Sent Successfully!',
    'contact.success.desc': 'Thank you! Our front office desk will get back to you immediately on your phone/email to finalize your customized package.'
  },
  mr: {
    // Nav
    'nav.about': 'आमच्याबद्दल',
    'nav.rooms': 'खोल्या',
    'nav.amenities': 'सुविधा',
    'nav.dining': 'भोजनगृह',
    'nav.gallery': 'गॅलरी',
    'nav.attractions': 'पर्यटन स्थळे',
    'nav.reviews': 'अभिप्राय',
    'nav.contact': 'संपर्क',
    'nav.book': 'बुकिंग करा',

    // Hero
    'hero.badge': 'महाडमधील शांतता आणि निसर्गरम्य भव्यतेचे सर्वोत्तम ठिकाण',
    'hero.title1': 'मुंबई-गोवा हायवेवर भव्यता आणि परंपरा यांचा संगम',
    'hero.title2': 'अस्सल कोकणी चवीचा अप्रतिम आस्वाद घ्या',
    'hero.title3': 'ऐतिहासिक रायगड फिरण्यासाठी सर्वोत्तम मुक्काम',
    'hero.subtitle1': 'महाडमधील उत्कृष्ट आदरातिथ्य, स्वादिष्ट भोजन आणि निसर्गरम्य शांततेचा समृद्ध वारसा.',
    'hero.subtitle2': 'अस्सल कोकणी सीफूड आणि स्थानिक स्वादिष्ट पदार्थ देणारे प्रसिद्ध "हेमंत दरबार" रेस्टॉरंट.',
    'hero.subtitle3': 'गांधारपाले लेणी, रायगड किल्ला आणि गरम पाण्याचे झरे यांसारख्या प्रसिद्ध ठिकाणांच्या जवळ स्थित.',
    'hero.explore': 'खोल्या पहा',
    'hero.bookBtn': 'बुकिंग निश्चित करा',
    'hero.form.room': 'खोलीचा प्रकार निवडा',
    'hero.form.checkin': 'चेक-इन तारीख',
    'hero.form.checkout': 'चेक-आउट तारीख',
    'hero.form.guests': 'पाहुण्यांची संख्या',

    // About
    'about.badge': '१९९३ पासूनचा समृद्ध वारसा',
    'about.title': 'महाडमधील आदरातिथ्य आणि चवीचे एक सुंदर केंद्र',
    'about.p1': 'तीन दशकांहून अधिक काळ, हॉटेल हेमंत हे मुंबई-गोवा हायवेवरील प्रवाशांसाठी आराम आणि उत्कृष्ट सेवेचे हक्काचे ठिकाण राहिले आहे. ऐतिहासिक महाड शहरात वसलेले, सह्याद्रीच्या डोंगररांगा आणि प्राचीन गांधारपाले बौद्ध लेण्यांच्या कुशीत.',
    'about.p2': 'आमचे हॉटेल स्थानिक कोकणी आपुलकी आणि आधुनिक सुविधांचा सुंदर मेळ घालते. ऐतिहासिक रायगड किल्ल्याला भेट देणारे असो वा हायवेवरील प्रवासामध्ये विश्रांती घेणारे, आम्ही प्रत्येकाचे मनःपूर्वक स्वागत करतो.',
    'about.feat.location': 'उत्तम हायवे लोकेशन',
    'about.feat.location.desc': 'हायवेवर थेट प्रवेश आणि वाहनांसाठी मोठी, सुरक्षित खाजगी पार्किंग सोय.',
    'about.feat.hygiene': 'उत्कृष्ट स्वच्छता',
    'about.feat.hygiene.desc': 'सर्व खोल्या आणि स्वयंपाकघरात स्वच्छतेचे कडक निकष पाळले जातात.',
    'about.feat.view': 'निसर्गरम्य डोंगर दृश्ये',
    'about.feat.view.desc': 'गांधारपाले डोंगररांगांचे सुंदर दृश्य दर्शविणाऱ्या खाजगी बाल्कनी.',
    'about.feat.dining': 'प्रसिद्ध भोजनगृह',
    'about.feat.dining.desc': 'हेमंत दरबार रेस्टॉरंटमध्ये उत्कृष्ट आणि अस्सल कोकणी थाळी उपलब्ध.',

    // Rooms
    'rooms.title': 'आमच्या खोल्या आणि लक्झरी सूट्स',
    'rooms.subtitle': 'कॉर्पोरेट सूट्सपासून ते मोठ्या कौटुंबिक खोल्यांपर्यंत, आमच्या खोल्यांमध्ये तुम्हाला मिळेल उत्तम आराम, उत्तम स्वच्छता आणि अप्रतिम डोंगर दृश्ये.',
    'rooms.compareBtn': 'खोल्यांची तुलना करा',
    'rooms.size': 'खोलीचे क्षेत्रफळ',
    'rooms.bed': 'बेडची रचना',
    'rooms.capacity': 'क्षमता',
    'rooms.view': 'निसर्गरम्य दृश्य',
    'rooms.amenities': 'समाविष्ट सुविधा',
    'rooms.bookNow': 'खोली बुक करा',

    // Dining
    'dining.badge': 'मुंबई-गोवा हायवेवरील उत्तम खाद्यसंस्कृती',
    'dining.title': 'हेमंत दरबार रेस्टॉरंट',
    'dining.subtitle': 'अस्सल कोकणी चव, उत्कृष्ट स्वच्छता आणि रुचकर मसाल्यांसाठी प्रसिद्ध असलेले हायवेवरील लोकप्रिय ठिकाण. आमचे अनुभवी शेफ ताजे आणि उत्कृष्ट पदार्थ तयार करतात.',
    'dining.highlight1': '१००% ताजे सीफूड',
    'dining.highlight1.desc': 'थेट किनाऱ्यावरून दररोज मागवलेले ताजे मासे',
    'dining.highlight2': 'पारंपारिक पाककृती',
    'dining.highlight2.desc': 'पिढ्यानपिढ्या चालत आलेल्या अस्सल रेसिपी',
    'dining.highlight3': 'स्वच्छ स्वयंपाकघर',
    'dining.highlight3.desc': 'आरोग्य आणि स्वच्छतेची सर्वोच्च काळजी',
    'dining.highlight4': 'मातीची चूल/तंदूर',
    'dining.highlight4.desc': 'पारंपारिक पद्धतीने बनवलेले तंदूरी पदार्थ',
    'dining.inroom': 'खोलीत जेवणाची सोय',
    'dining.inroom.desc': 'तुम्हाला खोलीतच जेवणाचा आस्वाद घ्यायचा आहे का? हॉटेल हेमंतमधील ग्राहकांसाठी २४/७ रूम सर्व्हिसद्वारे गरमागरम कोकणी जेवण पुरवले जाते.',
    'dining.orderBtn': 'टेबल आरक्षित करा / ऑर्डर द्या',

    // Contacts
    'contact.title': 'संपर्क आणि स्थान',
    'contact.subtitle': 'महाडमधील मुंबई-गोवा हायवेवर थेट स्थित. थेट बुकिंग सूट, कौटुंबिक कार्यक्रम किंवा रेस्टॉरंट बुकिंगसाठी संपर्क साधा.',
    'contact.form.title': 'थेट चौकशी पाठवा',
    'contact.form.name': 'तुमचे नाव',
    'contact.form.email': 'ईमेल पत्ता',
    'contact.form.phone': 'मोबाईल नंबर',
    'contact.form.msg': 'खास विनंती / चौकशी',
    'contact.form.submit': 'ईमेलद्वारे चौकशी पाठवा',
    'contact.success': 'चौकशी यशस्वीरित्या पाठवली गेली!',
    'contact.success.desc': 'धन्यवाद! आमचे प्रतिनिधी तुमच्या बुकिंगची माहिती निश्चित करण्यासाठी तुमच्याशी लवकरच संपर्क साधतील.'
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof TRANSLATIONS['en']) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('hotel_hemant_lang');
    return (saved === 'en' || saved === 'mr') ? saved : 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('hotel_hemant_lang', lang);
  };

  const t = (key: keyof typeof TRANSLATIONS['en']): string => {
    const translationSet = TRANSLATIONS[language];
    return translationSet[key] || TRANSLATIONS['en'][key] || String(key);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
