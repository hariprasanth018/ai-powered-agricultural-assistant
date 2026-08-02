import { motion } from 'framer-motion';
import { BookOpen, Calculator, Landmark, ShieldCheck, HeartPulse, ChevronRight } from 'lucide-react';

const SCHEMES = [
  { 
    title: 'PM-Kisan Samman Nidhi', 
    desc: 'Direct income support of ₹6,000 per year to all landholding farmer families.',
    tag: 'Income Support',
    color: 'emerald'
  },
  { 
    title: 'Kisan Credit Card (KCC)', 
    desc: 'Access to timely credit for agricultural and allied activities @ 4% interest.',
    tag: 'Loan Assistance',
    color: 'blue'
  },
  { 
    title: 'PM Fasal Bima Yojana', 
    desc: 'Crop insurance for farmers against any non-preventable natural risks.',
    tag: 'Insurance',
    color: 'orange'
  },
  { 
    title: 'Paramparagat Krishi Vikas', 
    desc: 'Supporting organic farming clusters and soil health improvement.',
    tag: 'Organic',
    color: 'teal'
  }
];

export const GovSchemes = () => {
  return (
    <div className="p-6 space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Govt Schemes</h1>
        <p className="text-sm text-gray-500">Subsidies and benefits for you.</p>
      </header>

      {/* Calculator Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-5 bg-emerald-600 rounded-3xl text-white shadow-lg space-y-3">
          <Calculator size={24} />
          <div>
            <h3 className="font-bold text-sm">Subsidy Cal</h3>
            <p className="text-[10px] text-emerald-100">Calculate eligibility</p>
          </div>
        </div>
        <div className="p-5 bg-indigo-600 rounded-3xl text-white shadow-lg space-y-3">
          <Landmark size={24} />
          <div>
            <h3 className="font-bold text-sm">Loan Help</h3>
            <p className="text-[10px] text-indigo-100">Check loan offers</p>
          </div>
        </div>
      </div>

      {/* Schemes List */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-800">Popular Schemes</h3>
        {SCHEMES.map((scheme, idx) => (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx}
            className="flex items-center p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-shadow group"
          >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 mr-4 ${
              scheme.color === 'emerald' ? 'bg-emerald-100 text-emerald-600' :
              scheme.color === 'blue' ? 'bg-blue-100 text-blue-600' :
              scheme.color === 'orange' ? 'bg-orange-100 text-orange-600' : 'bg-teal-100 text-teal-600'
            }`}>
              <BookOpen size={24} />
            </div>
            <div className="flex-1">
              <span className="text-[8px] font-bold uppercase tracking-widest text-gray-400 mb-1 block">{scheme.tag}</span>
              <h4 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">{scheme.title}</h4>
              <p className="text-xs text-gray-500 line-clamp-1">{scheme.desc}</p>
            </div>
            <ChevronRight size={16} className="text-gray-300 group-hover:text-emerald-600" />
          </motion.div>
        ))}
      </div>

      {/* Resource Center */}
      <div className="p-6 bg-gray-900 rounded-[40px] text-white">
        <div className="flex items-center space-x-3 mb-4">
          <HeartPulse size={24} className="text-pink-400" />
          <h4 className="font-bold">Farmer Welfare Center</h4>
        </div>
        <p className="text-xs text-gray-400 leading-relaxed mb-6">Access toll-free numbers and digital help centers for grievance redressal and policy updates.</p>
        <button className="w-full bg-white text-gray-900 py-3 rounded-2xl text-xs font-bold uppercase tracking-widest">
          Call Expert Now
        </button>
      </div>
    </div>
  );
};
