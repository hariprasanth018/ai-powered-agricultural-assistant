import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Image as ImageIcon, Search, AlertCircle, CheckCircle2, ShieldCheck, Zap, X } from 'lucide-react';
import { geminiService, PestDetectionResponse } from '../services/gemini';

export const PestDetection = () => {
  const [loading, setLoading] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [result, setResult] = useState<PestDetectionResponse | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleScan = async () => {
    if (!selectedImage) return;
    setLoading(true);
    try {
      // Remove data:image/jpeg;base64, prefix
      const base64 = selectedImage.split(',')[1];
      const resp = await geminiService.detectPest(base64);
      setResult(resp);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setSelectedImage(null);
    setResult(null);
  };

  return (
    <div className="p-6 space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Pest & Disease Detection</h1>
        <p className="text-sm text-gray-500">Upload a photo of your crop to identify issues.</p>
      </header>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div 
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`aspect-square sm:aspect-video rounded-3xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all ${
                selectedImage ? 'border-emerald-500 bg-emerald-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {selectedImage ? (
                <img src={selectedImage} alt="Crop" className="w-full h-full object-cover rounded-[22px]" />
              ) : (
                <>
                  <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-gray-400 mb-4">
                    <Camera size={32} />
                  </div>
                  <p className="text-sm font-bold text-gray-500">Tap to Take Photo / Upload</p>
                  <p className="text-xs text-gray-400 mt-1">Make sure the leaf is clearly visible.</p>
                </>
              )}
              <input 
                type="file" 
                hidden 
                ref={fileInputRef} 
                accept="image/*" 
                onChange={handleImageUpload}
              />
            </div>

            <button 
              disabled={!selectedImage || loading}
              onClick={handleScan}
              className="w-full bg-emerald-600 text-white p-5 rounded-2xl font-bold shadow-lg shadow-emerald-200 flex items-center justify-center space-x-2 active:scale-95 transition-transform disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Zap size={20} className="text-amber-300 fill-amber-300" />
                  <span>Analyze Crop Health</span>
                </>
              )}
            </button>
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <button 
              onClick={reset}
              className="flex items-center text-sm font-bold text-emerald-600"
            >
              <X size={16} className="mr-1" /> Clear & Rescan
            </button>

            {/* Analysis Summary */}
            <div className="bg-red-50 border border-red-100 p-6 rounded-3xl">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-3 text-red-700">
                  <AlertCircle size={24} />
                  <h3 className="font-bold text-lg">{result.diseaseName}</h3>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  result.severity === 'High' ? 'bg-red-200 text-red-800' : 
                  result.severity === 'Medium' ? 'bg-amber-200 text-amber-800' : 'bg-emerald-200 text-emerald-800'
                }`}>
                  {result.severity} Severity
                </span>
              </div>
              <p className="text-sm text-red-800 font-medium">Detected Pest: <span className="font-bold">{result.pestType}</span></p>
            </div>

            {/* Treatment Modules */}
            <div className="grid grid-cols-1 gap-4">
              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                <div className="flex items-center space-x-2 text-emerald-700">
                  <ShieldCheck size={20} />
                  <h4 className="font-bold">Organic Solutions</h4>
                </div>
                <ul className="space-y-2">
                  {result.organicSolutions.map((sol, i) => (
                    <li key={i} className="text-xs text-gray-600 flex items-start space-x-2">
                      <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-1.5 shrink-0" />
                      <span>{sol}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm space-y-4">
                <div className="flex items-center space-x-2 text-gray-700">
                  <Search size={20} />
                  <h4 className="font-bold">Recommended Pesticides</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {result.recommendedPesticides.map((pest, i) => (
                    <span key={i} className="text-[10px] font-bold bg-gray-100 text-gray-700 px-3 py-1.5 rounded-lg border border-gray-200 uppercase tracking-wider">
                      {pest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Safety */}
            <div className="bg-amber-900 text-white p-6 rounded-3xl space-y-3">
              <h4 className="font-bold flex items-center space-x-2 text-amber-300">
                <AlertCircle size={20} />
                <span>Safety Precautions</span>
              </h4>
              <ul className="space-y-2">
                {result.safetyPrecautions.map((pre, i) => (
                  <li key={i} className="text-xs text-amber-100 flex items-start space-x-2 italic">
                    <span>• {pre}</span>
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
