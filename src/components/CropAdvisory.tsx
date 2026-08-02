import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sprout, Search, CheckCircle, Info, ArrowLeft } from 'lucide-react';
import { geminiService, RecommendationResponse } from '../services/gemini';

export const CropAdvisory = () => {
  const [loading, setLoading] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [formData, setFormData] = useState({
    soilType: 'Loamy',
    ph: '6.5',
    temperature: '28',
    rainfall: '150',
    season: 'Kharif',
    region: 'Tamil Nadu'
  });
  const [result, setResult] = useState<RecommendationResponse | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const resp = await geminiService.getCropRecommendations(formData);
      setResult(resp);
      setShowResult(true);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Crop Recommendations</h1>
        <p className="text-sm text-gray-500">AI-powered suggestions based on your soil.</p>
      </header>

      <AnimatePresence mode="wait">
        {!showResult ? (
          <motion.form 
            key="form"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            onSubmit={handleSubmit}
            className="space-y-4 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Soil Type</label>
                <select 
                  className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  value={formData.soilType}
                  onChange={e => setFormData({...formData, soilType: e.target.value})}
                >
                  <option>Loamy</option>
                  <option>Clayey</option>
                  <option>Sandy</option>
                  <option>Alluvial</option>
                  <option>Black Soil</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Soil pH</label>
                <input 
                  type="number" step="0.1"
                  className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  value={formData.ph}
                  onChange={e => setFormData({...formData, ph: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Temp (°C)</label>
                <input 
                  type="number"
                  className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  value={formData.temperature}
                  onChange={e => setFormData({...formData, temperature: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase">Rainfall (mm)</label>
                <input 
                  type="number"
                  className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500"
                  value={formData.rainfall}
                  onChange={e => setFormData({...formData, rainfall: e.target.value})}
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 text-white p-4 rounded-2xl font-bold shadow-lg shadow-emerald-200 flex items-center justify-center space-x-2 active:scale-95 transition-transform disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Search size={20} />
                  <span>Recommend Crops</span>
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div 
            key="results"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <button 
              onClick={() => setShowResult(false)}
              className="flex items-center text-sm font-bold text-emerald-600 mb-4"
            >
              <ArrowLeft size={16} className="mr-1" /> Back to Search
            </button>

            <div className="space-y-4">
              <h3 className="font-bold text-gray-800">Top Recommendations</h3>
              {result?.recommendations.map((crop, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm relative overflow-hidden"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
                        <Sprout size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-gray-900">{crop.cropName}</h4>
                        <p className="text-xs text-emerald-600 font-bold">{crop.confidence}% Confidence</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400 uppercase font-bold">Yield</p>
                      <p className="text-sm font-bold text-gray-700">{crop.expectedYield}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-600 mt-4 bg-gray-50 p-3 rounded-xl">
                    {crop.reason}
                  </p>
                </motion.div>
              ))}
            </div>

            <div className="bg-emerald-900 text-white p-6 rounded-3xl space-y-4">
              <div className="flex items-center space-x-2">
                <Info size={20} className="text-emerald-400" />
                <h4 className="font-bold">Expert Tips</h4>
              </div>
              <ul className="space-y-3">
                {result?.farmingTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start space-x-3 text-sm text-emerald-100">
                    <CheckCircle size={16} className="text-emerald-400 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
