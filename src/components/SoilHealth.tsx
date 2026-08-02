import { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Droplets, FlaskConical, Thermometer, ChevronRight, CheckCircle2 } from 'lucide-react';
import { geminiService, SoilAnalysisResponse } from '../services/gemini';

export const SoilHealth = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SoilAnalysisResponse | null>(null);
  const [formData, setFormData] = useState({
    nitrogen: 40,
    phosphorus: 30,
    potassium: 50,
    ph: 6.5
  });

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const resp = await geminiService.getSoilAnalysis(formData);
      setResult(resp);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Soil Health Analysis</h1>
        <p className="text-sm text-gray-500">Input your soil test values for detailed analysis.</p>
      </header>

      {/* Input Form */}
      <form onSubmit={handleAnalyze} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div className="flex items-center space-x-2 text-emerald-600">
              <FlaskConical size={16} />
              <label className="text-[10px] font-bold uppercase tracking-widest">Nitrogen (N)</label>
            </div>
            <input 
              type="number"
              className="w-full text-xl font-bold text-gray-900 bg-transparent outline-none"
              value={formData.nitrogen}
              onChange={e => setFormData({...formData, nitrogen: parseInt(e.target.value)})}
            />
            <p className="text-[10px] text-gray-400">mg/kg</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div className="flex items-center space-x-2 text-blue-600">
              <FlaskConical size={16} />
              <label className="text-[10px] font-bold uppercase tracking-widest">Phosphorus (P)</label>
            </div>
            <input 
              type="number"
              className="w-full text-xl font-bold text-gray-900 bg-transparent outline-none"
              value={formData.phosphorus}
              onChange={e => setFormData({...formData, phosphorus: parseInt(e.target.value)})}
            />
            <p className="text-[10px] text-gray-400">mg/kg</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div className="flex items-center space-x-2 text-amber-600">
              <FlaskConical size={16} />
              <label className="text-[10px] font-bold uppercase tracking-widest">Potassium (K)</label>
            </div>
            <input 
              type="number"
              className="w-full text-xl font-bold text-gray-900 bg-transparent outline-none"
              value={formData.potassium}
              onChange={e => setFormData({...formData, potassium: parseInt(e.target.value)})}
            />
            <p className="text-[10px] text-gray-400">mg/kg</p>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm space-y-2">
            <div className="flex items-center space-x-2 text-gray-600">
              <Droplets size={16} />
              <label className="text-[10px] font-bold uppercase tracking-widest">Soil pH</label>
            </div>
            <input 
              type="number" step="0.1"
              className="w-full text-xl font-bold text-gray-900 bg-transparent outline-none"
              value={formData.ph}
              onChange={e => setFormData({...formData, ph: parseFloat(e.target.value)})}
            />
            <p className="text-[10px] text-gray-400">0 - 14</p>
          </div>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full bg-emerald-600 text-white p-5 rounded-2xl font-bold shadow-lg shadow-emerald-200 flex items-center justify-center space-x-2 active:scale-95 transition-transform disabled:opacity-50"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              <Activity size={20} />
              <span>Analyze Soil Health</span>
            </>
          )}
        </button>
      </form>

      {/* Results */}
      {result && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-xl relative overflow-hidden flex flex-col items-center">
            <div className="relative w-32 h-32 flex items-center justify-center mb-4">
              <svg className="w-full h-full -rotate-90">
                <circle 
                  cx="64" cy="64" r="60" 
                  className="stroke-gray-100 fill-none" 
                  strokeWidth="8" 
                />
                <circle 
                  cx="64" cy="64" r="60" 
                  className="stroke-emerald-500 fill-none" 
                  strokeWidth="8" 
                  strokeDasharray="377" 
                  strokeDashoffset={377 - (377 * result.healthScore) / 100}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-emerald-900">{result.healthScore}</span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Health</span>
              </div>
            </div>
            <h3 className="text-lg font-bold text-gray-800">Overall Health Score</h3>
            <p className="text-sm text-gray-500 text-center mt-2">{result.nutrientDeficiency}</p>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-gray-800">Recommendations</h3>
            <div className="grid grid-cols-1 gap-3">
              {result.fertilizerRecommendations.map((rec, i) => (
                <div key={i} className="bg-emerald-50 p-4 rounded-2xl flex items-center space-x-3 text-emerald-900">
                  <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
                  <p className="text-sm font-medium">{rec}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-teal-900 text-white p-6 rounded-3xl space-y-4">
            <h4 className="font-bold text-teal-300">Organic Alternatives</h4>
            <div className="flex flex-wrap gap-2">
              {result.organicAlternatives.map((org, i) => (
                <span key={i} className="text-xs bg-teal-800 px-3 py-2 rounded-xl text-teal-100 border border-teal-700">
                  {org}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};
