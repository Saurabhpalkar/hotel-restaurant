export interface Room {
  id: string;
  name: string;
  category: 'Deluxe' | 'Executive' | 'Suite' | 'Family';
  description: string;
  longDescription: string;
  price: number;
  size: string;
  occupancy: string;
  bedType: string;
  images: string[];
  amenities: string[];
  featured: boolean;
  mountainView: boolean;
}

export interface Amenity {
  id: string;
  name: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  url: string;
  category: 'all' | 'rooms' | 'dining' | 'events' | 'surroundings';
  caption: string;
}

export interface Attraction {
  id: string;
  name: string;
  distance: string;
  travelTime: string;
  description: string;
  history: string;
  imageUrl: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  date: string;
  comment: string;
  avatarUrl: string;
}

export interface BookingDetails {
  roomType: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  name: string;
  phone: string;
  specialRequests?: string;
}

export interface Dish {
  id: string;
  name: string;
  category: 'konkani' | 'north-indian' | 'breakfast' | 'chinese' | 'desserts';
  description: string;
  price: number;
  type: 'veg' | 'non-veg';
  spicyLevel?: 0 | 1 | 2 | 3;
  imageUrl: string;
  isPopular?: boolean;
}
