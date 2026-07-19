import { Room, GalleryItem, Attraction, Testimonial, Dish } from './types';

export const HOTEL_INFO = {
  name: 'Hotel Hemant',
  tagline: 'Luxury Redefined Amidst Historic Whispers & Green Peaks',
  location: 'Mahad, Maharashtra',
  address: 'Mumbai-Goa Highway, Near Gandharpale Caves, Mahad, District Raigad, Maharashtra 402301',
  phone: '+91 94226 91040',
  landline: '+91 2145 222123',
  email: 'info@hotelhemant.com',
  whatsapp: '919422691040',
  googleMapsEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3788.1364239845184!2d73.4143003!3d18.0827011!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be85055b5555555%3A0xc48c187f54ea3c82!2sHotel%20Hemant!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
  aboutBrief: 'Strategically located on the bustling Mumbai-Goa Highway in Mahad, Hotel Hemant is a premium boutique sanctuary that merges high-speed modern luxury with historical grandeur. Framed by the lush Western Ghats and resting literally at the foot of the ancient 2nd-century Gandharpale Buddhist Caves, we offer travelers, families, and history explorers an unparalleled level of hospitality, fine dining, and comfort.',
};

export const HERO_SLIDES = [
  {
    id: 'slide-1',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1920',
    title: 'Your Gateway to Historic Grandeur',
    subtitle: 'Exquisite rooms, Konkani hospitality, and majestic mountain views in Mahad.',
  },
  {
    id: 'slide-2',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1920',
    title: 'At the Foot of Gandharpale Caves',
    subtitle: 'Wake up to the cool mountain breeze and historic rock-cut Buddhist carvings.',
  },
  {
    id: 'slide-3',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1920',
    title: 'The Perfect Highway Retreat',
    subtitle: 'Enjoy the finest multi-cuisine dining, banquet celebrations, and transit comforts.',
  }
];

export const ROOMS_DATA: Room[] = [
  {
    id: 'premium-suite',
    name: 'Premium Cave-View Suite',
    category: 'Suite',
    description: 'Our crown jewel. A luxurious, ultra-spacious suite overlooking the majestic mountain peaks and Gandharpale Caves.',
    longDescription: 'The Premium Cave-View Suite represents the pinnacle of luxury in Mahad. Designed with gold accents, deep wood finishes, and generous spaces, it includes a grand king-sized bedroom, an independent living room area with high-back sofa seating, a working desk, and private balconies that look straight out onto the ancient Buddhist Caves. Perfect for honeymooners, executives, and families looking for elite comfort.',
    price: 5200,
    size: '480 sq. ft.',
    occupancy: '2 Adults, 2 Children',
    bedType: 'Super King-Size Bed',
    images: [
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200'
    ],
    amenities: ['Individually Controlled AC', '50" LED Smart TV with OTT', 'Scenic Balcony', 'Mini Bar & Refrigerator', 'Complimentary High-Speed Wi-Fi', 'Luxury Bathroom Toiletries', 'Tea/Coffee Maker', 'In-Room Safe'],
    featured: true,
    mountainView: true,
  },
  {
    id: 'executive-ac',
    name: 'Executive AC Room',
    category: 'Executive',
    description: 'Designed for corporate leaders and high-end highway travelers. Elegant, highly comfortable, and modern.',
    longDescription: 'The Executive AC Room is meticulously crafted for professionals, business guests, and couples seeking premium utilities. It features contemporary modular design, ambient recessed gold lighting, a highly ergonomic working desk, and large double-glazed windows offering beautiful sound-insulated views of the rolling green hills and highway scenery.',
    price: 3600,
    size: '350 sq. ft.',
    occupancy: '2 Adults, 1 Child',
    bedType: 'King-Size Bed',
    images: [
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200'
    ],
    amenities: ['Premium Air Conditioning', '43" LED TV', 'Ergonomic Desk & Chair', 'Complimentary Wi-Fi', '24/7 Room Service', 'Premium Linens & Pillows', 'Hot & Cold Water Shower', 'Electric Kettle'],
    featured: true,
    mountainView: true,
  },
  {
    id: 'deluxe-ac',
    name: 'Deluxe AC Room',
    category: 'Deluxe',
    description: 'Spacious, bright, and budget-friendly comfort featuring beautiful layouts and first-rate amenities.',
    longDescription: 'Our Deluxe AC Rooms offer a superb combination of premium space, high hygiene standards, and affordable pricing. Equipped with warm, inviting decor, soft linens, a comfortable queen bed, and complete temperature controls, it is the most popular choice for weekend travelers visiting Raigad Fort or transiting on the Mumbai-Goa Highway.',
    price: 2800,
    size: '280 sq. ft.',
    occupancy: '2 Adults',
    bedType: 'Queen-Size Bed',
    images: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=1200',
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=1200'
    ],
    amenities: ['Split AC Unit', '32" LED TV', 'Free High-Speed Wi-Fi', 'Modern En-Suite Bathroom', 'Mineral Water Bottles', '24-Hour Room Service', 'Sofa Chairs', 'Intercom System'],
    featured: false,
    mountainView: false,
  },
  {
    id: 'family-suite',
    name: 'Maharajah Family Suite',
    category: 'Family',
    description: 'An expansive two-bedroom family retreat with multiple beds. Perfect for larger groups or extended families.',
    longDescription: 'The Maharajah Family Suite is specifically designed for families or friends traveling together. It features two interconnected spacious bedroom areas equipped with multiple large beds, premium split AC systems, comfortable group seating, and a huge washroom setup. Ideal for group tours exploring Chhatrapati Shivaji Maharaj\'s iconic Raigad Fort.',
    price: 4600,
    size: '450 sq. ft.',
    occupancy: '4 Adults, 2 Children',
    bedType: 'Two King-Size Beds',
    images: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=1200',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=1200'
    ],
    amenities: ['Dual Split ACs', 'Two Smart LED TVs', 'Large Living Seating', 'Complimentary Fast Wi-Fi', 'Abundant Luggage Space', '24/7 Hot Water', 'Daily Housekeeping', 'Special Food Order Priority'],
    featured: true,
    mountainView: true,
  }
];

export const STATS_DATA = [
  { value: '25+', label: 'Luxury AC Rooms' },
  { value: '100%', label: 'Mountain & Cave Views' },
  { value: '150+', label: 'Banquet Seating Capacity' },
  { value: '4.5★', label: 'Average Customer Rating' }
];

export const AMENITIES_DATA = [
  {
    id: 'dining',
    name: 'Hemant Darbar Restaurant',
    description: 'Multi-cuisine fine dining. Serves outstanding Punjabi, Chinese, South Indian, and authentic Konkani traditional thalis (freshly-sourced fish and local specialty curries).',
    iconName: 'Utensils',
  },
  {
    id: 'banquet',
    name: 'Grand Banquet & Conference',
    description: 'State-of-the-art event hall fully equipped with high-end audio-visuals, comfortable stage lighting, and catering, perfect for family weddings and corporate meetings.',
    iconName: 'Award',
  },
  {
    id: 'wifi',
    name: 'Ultra High-Speed Wi-Fi',
    description: 'High-speed internet covered extensively across all rooms, lobby, and restaurant so you stay seamlessly connected or work from anywhere.',
    iconName: 'Wifi',
  },
  {
    id: 'parking',
    name: 'Spacious Secure Parking',
    description: 'Vast, fully monitored safe parking spaces designed for both luxury family cars and tour buses traveling along the highway.',
    iconName: 'Car',
  },
  {
    id: 'roomservice',
    name: '24/7 Professional Room Service',
    description: 'A round-the-clock dedicated hospitality team ready to serve delicious warm food, extra blankets, or assist with any tourist travel plans.',
    iconName: 'Clock',
  },
  {
    id: 'caves',
    name: 'Direct Caves & Trek Access',
    description: 'We sit right at the gateway. Literally take a short 2-minute walk to access the spectacular trekking staircase leading up to the historic Buddhist Caves.',
    iconName: 'Compass',
  },
  {
    id: 'view',
    name: 'Serene Panoramic Gardens',
    description: 'Beautiful, manicured visual gardens and sitting spaces facing the rising mountain mist, ideal for a peaceful morning walk.',
    iconName: 'Trees',
  },
  {
    id: 'assistance',
    name: 'Raigad Fort Tour Desk',
    description: 'Exclusive tie-ups for local expert tour guides, cab bookings, and ropeway coordination for a memorable historic tour of Raigad Fort.',
    iconName: 'MapPin',
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'g1',
    url: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800',
    category: 'surroundings',
    caption: 'Majestic exterior structure of Hotel Hemant against the Western Ghats landscape.'
  },
  {
    id: 'g2',
    url: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800',
    category: 'rooms',
    caption: 'Elegant interior layout of our Premium Cave-View Suite.'
  },
  {
    id: 'g3',
    url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800',
    category: 'dining',
    caption: 'Hemant Darbar Fine Dining - Experience high-end multi-cuisine dining.'
  },
  {
    id: 'g4',
    url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800',
    category: 'events',
    caption: 'Modern banquet conference room beautifully set up for corporate meetings.'
  },
  {
    id: 'g5',
    url: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?q=80&w=800',
    category: 'rooms',
    caption: 'Plush bedding and design details of the Executive AC Room.'
  },
  {
    id: 'g6',
    url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800',
    category: 'surroundings',
    caption: 'Panoramic mist-covered morning views of Gandharpale Caves hills behind the hotel.'
  },
  {
    id: 'g7',
    url: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800',
    category: 'rooms',
    caption: 'Deluxe AC Room - The ideal mix of affordability and premium hygiene.'
  },
  {
    id: 'g8',
    url: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800',
    category: 'rooms',
    caption: 'Spacious setup in our Maharajah Family Suite.'
  }
];

export const ATTRACTIONS_DATA: Attraction[] = [
  {
    id: 'gandharpale-caves',
    name: 'Gandharpale Buddhist Caves',
    distance: '0.1 km',
    travelTime: '2 mins walk',
    description: 'A group of 30 spectacular Buddhist rock-cut caves carved in the 2nd-3rd century AD, overlooking the picturesque confluence of Savitri & Gandhari rivers.',
    history: 'The caves include stunning prayer halls (Chaityas) and monastery living units (Viharas). Stone inscriptions describe donations made by local royal feudatories. The trek to the top begins right behind the hotel lawn, rewarding hikers with mesmerizing panoramas.',
    imageUrl: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=800', // Scenic nature
  },
  {
    id: 'raigad-fort',
    name: 'The Royal Raigad Fort',
    distance: '24 km',
    travelTime: '45 mins drive',
    description: 'The legendary hill fortress which served as the capital of the Maratha Empire under the legendary Chhatrapati Shivaji Maharaj.',
    history: 'Rising 820 meters above sea level, Raigad Fort stands as a symbol of pride and military engineering. Witness the massive Maha Darwaza, the grand King\'s Court (Raj Sabha), the main Samadhi, and the famous Takmak Tok cliff. Accessible via a thrilling ropeway or a scenic stair trek.',
    imageUrl: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800', // Epic stone/historical vibe
  },
  {
    id: 'shivthar-ghal',
    name: 'Mystic Shivthar Ghal',
    distance: '32 km',
    travelTime: '1 hr drive',
    description: 'A gorgeous, serene cave hidden behind a roaring, lush waterfall, set deep in the rugged valleys of Varandha Ghat.',
    history: 'It is here, in total seclusion and surrounded by dense rainforests, that the revered saint Samarth Ramdas composed the spiritual epic treatise "Dasbodh". Today, it is a key pilgrimage and eco-tourism spot offering majestic monsoon scenery and complete peace.',
    imageUrl: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800', // Lush greenery waterfall feel
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't1',
    name: 'Rahul Deshmukh',
    location: 'Pune',
    rating: 5,
    date: 'June 2026',
    comment: 'Hotel Hemant was the perfect stop during our family trip to Raigad Fort. The rooms are incredibly clean, far superior to other highway transit lodges. The highlight was dinner at Hemant Darbar – their authentic Konkani surmai thali was out of this world! Highly recommended.',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
  },
  {
    id: 't2',
    name: 'Anjali Sharma',
    location: 'Mumbai',
    rating: 5,
    date: 'May 2026',
    comment: 'We stayed in the Premium Cave-View Suite. The panoramic morning view of the Gandharpale Caves rising out of the mist with a cup of hot tea was absolute bliss! The service is lightning fast and everyone is so polite. The trek to the caves begins literally right outside the hotel gates.',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
  },
  {
    id: 't3',
    name: 'Ketan Patel',
    location: 'Surat',
    rating: 4,
    date: 'April 2026',
    comment: 'We were driving from Surat to Goa and stopped at Hotel Hemant for the night. Excellent location right on the highway with massive, secure parking for our SUV. The Executive AC room was exceptionally comfortable with great sound proofing. We left recharged.',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150',
  }
];

export const FAQS = [
  {
    q: 'How far is the trekking entrance of Gandharpale Caves from the hotel?',
    a: 'It is literally right behind the hotel! You can access the main stone staircase to climb the caves with a 2-minute walk from our garden lawn.'
  },
  {
    q: 'Can you assist us with our tour of Raigad Fort?',
    a: 'Yes, absolutely! Our reception desk coordinates local registered tour guides, cab hires, and provides full assistance with Raigad Ropeway timings and bookings.'
  },
  {
    q: 'What type of food is served in your in-house restaurant, Hemant Darbar?',
    a: 'We are famous for our multi-cuisine spread. We serve superb North Indian/Punjabi paneer and tandoori dishes, Chinese starters, and local Konkani-style thalis (featuring fresh fish fry and regional gravies).'
  },
  {
    q: 'Is there ample secure parking for large vehicles or tourist buses?',
    a: 'Yes, we have a massive paved parking lot directly facing the highway, fully monitored by CCTV and guard personnel, which comfortably accommodates luxury cars and tourist coaches.'
  }
];

export const DISHES_DATA: Dish[] = [
  {
    id: 'surmai-thali',
    name: 'Authentic Konkani Surmai Fry Thali',
    category: 'konkani',
    description: 'Freshly-caught Kingfish (Surmai) steak rava-fried in signature spices, served with fresh fish curry, two warm chapatis, steamed rice, and a glass of cooling solkadhi.',
    price: 380,
    type: 'non-veg',
    spicyLevel: 3,
    imageUrl: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?q=80&w=800',
    isPopular: true
  },
  {
    id: 'pomfret-fry',
    name: 'Golden Pomfret Rava Fry',
    category: 'konkani',
    description: 'Whole fresh Pomfret marinated in coastal spices, coated with fine semolina, and shallow-fried to crispy golden perfection.',
    price: 420,
    type: 'non-veg',
    spicyLevel: 2,
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=80&w=800',
    isPopular: false
  },
  {
    id: 'kolambi-masala',
    name: 'Special Kolambi (Prawn) Masala',
    category: 'konkani',
    description: 'Plump prawns cooked in an exquisite, slow-simmered gravy made of grated coconut, kokum, and hand-ground Malvani spices.',
    price: 340,
    type: 'non-veg',
    spicyLevel: 2,
    imageUrl: 'https://images.unsplash.com/photo-1559737713-5246726196f8?q=80&w=800',
    isPopular: true
  },
  {
    id: 'pithla-bhakri',
    name: 'Maharashtrian Pithla Bhakri Meal',
    category: 'konkani',
    description: 'Traditional comforting meal of thick spiced gram-flour paste (Pithla) tempered with mustard seeds and garlic, served with hot hand-patted Jowar Bhakri and dry red chili-garlic chutney.',
    price: 180,
    type: 'veg',
    spicyLevel: 2,
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?q=80&w=800',
    isPopular: true
  },
  {
    id: 'paneer-tikka',
    name: 'Tandoori Paneer Tikka',
    category: 'north-indian',
    description: 'Soft cottage cheese blocks, bell peppers, and onions heavily marinated in freshly churned curd and special Punjabi dry spices, roasted in our glowing clay tandoor.',
    price: 240,
    type: 'veg',
    spicyLevel: 2,
    imageUrl: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800',
    isPopular: false
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken Masala',
    category: 'north-indian',
    description: 'Shredded clay-oven cooked tandoori chicken simmered in a velvety, rich cream-and-butter tomato sauce scented with roasted kasuri methi.',
    price: 320,
    type: 'non-veg',
    spicyLevel: 1,
    imageUrl: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=800',
    isPopular: true
  },
  {
    id: 'masala-dosa',
    name: 'Crispy Butter Masala Dosa',
    category: 'breakfast',
    description: 'Crusty golden rice-and-lentil crepe brushed with pure butter, loaded with a savory mashed potato-onion bhaji, served with fresh coconut chutney and hot sambar.',
    price: 110,
    type: 'veg',
    spicyLevel: 1,
    imageUrl: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=800',
    isPopular: false
  },
  {
    id: 'veg-manchurian',
    name: 'Sizzling Veg Manchurian Dry',
    category: 'chinese',
    description: 'Crisp hand-rolled cabbage and carrot balls tossed with freshly crushed ginger, garlic, green chilies, and tangy dark soy-chili sauce.',
    price: 190,
    type: 'veg',
    spicyLevel: 2,
    imageUrl: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?q=80&w=800',
    isPopular: false
  },
  {
    id: 'solkadhi',
    name: 'Freshly Brewed Solkadhi Drink',
    category: 'desserts',
    description: 'The quintessential Konkan wellness drink prepared from pressed coconut milk, sour Kokum extract, pink Himalayan salt, and a tempering of garlic and fresh green chilies.',
    price: 60,
    type: 'veg',
    spicyLevel: 1,
    imageUrl: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800',
    isPopular: true
  },
  {
    id: 'gulab-jamun',
    name: 'Hot Shahi Gulab Jamun',
    category: 'desserts',
    description: 'Two golden, deep-fried mawa and chenna dumplings soaked in an aromatic rose-and-cardamom sugar syrup, served warm.',
    price: 80,
    type: 'veg',
    spicyLevel: 0,
    imageUrl: 'https://images.unsplash.com/photo-1589119908995-c6800ffca58e?q=80&w=800',
    isPopular: false
  }
];
