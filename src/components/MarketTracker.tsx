import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, MapPin, Search, Calendar, Filter } from 'lucide-react';

const MOCK_PRICES = [
  { item: 'Turmeric', price: 8450, trend: '+4%', up: true, market: 'Erode Mandi', location: 'Tamil Nadu' },
  { item: 'Paddy', price: 2250, trend: '+2%', up: true, market: 'Thanjavur Mandi', location: 'Tamil Nadu' },
  { item: 'Coconut', price: 1200, trend: '+1.5%', up: true, market: 'Pollachi Mandi', location: 'Tamil Nadu' },
  { item: 'Banana', price: 450, trend: '-3%', up: false, market: 'Trichy Mandi', location: 'Tamil Nadu' },
  { item: 'Cotton', price: 7100, trend: '+0.8%', up: true, market: 'Coimbatore Mandi', location: 'Tamil Nadu' },
];

export const MarketTracker = () => {
  return (
    <div className="p-6 space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Market Prices</h1>
        <p className="text-sm text-gray-500">Live Mandi rates and price trends across India.</p>
      </header>

      {/* Search and Filters */}
      <div className="flex space-x-2">
        <div className="flex-1 bg-white border border-gray-100 rounded-2xl flex items-center px-4 shadow-sm">
          <Search size={18} className="text-gray-400" />
          <input 
            type="text" 
            placeholder="Search crop or mandi..." 
            className="w-full p-4 text-sm font-medium outline-none bg-transparent"
          />
        </div>
        <button className="w-12 h-12 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-gray-600 shadow-sm">
          <Filter size={18} />
        </button>
      </div>

      {/* Price Cards */}
      <div className="space-y-4">
        {MOCK_PRICES.map((commodity, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx}
            className="bg-white border border-gray-100 p-5 rounded-3xl shadow-sm hover:border-emerald-200 transition-colors"
          >
            <div className="flex justify-between items-start">
              <div className="space-y-1">
                <h3 className="font-bold text-gray-900">{commodity.item}</h3>
                <div className="flex items-center text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                  <MapPin size={10} className="mr-1" />
                  {commodity.market}, {commodity.location}
                </div>
              </div>
              <div className={`flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                commodity.up ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
              }`}>
                {commodity.up ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                {commodity.trend}
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-end">
              <div>
                <p className="text-[10px] text-gray-400 uppercase font-bold">Current Price</p>
                <p className="text-xl font-bold text-gray-900">₹{commodity.price.toLocaleString()} <span className="text-xs text-gray-400 font-normal">/ quintal</span></p>
              </div>
              <button className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-lg">
                View Charts
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Demand Prediction */}
      <div className="bg-gradient-to-br from-indigo-900 to-emerald-900 rounded-3xl p-6 text-white overflow-hidden relative shadow-2xl">
        <div className="relative z-10">
          <div className="flex items-center space-x-2 text-indigo-300 mb-2">
            <Calendar size={16} />
            <span className="text-[10px] font-bold uppercase tracking-widest">Next Month Prediction</span>
          </div>
          <h4 className="text-lg font-bold mb-2">Turmeric prices expected to rise 15%</h4>
          <p className="text-xs text-indigo-100/70 leading-relaxed">Due to upcoming festive demand and reduced arrivals, prices may peak in June. <span className="font-bold text-emerald-400">Recommendation: HOLD</span></p>
        </div>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16" />
      </div>
    </div>
  );
};
