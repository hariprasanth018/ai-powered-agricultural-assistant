import { useState } from 'react';
import { Dashboard } from './components/Dashboard';
import { CropAdvisory } from './components/CropAdvisory';
import { SoilHealth } from './components/SoilHealth';
import { PestDetection } from './components/PestDetection';
import { VoiceAssistant } from './components/VoiceAssistant';
import { MarketTracker } from './components/MarketTracker';
import { GovSchemes } from './components/GovSchemes';
import { LandingPage } from './components/LandingPage';
import { BottomNav } from './components/BottomNav';
import { CropPlanner } from './components/CropPlanner';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (!isLoggedIn) {
    return <LandingPage onStart={() => setIsLoggedIn(true)} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Dashboard />;
      case 'crops': return <CropAdvisory />;
      case 'planner': return <CropPlanner />;
      case 'soil': return <SoilHealth />;
      case 'pests': return <PestDetection />;
      case 'ask': return <VoiceAssistant />;
      case 'market': return <MarketTracker />;
      case 'schemes': return <GovSchemes />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-emerald-950/20 bg-[url('https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&q=80&w=2000')] bg-cover bg-center bg-no-repeat font-sans selection:bg-emerald-100 selection:text-emerald-900 overflow-x-hidden flex items-center justify-center py-0 lg:py-6">
      <main className="w-full max-w-xl lg:max-w-7xl bg-white/70 backdrop-blur-xl min-h-screen lg:min-h-[85vh] lg:rounded-[32px] relative shadow-2xl lg:grid lg:grid-cols-[280px_1fr] h-screen lg:h-[90vh] overflow-hidden border border-white/20">
        
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex flex-col border-r border-emerald-100/30 p-6 bg-agri-sidebar shrink-0 h-full backdrop-blur-md">
          <div className="flex items-center space-x-3 mb-10">
            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-xl shadow-inner">🌱</div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">AGRI <span className="text-emerald-600 italic">AI</span></h1>
          </div>
          
          <nav className="flex-1 space-y-1 overflow-y-auto pr-2 no-scrollbar">
            {[
              { id: 'home', label: 'Dashboard', icon: '🏠' },
              { id: 'crops', label: 'Crop Advisory', icon: '🌱' },
              { id: 'planner', label: 'Crop Planner', icon: '📆' },
              { id: 'soil', label: 'Soil Health', icon: '🔬' },
              { id: 'pests', label: 'Pest Detection', icon: '🐛' },
              { id: 'ask', label: 'Assistant', icon: '💬' },
              { id: 'market', label: 'Market Prices', icon: '📉' },
              { id: 'schemes', label: 'Govt Schemes', icon: '🏛️' },
            ].map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 p-4 rounded-2xl transition-all ${
                  activeTab === item.id 
                    ? 'bg-emerald-600/90 text-white shadow-lg shadow-emerald-900/10 font-bold backdrop-blur-sm' 
                    : 'text-gray-600 hover:bg-emerald-50/50 hover:text-emerald-700'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className="mt-6 pt-6 border-t border-emerald-100/30">
            <div className="bg-emerald-50/60 backdrop-blur-sm p-4 rounded-2xl">
              <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mb-1">PRO ADVICE</p>
              <p className="text-xs text-emerald-900 font-medium leading-relaxed">Upgrade to Kisan Pro for real-time sensor integration.</p>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <div className="flex-1 h-full overflow-y-auto bg-agri-main relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile Navigation */}
        <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
      </main>
    </div>
  );
}
