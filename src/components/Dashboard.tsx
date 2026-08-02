import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CloudSun, 
  Thermometer, 
  Droplets, 
  Wind, 
  AlertTriangle, 
  TrendingUp, 
  Calendar,
  ChevronRight,
  User,
  Sprout,
  MapPin,
  RefreshCw,
  Search,
  Sun,
  CloudRain,
  CloudLightning,
  Cloud
} from 'lucide-react';

interface WeatherData {
  locationName: string;
  temp: number;
  condition: string;
  weatherCode: number;
  humidity: number;
  windSpeed: number;
  uvIndex: string;
  isLive: boolean;
}

export const Dashboard = () => {
  const [weather, setWeather] = useState<WeatherData>({
    locationName: 'Salem, Tamil Nadu',
    temp: 32,
    condition: 'Mostly Sunny',
    weatherCode: 1,
    humidity: 65,
    windSpeed: 12,
    uvIndex: 'High',
    isLive: false
  });

  const [loadingLocation, setLoadingLocation] = useState(false);
  const [showLocationSearch, setShowLocationSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchError, setSearchError] = useState('');

  // Map WMO Weather Codes to Human Text
  const getWeatherConditionText = (code: number) => {
    if (code === 0) return 'Clear Sky / Sunny';
    if (code >= 1 && code <= 3) return 'Partly Cloudy';
    if (code >= 45 && code <= 48) return 'Foggy';
    if (code >= 51 && code <= 67) return 'Light Drizzle / Rain';
    if (code >= 80 && code <= 82) return 'Heavy Showers';
    if (code >= 95) return 'Thunderstorm';
    return 'Mostly Clear';
  };

  // Weather Icon rendering
  const renderWeatherIcon = (code: number) => {
    if (code === 0) return <Sun size={60} className="text-amber-300 animate-spin-slow opacity-95" />;
    if (code >= 51 && code <= 82) return <CloudRain size={60} className="text-blue-200 opacity-95" />;
    if (code >= 95) return <CloudLightning size={60} className="text-yellow-300 opacity-95" />;
    if (code >= 45 && code <= 48) return <Cloud size={60} className="text-gray-200 opacity-90" />;
    return <CloudSun size={64} className="text-amber-300 opacity-90" />;
  };

  // Fetch weather given lat/lon
  const fetchWeatherData = async (lat: number, lon: number, customLocationName?: string) => {
    setLoadingLocation(true);
    setSearchError('');
    try {
      // 1. Reverse Geocode (if location name not manually passed)
      let resolvedLocation = customLocationName || '';
      if (!resolvedLocation) {
        try {
          const geoRes = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`);
          const geoData = await geoRes.json();
          const address = geoData.address || {};
          const city = address.city || address.town || address.village || address.county || address.district || 'Your Farm';
          const state = address.state || address.country || '';
          resolvedLocation = `${city}${state ? ', ' + state : ''}`;
        } catch {
          resolvedLocation = `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`;
        }
      }

      // 2. Open-Meteo Weather API (Free & Open)
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=relativehumidity_2m`
      );
      const weatherData = await weatherRes.json();

      if (weatherData && weatherData.current_weather) {
        const current = weatherData.current_weather;
        const code = current.weathercode;
        const temp = Math.round(current.temperature);
        const wind = Math.round(current.windspeed);
        
        // Approximate humidity from hourly array
        const humidityArray = weatherData.hourly?.relativehumidity_2m || [];
        const humidity = humidityArray.length > 0 ? Math.round(humidityArray[0]) : 65;

        setWeather({
          locationName: resolvedLocation,
          temp,
          condition: getWeatherConditionText(code),
          weatherCode: code,
          humidity,
          windSpeed: wind,
          uvIndex: temp > 30 ? 'High' : temp > 22 ? 'Moderate' : 'Low',
          isLive: true
        });
      }
    } catch (err) {
      console.error('Failed to fetch location weather:', err);
      setSearchError('Could not fetch weather for this location.');
    } finally {
      setLoadingLocation(false);
    }
  };

  // Trigger Browser Geolocation
  const detectUserLocation = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser');
      return;
    }
    setLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherData(latitude, longitude);
      },
      (error) => {
        console.warn('Geolocation error:', error);
        setLoadingLocation(false);
        alert('Could not access GPS location. Please allow location access or search your city manually.');
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Search location manually by name
  const handleCitySearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    setLoadingLocation(true);
    setSearchError('');
    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&limit=1`);
      const data = await res.json();
      if (data && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        const displayName = data[0].display_name.split(',').slice(0, 2).join(', ');
        await fetchWeatherData(lat, lon, displayName);
        setShowLocationSearch(false);
        setSearchQuery('');
      } else {
        setSearchError('Location not found. Please try another city name.');
      }
    } catch {
      setSearchError('Search failed. Check your internet connection.');
    } finally {
      setLoadingLocation(false);
    }
  };

  // On initial mount, attempt geolocation or default load
  useEffect(() => {
    detectUserLocation();
  }, []);

  return (
    <div className="p-6 space-y-6 pb-24 lg:pb-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 uppercase tracking-tight">Welcome to your farm advisor</h1>
          <p className="text-xs text-gray-500 font-medium">Real-time weather & smart crop insights</p>
        </div>
        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 shadow-sm border border-emerald-200">
          <User size={24} />
        </div>
      </header>

      {/* Weather Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-800 rounded-3xl p-6 text-white shadow-xl overflow-hidden relative"
      >
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <MapPin size={16} className="text-emerald-200 shrink-0" />
                <p className="text-emerald-100 text-sm font-bold tracking-wide">{weather.locationName}</p>
                {weather.isLive && (
                  <span className="bg-emerald-500/40 text-emerald-200 text-[9px] px-2 py-0.5 rounded-full font-semibold border border-emerald-300/30">
                    LIVE
                  </span>
                )}
              </div>
              <h2 className="text-5xl font-extrabold tracking-tight mt-1">{weather.temp}°C</h2>
              <p className="text-emerald-100 italic capitalize text-sm font-medium">{weather.condition}</p>
            </div>
            
            <div className="flex flex-col items-end space-y-3">
              {renderWeatherIcon(weather.weatherCode)}
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={detectUserLocation}
                  disabled={loadingLocation}
                  title="Detect Current GPS Location"
                  className="p-2 bg-white/20 hover:bg-white/30 active:scale-95 rounded-xl transition-all text-white backdrop-blur-sm cursor-pointer"
                >
                  <RefreshCw size={15} className={loadingLocation ? 'animate-spin' : ''} />
                </button>
                <button
                  onClick={() => setShowLocationSearch(!showLocationSearch)}
                  className="p-2 bg-white/20 hover:bg-white/30 active:scale-95 rounded-xl transition-all text-white backdrop-blur-sm text-xs font-semibold flex items-center space-x-1 cursor-pointer"
                >
                  <Search size={14} />
                  <span>Change</span>
                </button>
              </div>
            </div>
          </div>

          {/* Location Search Input Box */}
          <AnimatePresence>
            {showLocationSearch && (
              <motion.form 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleCitySearch}
                className="mt-4 pt-4 border-t border-emerald-500/40 space-y-2"
              >
                <div className="flex space-x-2">
                  <input 
                    type="text"
                    placeholder="Enter city or district name (e.g. Madurai, Coimbatore, Jaipur)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-white/10 text-white placeholder-emerald-200 text-xs px-3.5 py-2.5 rounded-xl border border-emerald-400/40 focus:outline-none focus:bg-white/20"
                  />
                  <button 
                    type="submit"
                    disabled={loadingLocation}
                    className="bg-white text-emerald-900 font-bold px-4 py-2.5 rounded-xl text-xs hover:bg-emerald-100 transition-colors"
                  >
                    {loadingLocation ? 'Fetching...' : 'Set'}
                  </button>
                </div>
                {searchError && <p className="text-red-200 text-[11px] font-medium">{searchError}</p>}
              </motion.form>
            )}
          </AnimatePresence>
          
          <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-emerald-500/50">
            <div className="flex items-center space-x-2">
              <Droplets size={18} className="text-emerald-200 shrink-0" />
              <div>
                <p className="text-[10px] text-emerald-200 uppercase font-semibold">Humidity</p>
                <p className="text-sm font-bold">{weather.humidity}%</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Wind size={18} className="text-emerald-200 shrink-0" />
              <div>
                <p className="text-[10px] text-emerald-200 uppercase font-semibold">Wind</p>
                <p className="text-sm font-bold">{weather.windSpeed} km/h</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Thermometer size={18} className="text-emerald-200 shrink-0" />
              <div>
                <p className="text-[10px] text-emerald-200 uppercase font-semibold">UV Index</p>
                <p className="text-sm font-bold">{weather.uvIndex}</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract circles for decoration */}
        <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-emerald-400/20 rounded-full blur-3xl" />
        <div className="absolute -left-10 -top-10 w-32 h-32 bg-teal-400/20 rounded-full blur-2xl" />
      </motion.div>

      {/* Quick Alerts */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-gray-800">Alerts for Today</h3>
          <span className="text-xs font-semibold text-emerald-600">View All</span>
        </div>
        
        <div className="space-y-3">
          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="flex items-center p-4 bg-amber-50 border border-amber-100 rounded-2xl shadow-xs"
          >
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
              <AlertTriangle size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-amber-900">Weather & Irrigation Alert</p>
              <p className="text-xs text-amber-700">
                {weather.temp > 30 
                  ? `High temperature of ${weather.temp}°C detected. Increase evening field watering for crops.` 
                  : `Current weather is ${weather.condition.toLowerCase()}. Maintain normal irrigation schedules.`}
              </p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.01 }}
            className="flex items-center p-4 bg-emerald-50 border border-emerald-100 rounded-2xl shadow-xs"
          >
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mr-4 shrink-0">
              <Calendar size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-emerald-900">Fertilizer Schedule</p>
              <p className="text-xs text-emerald-700">Apply Nitrogen & Bio-fertilizers early morning for optimal absorption.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Market Prices Overview */}
      <section className="space-y-3">
        <h3 className="font-bold text-gray-800">Current Market Prices</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-white/80 backdrop-blur-sm border border-emerald-100/30 rounded-2xl shadow-sm hover:bg-white/95 transition-all">
            <div className="flex justify-between items-start mb-2">
              <span className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                <TrendingUp size={16} />
              </span>
              <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">+4%</span>
            </div>
            <p className="text-xs text-gray-500 font-medium">Turmeric</p>
            <p className="text-lg font-bold text-gray-900">₹8,450 <span className="text-[10px] text-gray-400 font-normal">/ quintal</span></p>
          </div>
          <div className="p-4 bg-white/80 backdrop-blur-sm border border-emerald-100/30 rounded-2xl shadow-sm hover:bg-white/95 transition-all">
            <div className="flex justify-between items-start mb-2">
              <span className="p-2 bg-orange-50 text-orange-600 rounded-lg">
                <TrendingUp size={16} />
              </span>
              <span className="text-[10px] bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-bold">-2%</span>
            </div>
            <p className="text-xs text-gray-500 font-medium">Cotton</p>
            <p className="text-lg font-bold text-gray-900">₹6,200 <span className="text-[10px] text-gray-400 font-normal">/ quintal</span></p>
          </div>
        </div>
      </section>

      {/* Farming Tips */}
      <section className="space-y-3">
        <h3 className="font-bold text-gray-800">Daily Tip</h3>
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-3xl border border-emerald-100/30 shadow-sm relative overflow-hidden hover:bg-white/95 transition-all">
          <div className="flex items-start space-x-4">
            <Sprout size={32} className="text-emerald-500 shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-700 leading-relaxed">
                "Apply organic mulch around your crop roots to conserve soil moisture and protect root systems during extreme weather conditions."
              </p>
              <button className="mt-4 flex items-center text-xs font-bold text-emerald-600 uppercase tracking-widest">
                Learn More <ChevronRight size={14} className="ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
