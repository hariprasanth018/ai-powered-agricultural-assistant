import { motion } from 'framer-motion';
import { Sprout, Shield, Globe, Zap, ArrowRight, Smartphone, Cpu } from 'lucide-react';

export const LandingPage = ({ onStart }: { onStart: () => void }) => {
  return (
    <div className="min-h-screen bg-agri-landing font-sans overflow-x-hidden">
      {/* Hero Section */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto backdrop-blur-sm">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-xl">🌱</div>
          <span className="text-xl font-bold text-gray-900 tracking-tight uppercase">Agri AI</span>
        </div>
        <button 
          onClick={onStart}
          className="bg-emerald-600 text-white px-6 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-colors"
        >
          Open App
        </button>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-12 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest">
              <Zap size={14} className="fill-emerald-700" />
              <span>Next-Gen Agri-Tech</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] tracking-tight">
              Smart <span className="text-emerald-500">Agri</span> Advisory.
            </h1>
            
            <p className="text-xl text-gray-500 leading-relaxed max-w-lg">
              AGRI AI brings state-of-the-art crop advisory, soil analysis, and pest detection to the fingertips of small and marginal farmers.
            </p>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
              <button 
                onClick={onStart}
                className="bg-emerald-600 text-white px-8 py-5 rounded-3xl font-bold text-lg shadow-xl shadow-emerald-200 flex items-center justify-center space-x-3 group active:scale-95 transition-all"
              >
                <span>Get Started Now</span>
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <div className="flex -space-x-4 items-center pl-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-100 flex items-center justify-center overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 10}`} alt="Farmer" />
                  </div>
                ))}
                <div className="pl-6">
                  <p className="text-xs font-bold text-gray-900">10,000+ Farmers</p>
                  <p className="text-[10px] text-gray-500">Already joined India's #1 Platform</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden shadow-2xl border-8 border-white">
              <img 
                src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80&w=1000" 
                alt="Farming" 
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 to-transparent" />
              
              {/* Floating Card */}
              <motion.div 
                animate={{ y: [0, -20, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute bottom-10 left-10 right-10 bg-white/90 backdrop-blur-md p-6 rounded-3xl shadow-2xl border border-white/50"
              >
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-emerald-500 rounded-2xl flex items-center justify-center text-white">
                    <Cpu size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">AI Recommendation</h4>
                    <p className="text-xs text-gray-500 italic">"Paddy SR-22 recommended for current pH 6.8"</p>
                  </div>
                </div>
              </motion.div>
            </div>
            
            {/* Shapes */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-100 rounded-full -z-10 blur-3xl opacity-50" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-teal-100 rounded-full -z-10 blur-3xl opacity-50" />
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-32">
          <div className="space-y-4 p-8 rounded-3xl bg-white/70 backdrop-blur-md border border-emerald-100/30 shadow-md">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center">
              <Globe size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Multilingual</h3>
            <p className="text-gray-500 leading-relaxed">Available in 12+ regional languages including Hindi, Tamil, Telugu, and Kannada with voice support.</p>
          </div>
          <div className="space-y-4 p-8 rounded-3xl bg-emerald-950/90 backdrop-blur-md text-white shadow-xl shadow-emerald-950/25">
            <div className="w-12 h-12 bg-emerald-500 text-white rounded-2xl flex items-center justify-center">
              <Smartphone size={24} />
            </div>
            <h3 className="text-xl font-bold">Offline Sync</h3>
            <p className="text-emerald-100/70 leading-relaxed">Access critical advisory and weather alerts even in low network areas with our smart offline cache.</p>
          </div>
          <div className="space-y-4 p-8 rounded-3xl bg-white/70 backdrop-blur-md border border-emerald-100/30 shadow-md">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Govt Verified</h3>
            <p className="text-gray-500 leading-relaxed">Integrated with government portals to provide verified schemes, subsidies, and insurance data.</p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-emerald-100/40 py-12 bg-white/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center text-md">🌱</div>
            <span className="font-bold text-gray-900 whitespace-nowrap">AGRI AI v2.0</span>
          </div>
          <p className="text-sm text-gray-500">© 2026 Smart Crop Advisory System. Developed for empowerment.</p>
          <div className="flex space-x-6 text-sm font-medium text-gray-500">
            <a href="#" className="hover:text-emerald-600">Privacy</a>
            <a href="#" className="hover:text-emerald-600">Terms</a>
            <a href="#" className="hover:text-emerald-600">Help</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const ShieldCheck = Shield;
