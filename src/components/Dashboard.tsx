import { motion } from 'framer-motion';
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
  Sprout
} from 'lucide-react';

export const Dashboard = () => {
  return (
    <div className="p-6 space-y-6 pb-24 lg:pb-6">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 uppercase">Welcome to your farm advisor</h1>
        </div>
        <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700">
          <User size={24} />
        </div>
      </header>

      {/* Weather Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl p-6 text-white shadow-xl overflow-hidden relative"
      >
        <div className="relative z-10">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-emerald-100 text-sm font-medium">Salem, Tamil Nadu</p>
              <h2 className="text-4xl font-bold mt-1">32°C</h2>
              <p className="text-emerald-100 italic capitalize">Mostly Sunny</p>
            </div>
            <CloudSun size={64} className="text-amber-300 opacity-90" />
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-emerald-500/50">
            <div className="flex items-center space-x-2">
              <Droplets size={16} className="text-emerald-200" />
              <div>
                <p className="text-[10px] text-emerald-200 uppercase">Humidity</p>
                <p className="text-sm font-semibold">65%</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Wind size={16} className="text-emerald-200" />
              <div>
                <p className="text-[10px] text-emerald-200 uppercase">Wind</p>
                <p className="text-sm font-semibold">12 km/h</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Thermometer size={16} className="text-emerald-200" />
              <div>
                <p className="text-[10px] text-emerald-200 uppercase">UV Index</p>
                <p className="text-sm font-semibold">High</p>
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
            whileHover={{ scale: 1.02 }}
            className="flex items-center p-4 bg-amber-50 border border-amber-100 rounded-2xl"
          >
            <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center mr-4">
              <AlertTriangle size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-amber-900">Low Rainfall Expected</p>
              <p className="text-xs text-amber-700">Increase irrigation for Paddy fields tonight.</p>
            </div>
          </motion.div>

          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="flex items-center p-4 bg-emerald-50 border border-emerald-100 rounded-2xl"
          >
            <div className="w-10 h-10 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mr-4">
              <Calendar size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-bold text-emerald-900">Fertilizer Schedule</p>
              <p className="text-xs text-emerald-700">Apply Nitrogen to Turmeric crops tomorrow morning.</p>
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
                "Apply organic mulch around your vegetable patches to retain soil moisture and suppress weeds during this heatwave."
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
