import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Calendar, 
  Users, 
  Home, 
  ArrowRight,
  Sun, 
  Moon, 
  Cloud, 
  CloudSun, 
  CloudMoon, 
  CloudRain, 
  CloudDrizzle, 
  CloudLightning, 
  CloudSnow, 
  Wind, 
  Droplets, 
  RefreshCw 
} from 'lucide-react';
import { ROOMS_DATA } from '../data';
import { useLanguage } from '../context/LanguageContext';

interface BookingBarProps {
  onOpenBooking: (
    roomId?: string,
    dates?: { checkIn: string; checkOut: string; guests: number }
  ) => void;
}

export default function BookingBar({ onOpenBooking }: BookingBarProps) {
  const { language, t } = useLanguage();
  
  // State for Booking
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState(2);
  const [roomType, setRoomType] = useState(ROOMS_DATA[0].id);

  // State for Weather
  const [weather, setWeather] = useState<{
    temp: number;
    code: number;
    humidity: number;
    windSpeed: number;
    isDay: boolean;
  } | null>(null);
  const [weatherLoading, setWeatherLoading] = useState(true);
  const [weatherError, setWeatherError] = useState(false);

  // Initialize dates
  useEffect(() => {
    const today = new Date();
    const tomorrow = new Date();
    tomorrow.setDate(today.getDate() + 1);
    
    setCheckIn(today.toISOString().split('T')[0]);
    setCheckOut(tomorrow.toISOString().split('T')[0]);
  }, []);

  const fetchWeather = async () => {
    try {
      setWeatherLoading(true);
      setWeatherError(false);
      const res = await fetch(
        'https://api.open-meteo.com/v1/forecast?latitude=18.0772&longitude=73.4217&current=temperature_2m,relative_humidity_2m,is_day,weather_code,wind_speed_10m'
      );
      if (!res.ok) throw new Error('Failed to fetch weather');
      const data = await res.json();
      if (data && data.current) {
        setWeather({
          temp: Math.round(data.current.temperature_2m),
          code: data.current.weather_code,
          humidity: data.current.relative_humidity_2m,
          windSpeed: Math.round(data.current.wind_speed_10m),
          isDay: data.current.is_day === 1,
        });
      } else {
        throw new Error('Invalid weather data structure');
      }
      setWeatherLoading(false);
    } catch (err) {
      console.error('Weather fetch error:', err);
      setWeatherError(true);
      setWeatherLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
    // Refresh weather every 15 minutes
    const interval = setInterval(fetchWeather, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const getWeatherDetails = (code: number, isDay: boolean = true) => {
    const isEn = language === 'en';
    switch (code) {
      case 0:
        return {
          label: isEn ? 'Clear Sky' : 'स्वच्छ आकाश',
          icon: isDay ? Sun : Moon,
          color: 'text-amber-400'
        };
      case 1:
      case 2:
        return {
          label: isEn ? 'Partly Cloudy' : 'अंशतः ढगाळ',
          icon: isDay ? CloudSun : CloudMoon,
          color: 'text-blue-300'
        };
      case 3:
        return {
          label: isEn ? 'Overcast' : 'पूर्णपणे ढगाळ',
          icon: Cloud,
          color: 'text-gray-400'
        };
      case 45:
      case 48:
        return {
          label: isEn ? 'Foggy' : 'धुके',
          icon: Cloud,
          color: 'text-gray-300'
        };
      case 51:
      case 53:
      case 55:
      case 56:
      case 57:
        return {
          label: isEn ? 'Drizzle' : 'रिमझिम पाऊस',
          icon: CloudDrizzle,
          color: 'text-sky-300'
        };
      case 61:
      case 63:
      case 65:
      case 66:
      case 67:
        return {
          label: isEn ? 'Rainy' : 'पाऊस',
          icon: CloudRain,
          color: 'text-blue-400'
        };
      case 71:
      case 73:
      case 75:
      case 77:
        return {
          label: isEn ? 'Snowy' : 'बर्फवृष्टी',
          icon: CloudSnow,
          color: 'text-sky-100'
        };
      case 80:
      case 81:
      case 82:
        return {
          label: isEn ? 'Showers' : 'मुसळधार पाऊस',
          icon: CloudRain,
          color: 'text-blue-500'
        };
      case 95:
      case 96:
      case 99:
        return {
          label: isEn ? 'Thunderstorm' : 'वादळी पाऊस',
          icon: CloudLightning,
          color: 'text-yellow-400'
        };
      default:
        return {
          label: isEn ? 'Sunny' : 'सूर्यप्रकाश',
          icon: Sun,
          color: 'text-amber-400'
        };
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenBooking(roomType, { checkIn, checkOut, guests });
  };

  return (
    <div className="relative z-45 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-24 mb-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="bg-[#0B3D91] border border-gold/30 rounded-2xl shadow-2xl p-5 sm:p-6 overflow-hidden relative"
      >
        {/* Ambient background decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/20 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
          
          {/* Form container: spans 9 cols on lg */}
          <form onSubmit={handleBookingSubmit} className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-end text-left w-full">
            
            {/* Field: Room Type */}
            <div className="space-y-1.5 w-full">
              <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gold">
                {t('hero.form.room')}
              </label>
              <div className="relative">
                <Home className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold" />
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full bg-[#114ba7]/70 border border-gold/20 rounded-lg py-3 pl-11 pr-4 text-xs text-white focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                >
                  {ROOMS_DATA.map((room) => (
                    <option key={room.id} value={room.id} className="bg-[#0B3D91]">
                      {language === 'en' ? room.name : (room.id === 'premium-suite' ? 'प्रीमियम केव्ह-व्ह्यू सूट' : room.id === 'executive-ac' ? 'एग्झिक्युटिव्ह ए/सी रूम' : 'डिलक्स नॉन-ए/सी रूम')}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Field: Check-In */}
            <div className="space-y-1.5 w-full">
              <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gold">
                {t('hero.form.checkin')}
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold pointer-events-none" />
                <input
                  type="date"
                  value={checkIn}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full bg-[#114ba7]/70 border border-gold/20 rounded-lg py-3 pl-11 pr-4 text-xs text-white focus:outline-none focus:border-gold transition-colors cursor-pointer"
                />
              </div>
            </div>

            {/* Field: Check-Out */}
            <div className="space-y-1.5 w-full">
              <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gold">
                {t('hero.form.checkout')}
              </label>
              <div className="relative">
                <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gold pointer-events-none" />
                <input
                  type="date"
                  value={checkOut}
                  min={checkIn || new Date().toISOString().split('T')[0]}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full bg-[#114ba7]/70 border border-gold/20 rounded-lg py-3 pl-11 pr-4 text-xs text-white focus:outline-none focus:border-gold transition-colors cursor-pointer"
                />
              </div>
            </div>

            {/* Field: Guests & Reserve Button Container */}
            <div className="grid grid-cols-3 gap-2 w-full sm:col-span-2 lg:col-span-1 items-end">
              <div className="col-span-1 space-y-1.5">
                <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-gold">
                  {language === 'en' ? 'Guests' : 'पाहुणे'}
                </label>
                <div className="relative">
                  <Users className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gold pointer-events-none" />
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full bg-[#114ba7]/70 border border-gold/20 rounded-lg py-3 pl-7 pr-1 text-xs text-white focus:outline-none focus:border-gold transition-colors appearance-none cursor-pointer"
                  >
                    <option value="1" className="bg-[#0B3D91]">1</option>
                    <option value="2" className="bg-[#0B3D91]">2</option>
                    <option value="3" className="bg-[#0B3D91]">3</option>
                    <option value="4" className="bg-[#0B3D91]">4</option>
                    <option value="5" className="bg-[#0B3D91]">5+</option>
                  </select>
                </div>
              </div>

              <div className="col-span-2">
                <button
                  type="submit"
                  className="w-full bg-gold hover:bg-gold-hover text-[#1E1E1E] font-display text-xs font-bold uppercase tracking-widest py-3.5 rounded-lg transition-all duration-300 hover:shadow-[0_0_15px_rgba(212,175,55,0.3)] cursor-pointer flex items-center justify-center space-x-1"
                >
                  <span>{language === 'en' ? 'Book' : 'आरक्षित'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

          </form>

          {/* Separation line for lg screen */}
          <div className="hidden lg:block lg:col-span-0.5 h-12 w-px bg-white/15" />

          {/* Integrated Real-Time Weather Widget: spans 2.5 cols on lg */}
          <div className="lg:col-span-2.5 w-full flex lg:flex-col justify-between sm:justify-around lg:justify-center lg:items-end items-center gap-4 border-t border-white/10 pt-4 lg:border-t-0 lg:pt-0">
            
            {/* Title / Location */}
            <div className="flex items-center space-x-2 lg:text-right">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse shrink-0 lg:order-last lg:ml-2" />
              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-gold/80 font-bold leading-none">
                  {language === 'en' ? 'Live Climate' : 'थेट हवामान'}
                </p>
                <h4 className="font-serif text-sm font-bold text-white tracking-wide mt-0.5">
                  {language === 'en' ? 'Mahad, MH' : 'महाड, महाराष्ट्र'}
                </h4>
              </div>
            </div>

            {/* Weather status / loading */}
            {weatherLoading ? (
              <div className="flex items-center space-x-1.5">
                <RefreshCw className="w-3.5 h-3.5 text-gold animate-spin" />
                <span className="text-[10px] text-white/55 font-mono">
                  {language === 'en' ? 'Syncing...' : 'सिंक...'}
                </span>
              </div>
            ) : weatherError || !weather ? (
              <div className="flex items-center space-x-1.5">
                <span className="text-[10px] text-red-400 font-mono">
                  {language === 'en' ? 'Offline' : 'ऑफलाईन'}
                </span>
                <button 
                  onClick={(e) => {
                    e.preventDefault();
                    fetchWeather();
                  }}
                  className="p-1 hover:bg-white/10 rounded text-gold transition-colors cursor-pointer"
                  title="Retry"
                >
                  <RefreshCw className="w-3 h-3" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3 text-right">
                <div>
                  <div className="flex items-start justify-end">
                    <span className="font-display text-lg font-extrabold text-white leading-none tracking-tight">
                      {weather.temp}
                    </span>
                    <span className="text-[10px] font-bold text-gold -mt-0.5 ml-0.5">°C</span>
                  </div>
                  <p className="text-[9px] font-medium text-white/70 tracking-wide mt-0.5">
                    {getWeatherDetails(weather.code, weather.isDay).label}
                  </p>
                </div>

                {/* Weather icon */}
                <div className={`p-1.5 bg-white/5 rounded-lg border border-white/10 ${getWeatherDetails(weather.code, weather.isDay).color}`}>
                  {React.createElement(getWeatherDetails(weather.code, weather.isDay).icon, { className: "w-5 h-5 stroke-[1.5]" })}
                </div>
              </div>
            )}
          </div>

        </div>
      </motion.div>
    </div>
  );
}
