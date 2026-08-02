import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BookOpen, 
  Calculator, 
  Landmark, 
  HeartPulse, 
  ChevronRight, 
  X, 
  CheckCircle2, 
  ExternalLink, 
  PhoneCall, 
  Sparkles,
  HelpCircle,
  FileText
} from 'lucide-react';

interface Scheme {
  id: string;
  title: string;
  desc: string;
  fullDetails: string;
  benefits: string[];
  eligibility: string[];
  documents: string[];
  officialUrl: string;
  tag: string;
  color: string;
}

const SCHEMES: Scheme[] = [
  { 
    id: 'pm-kisan',
    title: 'PM-Kisan Samman Nidhi', 
    desc: 'Direct income support of ₹6,000 per year in 3 equal installments to landholding farmers.',
    fullDetails: 'Pradhan Mantri Kisan Samman Nidhi is a Central Sector scheme with 100% funding from Government of India. Under the scheme, income support of 6000/- per year in three equal installments is provided to all land-holding farmer families across the country.',
    benefits: ['₹6,000 per year directly transferred to bank account', '3 equal installments of ₹2,000 every 4 months', 'No intermediaries involved'],
    eligibility: ['All landholding farmers families', 'Valid Aadhaar linked to bank account', 'Cultivable land holding in farmer name'],
    documents: ['Aadhaar Card', 'Land Ownership Records (Khasra/Khatauni)', 'Active Bank Account Details'],
    officialUrl: 'https://pmkisan.gov.in',
    tag: 'Income Support',
    color: 'emerald'
  },
  { 
    id: 'kcc',
    title: 'Kisan Credit Card (KCC)', 
    desc: 'Access to timely credit for agricultural and allied activities @ effective 4% interest rate.',
    fullDetails: 'The Kisan Credit Card scheme aims at providing adequate and timely credit support from the banking system under a single window with flexible and simplified procedure to the farmers for their cultivation and other needs.',
    benefits: ['Credit line up to ₹3 Lakhs at concessional rate', '3% interest subvention for prompt repayment (Effective 4%)', 'No collateral required up to ₹1.60 Lakhs'],
    eligibility: ['Individual/joint borrowers who are owner cultivators', 'Tenant farmers, oral lessees & share croppers', 'SHGs or Joint Liability Groups of farmers'],
    documents: ['Identity Proof (Aadhaar/Voter ID)', 'Address Proof', 'Land documentation / Lease agreement'],
    officialUrl: 'https://myscheme.gov.in',
    tag: 'Loan Assistance',
    color: 'blue'
  },
  { 
    id: 'pmfby',
    title: 'PM Fasal Bima Yojana', 
    desc: 'Comprehensive crop insurance against non-preventable natural risks & yield loss.',
    fullDetails: 'Pradhan Mantri Fasal Bima Yojana (PMFBY) aims at supporting sustainable production in agriculture sector by providing financial support to farmers suffering crop loss/damage arising out of unforeseen events.',
    benefits: ['Very low premium rates (1.5% - 2% for food crops, 5% for commercial)', 'Full insured sum paid against yield losses', 'Post-harvest loss coverage up to 14 days'],
    eligibility: ['All farmers growing notified crops in notified areas', 'Includes sharecroppers and tenant farmers'],
    documents: ['Sowing Certificate issued by Patwari/Village officer', 'Land document / Land possession certificate', 'Aadhaar Card & Bank Passbook'],
    officialUrl: 'https://pmfby.gov.in',
    tag: 'Insurance',
    color: 'orange'
  },
  { 
    id: 'pkvy',
    title: 'Paramparagat Krishi Vikas (PKVY)', 
    desc: 'Supporting organic farming clusters with financial assistance of ₹50,000 per hectare.',
    fullDetails: 'PKVY promotes organic farming through adoption of organic village by cluster approach and PGS (Participatory Guarantee System) certification.',
    benefits: ['Financial assistance of ₹50,000 per hectare for 3 years', '₹31,000/ha provided directly for organic inputs (seeds, bio-fertilizers)', 'Free PGS-India organic certification'],
    eligibility: ['Groups/Clusters of 20 or more farmers holding total 50 acres/ha'],
    documents: ['Farmer ID / Aadhaar', 'Land document proving cluster location', 'Bank account details'],
    officialUrl: 'https://pgsindia-ncof.dac.gov.in',
    tag: 'Organic',
    color: 'teal'
  },
  {
    id: 'smam',
    title: 'Sub-Mission on Agricultural Mechanization',
    desc: '50% to 80% subsidy on purchase of tractors, harvesters, power tillers & farm equipment.',
    fullDetails: 'SMAM increases reach of farm mechanization to small and marginal farmers and to regions where availability of farm power is low.',
    benefits: ['40% to 80% financial subsidy on agricultural machinery', 'Custom Hiring Centers (CHCs) support up to 40% subsidy', 'Direct Benefit Transfer (DBT) into bank account'],
    eligibility: ['Small and marginal farmers, SC/ST, and women farmers given priority', 'Valid land records in registered state'],
    documents: ['Aadhaar Card', 'Land holding documents', 'Bank Passbook copy', 'Quotation of farm machinery'],
    officialUrl: 'https://agrimachinery.nic.in',
    tag: 'Equipment Subsidy',
    color: 'purple'
  },
  {
    id: 'pmksy',
    title: 'PM Krishi Sinchayee Yojana (Per Drop More Crop)',
    desc: 'Up to 55% subsidy on Drip and Sprinkler irrigation systems for water conservation.',
    fullDetails: 'PMKSY focuses on enhancing water use efficiency at farm level through Micro Irrigation (Drip & Sprinkler Systems).',
    benefits: ['55% subsidy for Small & Marginal farmers, 45% for other farmers', 'Increases crop yield by up to 40% while saving 50% water', 'Prevents soil erosion and weed growth'],
    eligibility: ['Farmers owning cultivable land with assured water source', 'Members of cooperative societies and WUA'],
    documents: ['Land ownership document (7/12 extract / Chitta)', 'Water source proof (Borewell / Canal registration)', 'Aadhaar Card'],
    officialUrl: 'https://pmksy.gov.in',
    tag: 'Irrigation',
    color: 'emerald'
  },
  {
    id: 'shc',
    title: 'Soil Health Card Scheme',
    desc: 'Free soil testing & customized fertilizer advice issued every 2 years for optimal crop health.',
    fullDetails: 'Government provides Soil Health Cards to farmers which carries crop-wise recommendations of nutrients and fertilizers required for the individual farms.',
    benefits: ['Free testing of 12 critical soil parameters (N, P, K, S, Zinc, Fe, Cu, Mn, Bo, pH, EC, OC)', 'Customized fertilizer dosage suggestions', 'Prevents over-fertilization cost'],
    eligibility: ['All farmers across India possessing agricultural land'],
    documents: ['Aadhaar Card', 'Farm survey number / Location details'],
    officialUrl: 'https://soilhealth.dac.gov.in',
    tag: 'Soil Health',
    color: 'blue'
  }
];

export const GovSchemes = () => {
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [showSubsidyCalc, setShowSubsidyCalc] = useState(false);
  const [showLoanCalc, setShowLoanCalc] = useState(false);
  const [showHelpModal, setShowHelpModal] = useState(false);

  // Subsidy Calc State
  const [equipmentType, setEquipmentType] = useState('drip');
  const [equipmentCost, setEquipmentCost] = useState<number>(100000);
  const [farmerCategory, setFarmerCategory] = useState('small');

  // Loan Calc State
  const [loanAmount, setLoanAmount] = useState<number>(200000);
  const [loanTenure, setLoanTenure] = useState<number>(12); // months
  const [promptRepayment, setPromptRepayment] = useState(true);

  // Subsidy Calculation Logic
  const getSubsidyPercentage = () => {
    if (equipmentType === 'drip') return farmerCategory === 'small' ? 55 : 45;
    if (equipmentType === 'solar') return 60;
    if (equipmentType === 'machinery') return farmerCategory === 'small' ? 50 : 40;
    if (equipmentType === 'seeds') return 50;
    return 40;
  };

  const subsidyPercent = getSubsidyPercentage();
  const subsidyAmount = Math.round((equipmentCost * subsidyPercent) / 100);
  const netCost = equipmentCost - subsidyAmount;

  // Loan Calculation Logic
  const baseRate = 7; // KCC standard interest rate is 7%
  const subvention = promptRepayment ? 3 : 0; // 3% prompt repayment subvention
  const effectiveRate = baseRate - subvention; // 4% effective
  const totalInterest = Math.round((loanAmount * effectiveRate * (loanTenure / 12)) / 100);
  const monthlyEmi = Math.round((loanAmount + totalInterest) / loanTenure);

  return (
    <div className="p-6 space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-gray-900">Govt Schemes & Benefits</h1>
        <p className="text-sm text-gray-500">Explore financial assistance, crop insurance & subsidies.</p>
      </header>

      {/* Calculator Action Cards */}
      <div className="grid grid-cols-2 gap-4">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setShowSubsidyCalc(true);
          }}
          className="p-5 bg-gradient-to-br from-emerald-600 to-teal-700 rounded-3xl text-white shadow-lg text-left space-y-3 relative overflow-hidden group cursor-pointer"
        >
          <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
            <Calculator size={22} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Subsidy Cal</h3>
            <p className="text-[11px] text-emerald-100 mt-0.5">Calculate government eligibility & savings</p>
          </div>
          <ChevronRight size={18} className="absolute right-4 bottom-5 text-emerald-200 group-hover:translate-x-1 transition-transform" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => {
            setShowLoanCalc(true);
          }}
          className="p-5 bg-gradient-to-br from-indigo-600 to-blue-700 rounded-3xl text-white shadow-lg text-left space-y-3 relative overflow-hidden group cursor-pointer"
        >
          <div className="w-10 h-10 bg-white/20 rounded-2xl flex items-center justify-center">
            <Landmark size={22} className="text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm">KCC Loan Help</h3>
            <p className="text-[11px] text-indigo-100 mt-0.5">Calculate @ 4% effective EMI & interest</p>
          </div>
          <ChevronRight size={18} className="absolute right-4 bottom-5 text-indigo-200 group-hover:translate-x-1 transition-transform" />
        </motion.button>
      </div>

      {/* Schemes List */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-gray-800 text-lg">Central & State Schemes ({SCHEMES.length})</h3>
          <span className="text-xs text-emerald-600 font-medium">Click for details</span>
        </div>

        {SCHEMES.map((scheme, idx) => (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            key={scheme.id}
            onClick={() => setSelectedScheme(scheme)}
            className="flex items-center p-4 bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer group"
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 mr-4 ${
              scheme.color === 'emerald' ? 'bg-emerald-100 text-emerald-600' :
              scheme.color === 'blue' ? 'bg-blue-100 text-blue-600' :
              scheme.color === 'orange' ? 'bg-orange-100 text-orange-600' :
              scheme.color === 'teal' ? 'bg-teal-100 text-teal-600' : 'bg-purple-100 text-purple-600'
            }`}>
              <BookOpen size={22} />
            </div>
            <div className="flex-1 pr-2">
              <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md inline-block mb-1">
                {scheme.tag}
              </span>
              <h4 className="text-sm font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                {scheme.title}
              </h4>
              <p className="text-xs text-gray-500 line-clamp-1 mt-0.5">{scheme.desc}</p>
            </div>
            <ChevronRight size={18} className="text-gray-300 group-hover:text-emerald-600 group-hover:translate-x-1 transition-all shrink-0" />
          </motion.div>
        ))}
      </div>

      {/* Resource Center / Helpline */}
      <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800 rounded-[32px] text-white shadow-xl relative overflow-hidden">
        <div className="flex items-center space-x-3 mb-3">
          <div className="p-2 bg-pink-500/20 text-pink-400 rounded-xl">
            <HeartPulse size={24} />
          </div>
          <div>
            <h4 className="font-bold text-base">Farmer Welfare Helpline</h4>
            <p className="text-xs text-gray-400">Toll-free government agricultural assistance</p>
          </div>
        </div>
        <p className="text-xs text-gray-300 leading-relaxed mb-5">
          Get direct telephonic assistance for scheme applications, crop loss reporting, and expert agricultural advice in your regional language.
        </p>
        <button 
          onClick={() => setShowHelpModal(true)}
          className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white py-3.5 rounded-2xl text-xs font-bold uppercase tracking-widest flex items-center justify-center space-x-2 transition-all cursor-pointer shadow-lg shadow-emerald-900/40"
        >
          <PhoneCall size={16} />
          <span>Call Kisan Toll-Free Expert</span>
        </button>
      </div>

      {/* SCHEME DETAIL MODAL */}
      <AnimatePresence>
        {selectedScheme && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-3xl p-6 max-w-lg w-full max-h-[85vh] overflow-y-auto space-y-5 shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedScheme(null)}
                className="absolute top-5 right-5 p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200 transition-colors"
              >
                <X size={20} />
              </button>

              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-md">
                  {selectedScheme.tag}
                </span>
                <h2 className="text-xl font-bold text-gray-900 mt-2">{selectedScheme.title}</h2>
                <p className="text-xs text-gray-600 mt-2 leading-relaxed">{selectedScheme.fullDetails}</p>
              </div>

              {/* Benefits */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <Sparkles size={14} className="text-amber-500" />
                  <span>Key Benefits</span>
                </h4>
                <ul className="space-y-1.5">
                  {selectedScheme.benefits.map((b, i) => (
                    <li key={i} className="text-xs text-gray-700 flex items-start space-x-2">
                      <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Eligibility */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <HelpCircle size={14} className="text-blue-500" />
                  <span>Eligibility Criteria</span>
                </h4>
                <ul className="space-y-1.5">
                  {selectedScheme.eligibility.map((e, i) => (
                    <li key={i} className="text-xs text-gray-700 flex items-start space-x-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                      <span>{e}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Documents Needed */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <FileText size={14} className="text-purple-500" />
                  <span>Required Documents</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedScheme.documents.map((d, i) => (
                    <span key={i} className="text-[11px] bg-gray-100 text-gray-700 px-2.5 py-1 rounded-lg">
                      📄 {d}
                    </span>
                  ))}
                </div>
              </div>

              {/* Official Link */}
              <div className="pt-3">
                <a
                  href={selectedScheme.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-2xl text-xs font-bold flex items-center justify-center space-x-2 transition-colors shadow-md"
                >
                  <span>Apply on Official Portal</span>
                  <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SUBSIDY CALCULATOR MODAL */}
      <AnimatePresence>
        {showSubsidyCalc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowSubsidyCalc(false)}
                className="absolute top-5 right-5 p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200"
              >
                <X size={20} />
              </button>

              <div className="flex items-center space-x-2">
                <div className="p-2.5 bg-emerald-100 text-emerald-600 rounded-xl">
                  <Calculator size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Govt Subsidy Calculator</h2>
                  <p className="text-xs text-gray-500">Estimate your financial aid</p>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-gray-700 block mb-1">Equipment / Category</label>
                  <select 
                    value={equipmentType} 
                    onChange={(e) => setEquipmentType(e.target.value)}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium"
                  >
                    <option value="drip">Drip / Micro Irrigation (PMKSY - Up to 55%)</option>
                    <option value="solar">Solar Water Pump (KUSUM - 60% Subsidy)</option>
                    <option value="machinery">Tractor / Farm Machinery (SMAM - 50%)</option>
                    <option value="seeds">Certified High-Yield Seeds (50% Subsidy)</option>
                  </select>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Farmer Category</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button 
                      type="button"
                      onClick={() => setFarmerCategory('small')}
                      className={`p-2.5 rounded-xl font-medium border text-center transition-all ${
                        farmerCategory === 'small' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-bold' : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      Small / Marginal (&lt; 2 Ha)
                    </button>
                    <button 
                      type="button"
                      onClick={() => setFarmerCategory('large')}
                      className={`p-2.5 rounded-xl font-medium border text-center transition-all ${
                        farmerCategory === 'large' ? 'bg-emerald-50 border-emerald-500 text-emerald-700 font-bold' : 'border-gray-200 text-gray-600'
                      }`}
                    >
                      Other / Large (&gt; 2 Ha)
                    </button>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-gray-700">Estimated Cost (₹)</label>
                    <span className="font-bold text-emerald-600 text-sm">₹{equipmentCost.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="10000" 
                    max="500000" 
                    step="10000"
                    value={equipmentCost}
                    onChange={(e) => setEquipmentCost(Number(e.target.value))}
                    className="w-full accent-emerald-600 cursor-pointer"
                  />
                </div>

                {/* RESULT BOX */}
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-600">Eligible Govt Subsidy:</span>
                    <span className="font-bold text-emerald-700">{subsidyPercent}%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold border-t border-emerald-200 pt-2">
                    <span className="text-emerald-900">Government Pays:</span>
                    <span className="text-emerald-700 text-base">₹{subsidyAmount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-bold text-gray-800">
                    <span>You Pay Only:</span>
                    <span>₹{netCost.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowSubsidyCalc(false)}
                className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold text-xs cursor-pointer"
              >
                Close Calculator
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* KCC LOAN CALCULATOR MODAL */}
      <AnimatePresence>
        {showLoanCalc && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowLoanCalc(false)}
                className="absolute top-5 right-5 p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200"
              >
                <X size={20} />
              </button>

              <div className="flex items-center space-x-2">
                <div className="p-2.5 bg-indigo-100 text-indigo-600 rounded-xl">
                  <Landmark size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Kisan Credit Card (KCC) Loan Calculator</h2>
                  <p className="text-xs text-gray-500">Government Subvention Rate Check</p>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="font-bold text-gray-700">Required Loan Amount (₹)</label>
                    <span className="font-bold text-indigo-600 text-sm">₹{loanAmount.toLocaleString()}</span>
                  </div>
                  <input 
                    type="range" 
                    min="20000" 
                    max="300000" 
                    step="10000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                    className="w-full accent-indigo-600 cursor-pointer"
                  />
                  <p className="text-[10px] text-gray-400 mt-1">*No collateral needed up to ₹1,60,000</p>
                </div>

                <div>
                  <label className="font-bold text-gray-700 block mb-1">Loan Duration (Months)</label>
                  <select 
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                    className="w-full p-3 bg-gray-50 border border-gray-200 rounded-xl font-medium"
                  >
                    <option value={6}>6 Months (Crop Season)</option>
                    <option value={12}>12 Months (1 Year)</option>
                    <option value={24}>24 Months (2 Years)</option>
                    <option value={36}>36 Months (3 Years)</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2 bg-indigo-50 p-3 rounded-xl border border-indigo-100">
                  <input 
                    type="checkbox"
                    id="promptRepay"
                    checked={promptRepayment}
                    onChange={(e) => setPromptRepayment(e.target.checked)}
                    className="w-4 h-4 accent-indigo-600 rounded cursor-pointer"
                  />
                  <label htmlFor="promptRepay" className="text-xs font-semibold text-indigo-900 cursor-pointer">
                    Prompt Repayment Benefit (Extra 3% Subvention)
                  </label>
                </div>

                {/* CALC SUMMARY */}
                <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-600">Standard Interest Rate:</span>
                    <span className="font-semibold text-gray-700">7.0%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-600">Govt Interest Subvention:</span>
                    <span className="font-bold text-emerald-600">-{subvention}%</span>
                  </div>
                  <div className="flex justify-between items-center text-xs font-bold text-indigo-900 border-t border-indigo-200 pt-2">
                    <span>Effective Interest Rate:</span>
                    <span className="text-indigo-700 text-sm">{effectiveRate}% / year</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-600">Total Interest Payable:</span>
                    <span className="font-bold text-gray-900">₹{totalInterest.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-bold text-indigo-900 border-t border-indigo-200 pt-2">
                    <span>Estimated Monthly EMI:</span>
                    <span className="text-indigo-600 text-base">₹{monthlyEmi.toLocaleString()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowLoanCalc(false)}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold text-xs cursor-pointer"
              >
                Done
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* HELPLINE MODAL */}
      <AnimatePresence>
        {showHelpModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-3xl p-6 max-w-md w-full space-y-5 shadow-2xl relative"
            >
              <button 
                onClick={() => setShowHelpModal(false)}
                className="absolute top-5 right-5 p-2 bg-gray-100 text-gray-500 rounded-full hover:bg-gray-200"
              >
                <X size={20} />
              </button>

              <div className="flex items-center space-x-2">
                <div className="p-2.5 bg-pink-100 text-pink-600 rounded-xl">
                  <PhoneCall size={24} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">Kisan Toll-Free Helplines</h2>
                  <p className="text-xs text-gray-500">Government Support Centers</p>
                </div>
              </div>

              <div className="space-y-3 text-xs">
                <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-2xl flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-emerald-900">Kisan Call Centre (KCC)</h4>
                    <p className="text-[11px] text-emerald-700">6:00 AM to 10:00 PM (All 22 Languages)</p>
                    <p className="font-mono text-sm font-bold text-emerald-800 mt-1">1800-180-1551</p>
                  </div>
                  <a href="tel:18001801551" className="bg-emerald-600 text-white px-3 py-2 rounded-xl font-bold flex items-center space-x-1 shrink-0">
                    <PhoneCall size={14} />
                    <span>Call</span>
                  </a>
                </div>

                <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-2xl flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-blue-900">PM-Kisan Helpline</h4>
                    <p className="text-[11px] text-blue-700">Installment & Beneficiary Status Support</p>
                    <p className="font-mono text-sm font-bold text-blue-800 mt-1">155261 / 011-24300606</p>
                  </div>
                  <a href="tel:155261" className="bg-blue-600 text-white px-3 py-2 rounded-xl font-bold flex items-center space-x-1 shrink-0">
                    <PhoneCall size={14} />
                    <span>Call</span>
                  </a>
                </div>

                <div className="p-3.5 bg-orange-50 border border-orange-200 rounded-2xl flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-orange-900">Crop Insurance (PMFBY)</h4>
                    <p className="text-[11px] text-orange-700">Toll-free Crop Loss Reporting (within 72 hrs)</p>
                    <p className="font-mono text-sm font-bold text-orange-800 mt-1">14447</p>
                  </div>
                  <a href="tel:14447" className="bg-orange-600 text-white px-3 py-2 rounded-xl font-bold flex items-center space-x-1 shrink-0">
                    <PhoneCall size={14} />
                    <span>Call</span>
                  </a>
                </div>
              </div>

              <button
                onClick={() => setShowHelpModal(false)}
                className="w-full bg-gray-900 text-white py-3 rounded-xl font-bold text-xs cursor-pointer"
              >
                Close
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
