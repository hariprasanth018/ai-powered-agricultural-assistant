import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Sprout, Clock, Info, CheckCircle2, ListTodo, Plus, ChevronRight, Sparkles, BookOpen, Trash2, ArrowRight, Layers, AlertCircle } from 'lucide-react';

export interface CropSchedulePlan {
  cropName: string;
  durationDays: number;
  sowingSeason: string;
  methods: {
    soilPrep: string;
    sowing: string;
    irrigation: string;
    harvest: string;
  };
  monthlyGuide: {
    month: string;
    title: string;
    tasks: string[];
  }[];
  dailyTimeline: {
    dayRange: string;
    stage: string;
    action: string;
    fertilizer: string;
    importance: 'High' | 'Medium' | 'Low';
  }[];
}

interface ActiveTrackedSchedule {
  id: string;
  cropName: string;
  startDate: string;
  durationDays: number;
  currentDay: number;
  completedTasks: string[]; // store keys like "day-0" or "month-1-task-0"
  plan: CropSchedulePlan;
}

const PRESET_PLANS: Record<string, CropSchedulePlan> = {
  paddy: {
    cropName: 'Paddy (Rice)',
    durationDays: 120,
    sowingSeason: 'Kharif (June - July)',
    methods: {
      soilPrep: 'Clayey or clay loamy soil with excellent water retaining capacity. Plough the field thoroughly 2-3 times, followed by leveling. Perform wet-tillage (puddling) with standing water (5-10 cm) to reduce percolation loss.',
      sowing: 'Prepare a nursery bed (10% of main field). Sow seeds uniformly. Transplant 21-25 days old seedlings into the puddled main field with 2-3 seedlings per hill spaced 20x15 cm apart at 2-3 cm depth.',
      irrigation: 'Keep standing water of 2-5 cm during early vegetative, tillering, and flowering stages. Drain out water fully 10-15 days before harvesting.',
      harvest: 'Harvest when 90-95% of the panicles turn golden yellow. Grain moisture should be around 20-22%. Cut crops at ground level, dry for 2-3 days, and thresh to separation.'
    },
    monthlyGuide: [
      {
        month: 'Month 1',
        title: 'Nursery Raising & Transplanting',
        tasks: [
          'Treat seeds with Salt solution and Bio-fungicide before sowing on the raised bed.',
          'Prepare puddling in the main field and level the surface.',
          'Apply decomposed organic manure during primary field prep.',
          'Transplant 22-day old seedlings at a shallow depth.'
        ]
      },
      {
        month: 'Month 2',
        title: 'Tillering & Weeding',
        tasks: [
          'Maintain 2-3 cm standing water in the main field.',
          'Apply first dose of eco-friendly Nitrogen/Neem-coated urea (Week 4).',
          'Conduct first hand-weeding or use a Cono-weeder to incorporate weeds into soil.',
          'Monitor leaf color using Leaf Color Charts (LCC).'
        ]
      },
      {
        month: 'Month 3',
        title: 'Panicle Initiation & Flowering',
        tasks: [
          'Ensure continuous irrigation; dryness during this phase causes heavy chaffy grains.',
          'Apply second top-dressing of Potassium to boost seed formation (Week 8).',
          'Deploy pheromone traps to capture Yellow Stem Borer moths.',
          'Spray bio-pesticides if Blast disease symbols appear on leaf blades.'
        ]
      },
      {
        month: 'Month 4',
        title: 'Maturity & Harvesting',
        tasks: [
          'Stop irrigation and completely drain the field 12 days prior to expected harvest.',
          'Watch for golden grain color change across 95% crop volume.',
          'Enact harvesting, bundle stalks, and sun-dry to bring down moisture.',
          'Execute threshing, winnowing, and store in clean gunny bags.'
        ]
      }
    ],
    dailyTimeline: [
      { dayRange: 'Days -5 to 0', stage: 'Pre-Sowing Treatment', action: 'Soak seeds in bio-protectant solution for 12 hours. Set up raised nurseries.', fertilizer: 'Mix compost with soil on beds', importance: 'High' },
      { dayRange: 'Days 1 to 20', stage: 'Nursery Growth', action: 'Keep seedling nursery moist but not flooded. Watch for leaf folder pests.', fertilizer: 'Sprinkle light diluted nitrogen if leaves yellow', importance: 'Medium' },
      { dayRange: 'Days 21 to 25', stage: 'Transplanting', action: 'Gently pull seedlings from nursery without root damage. Plant with optimal horizontal spacing.', fertilizer: 'Apply basal Phosphorus & Potash in puddled field', importance: 'High' },
      { dayRange: 'Days 35 to 50', stage: 'Active Tillering', action: 'Employ Cono-weeder to loosen soil around root columns. Keep water shallow.', fertilizer: 'First top dressing with Nitrogen/Urea', importance: 'High' },
      { dayRange: 'Days 60 to 75', stage: 'Panicle Development', action: 'Keep water depths strictly at 4-5 cm. Inspect stem bases for brown planthoppers.', fertilizer: 'Second top dressing with Potash', importance: 'Medium' },
      { dayRange: 'Days 85 to 95', stage: 'Milky to Dough Phase', action: 'Monitor grain texture. Prevent dynamic stress from unexpected dry spells.', fertilizer: 'None (irrigation focus)', importance: 'Medium' },
      { dayRange: 'Days 105 to 110', stage: 'Grain Ripening', action: 'Gradually release standing water. Keep field accessible for harvesting gears.', fertilizer: 'None', importance: 'Low' },
      { dayRange: 'Days 115 to 120', stage: 'Harvesting', action: 'Reap when grains turn rich yellow. Dry crop stalks to safe milling moisture (14%).', fertilizer: 'None', importance: 'High' }
    ]
  },
  turmeric: {
    cropName: 'Turmeric',
    durationDays: 240,
    sowingSeason: 'Kharif (May - June)',
    methods: {
      soilPrep: 'Rich sandy loam or alluvial soil with good drainage. Form raised beds of 1 meter width, 15-30 cm height, with 50 cm paths between beds. Blend abundant well-rotted farmyard manure (FYM).',
      sowing: 'Select healthy, disease-free seed rhizomes (mother or finger rhizomes) weighing 30-40g each. Plant rhizomes in shallow pits spaced 30x30 cm apart. Cover rhizomes with fine soil, then apply instant leaf mulching to hold moisture.',
      irrigation: 'Turmeric requires regular moisture. Ground irrigation at 7-10 day intervals is typical. Avoid water-logging as rhizomes easily rot in poorly drained water beds.',
      harvest: 'Observe when leaves turn completely yellow and dry up (usually 7-9 months after planting). Dig up rhizomes carefully with spades. Wash them, separate finger and mother rhizomes, boiler-cure, and dry in the sun.'
    },
    monthlyGuide: [
      {
        month: 'Month 1-2',
        title: 'Sowing & Sprouting',
        tasks: [
          'Acquire premium cured finger/mother rhizomes from registered farms.',
          'Prepare high raised beds with deep cross channels to prevent stagnation.',
          'Plant rhizomes 2-3 inches deep with eyes pointing upward.',
          'Apply a thick first mulching with leaves (12-15 tons/hectare) immediately.'
        ]
      },
      {
        month: 'Month 3-4',
        title: 'Mulching & Nutrient Boost',
        tasks: [
          'Execute second leaf-mulching (Week 6) after weeding.',
          'Apply organic compost/manure and lightly till to incorporate.',
          'Check for signs of Shoot Borer caterpillars on soft center-pith stems.',
          'Ensure consistent watering system check-ups.'
        ]
      },
      {
        month: 'Month 5-6',
        title: 'Earthing Up & Weeding',
        tasks: [
          'Do hand weeding carefully to keep soil loose.',
          'Earthing up: pull surrounding soil up to the base of stems to encourage rhizome expanding room.',
          'Monitor leaves for Leaf Spot fungal infections.',
          'Apply third light top fertilizer dressing.'
        ]
      },
      {
        month: 'Month 7-8',
        title: 'Rhizome Sizing & Maturity',
        tasks: [
          'Observe plant height and base thickening.',
          'Maintain balanced soil hydration without flooding.',
          'Prepare boiling and curing materials needed for post-harvest processing.',
          'Cut down irrigation intervals as leaves begin showing senescence.'
        ]
      }
    ],
    dailyTimeline: [
      { dayRange: 'Days -10 to 0', stage: 'Soil Prep & Beds Formulation', action: 'Spread organic manure. Construct 1-meter raised beds to maximize soil looseness.', fertilizer: 'Basal compost/FYM', importance: 'High' },
      { dayRange: 'Days 1 to 5', stage: 'Rhizome Planting', action: 'Plant 40g rhizome tubers. Press down gently. Apply a thick layer of green leaf mulch.', fertilizer: 'None', importance: 'High' },
      { dayRange: 'Days 20 to 30', stage: 'Weeding & Sprouting', action: 'Remove weeds appearing from below mulch cover. Confirm early stem leaves sprouting.', fertilizer: 'None', importance: 'Medium' },
      { dayRange: 'Days 40 to 45', stage: 'Second Mulch & Feed', action: 'Lay fresh green mulch leaves to replenish beds. Prevents harsh soil baking under sun.', fertilizer: 'Apply organic neem cake and potassium', importance: 'High' },
      { dayRange: 'Days 80 to 90', stage: 'Earthing Up Phase', action: 'Pile soil from sides onto the raised bed root structures to shelter bulk fingers.', fertilizer: 'Apply organic fertilizers', importance: 'High' },
      { dayRange: 'Days 120 to 140', stage: 'Mid-Season Care', action: 'Watch for stem yellowing. Check rootzones for Root Grub pests.', fertilizer: 'Optional foliar potash spray', importance: 'Medium' },
      { dayRange: 'Days 200 to 220', stage: 'Pre-harvest Drying', action: 'Reduce watering intervals to allow natural drying of foliage.', fertilizer: 'None', importance: 'Medium' },
      { dayRange: 'Days 230 to 240', stage: 'Harvesting & Curing', action: 'Dig out rhizome clumps with utmost care. Clean dirt, boil within 2-3 days.', fertilizer: 'None', importance: 'High' }
    ]
  },
  tomato: {
    cropName: 'Tomato',
    durationDays: 105,
    sowingSeason: 'Year-round (Best: Oct-Nov)',
    methods: {
      soilPrep: 'Sandy loam with well-composted organic matter and soil pH 6.0-7.0. Till the soil 3-4 times to a fine tilth. Incorporate well-rotted farmyard manure (FYM) or vermicompost.',
      sowing: 'Raise seedlings in seedling trays using cocopeat or on nursery beds. Transplant 25-30 days old seedlings (having 4-5 true leaves) into ridges or flat beds with a spacing of 60x45 cm.',
      irrigation: 'Drip irrigation is highly recommended. Maintain uniform moisture. Alternating dry and wet spells causes blossom-end rot and cracking of the fruit skin.',
      harvest: 'For long-distance market transit, harvest at the "breaker" stage (slight pink/orange tint). For local consumption, harvest when fruits turn mature red. Pick fruits in early mornings.'
    },
    monthlyGuide: [
      {
        month: 'Month 1',
        title: 'Nursery & Early Growth',
        tasks: [
          'Sow seeds in seedling trays inside sheltered greenhouse/covers.',
          'Water trays with fine mist nozzles.',
          'Transplant healthy seedlings to main ridges after 4 weeks.',
          'Install micro-drip emitters near plant rows.'
        ]
      },
      {
        month: 'Month 2',
        title: 'Staking & Flowering',
        tasks: [
          'Erect wooden or bamboo stakes (Week 6) to keep vines off the ground.',
          'Prune non-fruiting lower side branches (suckers) to improve airflow.',
          'Observe beautiful yellow blossoms forming.',
          'Treat with calcium-nutrient sprays to prevent blossom end rot.'
        ]
      },
      {
        month: 'Month 3',
        title: 'Fruit Setting & Harvesting',
        tasks: [
          'Tie growing main stems securely to the trellis yarn.',
          'Inspect fruits daily for Fruit Borer or Leafminer tunnels.',
          'Spray diluted Neem-oil emulsion for eco-friendly pest relief.',
          'Begin early morning picks of breaker/red tomatoes.'
        ]
      }
    ],
    dailyTimeline: [
      { dayRange: 'Days 1 to 25', stage: 'Nursery Phase', action: 'Nurture seedlings in coco-peat. Expose seedlings to daylight progressively.', fertilizer: 'Diluted seaweed extract', importance: 'Medium' },
      { dayRange: 'Days 26 to 30', stage: 'Transplanting', action: 'Transplant seedlings in late afternoon to reduce transport shock. Irrigate immediately.', fertilizer: 'Basal Nitrogen-Phosphorus-Potassium mix', importance: 'High' },
      { dayRange: 'Days 40 to 45', stage: 'Staking & Training', action: 'Stake plants with sturdy sticks. Tie stems. Remove excessive ground suckers.', fertilizer: 'First top-dressing with vermicompost', importance: 'High' },
      { dayRange: 'Days 55 to 60', stage: 'Active Flowering', action: 'Ensure uninterrupted drip irrigation. Guard against sudden leaf blight lesions.', fertilizer: 'Calcium nitrate foliar spray', importance: 'High' },
      { dayRange: 'Days 75 to 80', stage: 'Fruit Growing', action: 'Inspect tomato skins. Ensure fruits do not sit on damp muddy areas.', fertilizer: 'Potash-focused organic crop nutrients', importance: 'Medium' },
      { dayRange: 'Days 90 to 105', stage: 'Harvesting', action: 'Pick fruits at desired color breaker level twice a week using swift pruning shears.', fertilizer: 'None', importance: 'High' }
    ]
  }
};

export const CropPlanner = () => {
  const [activeSubTab, setActiveSubTab] = useState<'presets' | 'active' | 'ai-generator'>('presets');
  const [selectedPresetKey, setSelectedPresetKey] = useState<string>('paddy');
  const [activePlan, setActivePlan] = useState<CropSchedulePlan>(PRESET_PLANS.paddy);

  // Active schedules tracking
  const [mySchedules, setMySchedules] = useState<ActiveTrackedSchedule[]>([]);
  const [activeTrackedId, setActiveTrackedId] = useState<string | null>(null);

  // AI Generator form inputs
  const [aiCropName, setAiCropName] = useState('');
  const [aiSowingDate, setAiSowingDate] = useState('');
  const [aiFarmingMethod, setAiFarmingMethod] = useState('Organic');
  const [aiSoilType, setAiSoilType] = useState('Loamy');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [generatedPlan, setGeneratedPlan] = useState<CropSchedulePlan | null>(null);

  // Load from localstorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('agri_ai_crop_schedules');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as ActiveTrackedSchedule[];
        setMySchedules(parsed);
        if (parsed.length > 0) {
          setActiveTrackedId(parsed[0].id);
        }
      } catch (e) {
        console.error("Failed to parse saved schedules", e);
      }
    }
  }, []);

  // Save to localstorage helper
  const saveSchedules = (updated: ActiveTrackedSchedule[]) => {
    setMySchedules(updated);
    localStorage.setItem('agri_ai_crop_schedules', JSON.stringify(updated));
  };

  const handleSelectPreset = (key: string) => {
    setSelectedPresetKey(key);
    setActivePlan(PRESET_PLANS[key]);
  };

  const handleStartTracking = (planToTrack: CropSchedulePlan) => {
    const todayStr = new Date().toISOString().split('T')[0];
    const newSchedule: ActiveTrackedSchedule = {
      id: `${planToTrack.cropName.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
      cropName: planToTrack.cropName,
      startDate: todayStr,
      durationDays: planToTrack.durationDays,
      currentDay: 1, // Start on Day 1
      completedTasks: [],
      plan: planToTrack
    };

    const updated = [...mySchedules, newSchedule];
    saveSchedules(updated);
    setActiveTrackedId(newSchedule.id);
    setActiveSubTab('active');
  };

  const handleDeleteSchedule = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = mySchedules.filter(s => s.id !== id);
    saveSchedules(updated);
    if (activeTrackedId === id) {
      setActiveTrackedId(updated.length > 0 ? updated[0].id : null);
    }
  };

  const handleToggleTask = (scheduleId: string, taskId: string) => {
    const updated = mySchedules.map(sched => {
      if (sched.id === scheduleId) {
        const completed = sched.completedTasks.includes(taskId)
          ? sched.completedTasks.filter(id => id !== taskId)
          : [...sched.completedTasks, taskId];
        return { ...sched, completedTasks: completed };
      }
      return sched;
    });
    saveSchedules(updated);
  };

  const handleIncrementDay = (scheduleId: string, amount: number) => {
    const updated = mySchedules.map(sched => {
      if (sched.id === scheduleId) {
        const nextDay = Math.min(sched.durationDays, Math.max(1, sched.currentDay + amount));
        return { ...sched, currentDay: nextDay };
      }
      return sched;
    });
    saveSchedules(updated);
  };

  // Generate with Gemini AI
  const handleGenerateAIPlan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiCropName.trim()) {
      setAiError('Please enter a crop name');
      return;
    }
    setAiLoading(true);
    setAiError(null);
    setGeneratedPlan(null);

    try {
      const response = await fetch('/api/ai/crop-scheduler', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cropName: aiCropName,
          sowingDate: aiSowingDate,
          farmingMethod: aiFarmingMethod,
          soilType: aiSoilType
        })
      });

      if (!response.ok) {
        throw new Error('Failed to generate plan. Please try again.');
      }

      const plan: CropSchedulePlan = await response.json();
      setGeneratedPlan(plan);
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'An error occurred while generating the plan');
    } finally {
      setAiLoading(false);
    }
  };

  const currentTrackedSchedule = mySchedules.find(s => s.id === activeTrackedId);

  return (
    <div className="p-4 md:p-6 space-y-6 pb-24">
      {/* Page Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2 uppercase">
            🌱 Crop Planner & scheduler
          </h1>
          <p className="text-sm text-gray-500">
            Day-wise and month-wise cultivation logs with dynamic progress trackers.
          </p>
        </div>

        {/* Action Header tabs */}
        <div className="flex bg-emerald-100/50 p-1 rounded-xl w-full md:w-auto border border-emerald-100/40">
          <button
            id="tab-planner-presets"
            onClick={() => setActiveSubTab('presets')}
            className={`flex-1 md:flex-none py-2 px-3 text-xs font-bold rounded-lg transition-all ${
              activeSubTab === 'presets' ? 'bg-emerald-600 text-white shadow' : 'text-emerald-800'
            }`}
          >
            Crop Presets
          </button>
          <button
            id="tab-planner-active"
            onClick={() => setActiveSubTab('active')}
            className={`flex-1 md:flex-none py-2 px-3 text-xs font-bold rounded-lg transition-all relative ${
              activeSubTab === 'active' ? 'bg-emerald-600 text-white shadow' : 'text-emerald-800'
            }`}
          >
            My Active Logs
            {mySchedules.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white font-extrabold text-[9px] w-4 h-4 rounded-full flex items-center justify-center">
                {mySchedules.length}
              </span>
            )}
          </button>
          <button
            id="tab-planner-generator"
            onClick={() => {
              setActiveSubTab('ai-generator');
              setGeneratedPlan(null);
            }}
            className={`flex-1 md:flex-none py-2 px-3 text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
              activeSubTab === 'ai-generator' ? 'bg-emerald-600 text-white shadow' : 'text-emerald-800'
            }`}
          >
            <Sparkles size={12} className="text-amber-500 animate-pulse" /> AI Generator
          </button>
        </div>
      </header>

      {/* Main interactive area */}
      <AnimatePresence mode="wait">
        {/* SUBTAB 1: PRESETS */}
        {activeSubTab === 'presets' && (
          <motion.div
            key="presets"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6"
          >
            {/* Left Box: Choose preset */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-emerald-950 uppercase tracking-widest">Select Crop Template</h3>
              <div className="space-y-3">
                {Object.keys(PRESET_PLANS).map((key) => {
                  const preset = PRESET_PLANS[key];
                  const isSelected = selectedPresetKey === key;
                  return (
                    <button
                      id={`btn-preset-${key}`}
                      key={key}
                      onClick={() => handleSelectPreset(key)}
                      className={`w-full text-left p-4 rounded-2xl border transition-all relative overflow-hidden flex items-center justify-between ${
                        isSelected 
                          ? 'bg-emerald-900 border-emerald-900 text-white shadow-xl shadow-emerald-900/10' 
                          : 'bg-white border-emerald-100/30 text-gray-800 hover:bg-emerald-50/50'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isSelected ? 'bg-emerald-800 text-white' : 'bg-emerald-100 text-emerald-600'}`}>
                          <Sprout size={18} />
                        </div>
                        <div>
                          <p className={`font-bold text-sm ${isSelected ? 'text-white' : 'text-gray-900'}`}>{preset.cropName}</p>
                          <p className={`text-xs ${isSelected ? 'text-emerald-200' : 'text-gray-500'}`}>{preset.durationDays} Days Duration</p>
                        </div>
                      </div>
                      <ChevronRight size={18} className={isSelected ? 'text-emerald-300' : 'text-gray-400'} />
                    </button>
                  );
                })}
              </div>

              {/* Box Info */}
              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100/30 flex gap-3">
                <Info size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-900 space-y-1">
                  <p className="font-bold">What is a Crop Schedule?</p>
                  <p className="leading-relaxed text-emerald-800">
                    Schedules detail proper intervals for bed preparation, sowing, targeted water delivery, correct eco-friendly fertilization, and specific visual checks for harvesting.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Box: Cultivation Guide Details */}
            <div className="space-y-6">
              {/* Main plan view card */}
              <div className="bg-white rounded-3xl p-6 border border-emerald-100/30 shadow-sm space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-xl">
                      📅
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{activePlan.cropName}</h4>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
                        <span className="font-medium">Best Sowing Season:</span>
                        <span className="font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">{activePlan.sowingSeason}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    id="btn-track-preset"
                    onClick={() => handleStartTracking(activePlan)}
                    className="w-full sm:w-auto px-5 py-3 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-200 hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-2"
                  >
                    <Plus size={16} /> Track Sowing Log
                  </button>
                </div>

                {/* Grow Methods */}
                <div>
                  <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                    <BookOpen size={14} className="text-emerald-500" /> Grow & Harvest Methods
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/20 space-y-1">
                      <p className="font-extrabold text-[10px] text-emerald-800 uppercase tracking-wide">1. Soil Preparation</p>
                      <p className="text-xs text-gray-700 leading-relaxed">{activePlan.methods.soilPrep}</p>
                    </div>
                    <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/20 space-y-1">
                      <p className="font-extrabold text-[10px] text-emerald-800 uppercase tracking-wide">2. Sowing Technique</p>
                      <p className="text-xs text-gray-700 leading-relaxed">{activePlan.methods.sowing}</p>
                    </div>
                    <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/20 space-y-1">
                      <p className="font-extrabold text-[10px] text-emerald-800 uppercase tracking-wide">3. Water & Care</p>
                      <p className="text-xs text-gray-700 leading-relaxed">{activePlan.methods.irrigation}</p>
                    </div>
                    <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100/20 space-y-1">
                      <p className="font-extrabold text-[10px] text-amber-800 uppercase tracking-wide">4. Harvesting Indications</p>
                      <p className="text-xs text-gray-700 leading-relaxed">{activePlan.methods.harvest}</p>
                    </div>
                  </div>
                </div>

                {/* Tab switch for Month wise vs Day wise */}
                <div className="space-y-4 pt-4 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                      <Layers size={14} className="text-emerald-500" /> Complete Schedule Timelines
                    </h4>
                  </div>

                  {/* Month wise guide list */}
                  <div className="space-y-3">
                    <p className="text-xs font-bold text-gray-600">Month-by-Month Stages:</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {activePlan.monthlyGuide.map((g, idx) => (
                        <div key={idx} className="p-4 rounded-2xl border border-gray-100 bg-white shadow-sm space-y-2">
                          <div className="flex justify-between items-center pb-2 border-b border-gray-50">
                            <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">{g.month}</span>
                          </div>
                          <p className="font-bold text-xs text-gray-950">{g.title}</p>
                          <ul className="space-y-1.5 pt-1">
                            {g.tasks.map((task, tIdx) => (
                              <li key={tIdx} className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed">
                                <span className="text-emerald-500 mt-0.5">✦</span>
                                <span>{task}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Day wise timeline list */}
                  <div className="space-y-3 pt-4">
                    <p className="text-xs font-bold text-gray-600">Detailed Day-Wise Actions:</p>
                    <div className="relative border-l border-emerald-100 pl-4 ml-2 space-y-6">
                      {activePlan.dailyTimeline.map((item, idx) => (
                        <div key={idx} className="relative">
                          {/* Dot marker */}
                          <div className="absolute -left-[21px] top-1.5 w-3.5 h-3.5 rounded-full bg-emerald-600 border-2 border-white shadow" />
                          
                          <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-emerald-800">{item.dayRange}</span>
                              <span className="text-[10px] font-bold text-gray-500 bg-gray-200/65 px-2 py-0.5 rounded">
                                {item.stage}
                              </span>
                              <span className={`text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded-md ${
                                item.importance === 'High' 
                                  ? 'bg-red-50 text-red-700 border border-red-100' 
                                  : item.importance === 'Medium' 
                                    ? 'bg-amber-50 text-amber-700 border border-amber-100' 
                                    : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                              }`}>
                                {item.importance} Priority
                              </span>
                            </div>
                            <div className="text-xs space-y-1 text-gray-700 leading-relaxed">
                              <p className="font-semibold">{item.action}</p>
                              {item.fertilizer && (
                                <p className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-1 rounded inline-block mt-1 font-medium">
                                  🧪 <span className="font-bold">Recommendation:</span> {item.fertilizer}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        )}

        {/* SUBTAB 2: ACTIVE SCHEDULES */}
        {activeSubTab === 'active' && (
          <motion.div
            key="active"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6"
          >
            {/* Left Column: Tracked schedules list */}
            <div className="space-y-4">
              <h3 className="text-sm font-extrabold text-emerald-950 uppercase tracking-widest">Active Crop Sowing Logs</h3>
              
              {mySchedules.length === 0 ? (
                <div className="p-8 text-center bg-white/60 backdrop-blur-md rounded-3xl border border-dashed border-emerald-200 flex flex-col items-center justify-center space-y-3">
                  <span className="text-4xl">📆</span>
                  <div className="space-y-1">
                    <p className="font-bold text-gray-900 text-sm">No Active Schedules</p>
                    <p className="text-xs text-gray-500 max-w-xs mx-auto">
                      Go to "Crop Presets" or use the "AI Generator" to start tracking detailed sowing days and logs!
                    </p>
                  </div>
                  <button
                    id="btn-switch-presets-empty"
                    onClick={() => setActiveSubTab('presets')}
                    className="px-4 py-2 bg-emerald-600 text-white font-bold text-xs rounded-xl hover:bg-emerald-700 transition"
                  >
                    Browse Presets
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {mySchedules.map((sched) => {
                    const progressPercent = Math.round((sched.currentDay / sched.durationDays) * 105); // cap or adjust
                    const isActive = activeTrackedId === sched.id;
                    
                    return (
                      <div
                        id={`card-sched-${sched.id}`}
                        key={sched.id}
                        onClick={() => setActiveTrackedId(sched.id)}
                        className={`w-full text-left p-4 rounded-3xl border transition-all cursor-pointer relative overflow-hidden ${
                          isActive 
                            ? 'bg-emerald-900 border-emerald-900 text-white shadow-xl shadow-emerald-900/10' 
                            : 'bg-white border-emerald-100/30 text-gray-800 hover:bg-emerald-50/50'
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${isActive ? 'bg-emerald-800' : 'bg-emerald-100 text-emerald-600'}`}>
                              🌱
                            </div>
                            <div>
                              <p className="font-bold text-sm leading-tight">{sched.cropName}</p>
                              <p className={`text-[11px] mt-0.5 ${isActive ? 'text-emerald-200' : 'text-gray-500'}`}>
                                Started: {new Date(sched.startDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                              </p>
                            </div>
                          </div>
                          
                          <button
                            id={`btn-delete-${sched.id}`}
                            onClick={(e) => handleDeleteSchedule(sched.id, e)}
                            className={`p-1.5 rounded-lg hover:bg-red-50 hover:text-red-600 transition ${isActive ? 'text-emerald-300' : 'text-gray-400'}`}
                            title="Delete Log"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>

                        {/* Progress Bar info */}
                        <div className="mt-4 space-y-1.5">
                          <div className="flex justify-between items-center text-[11px]">
                            <span>Day <strong className="text-sm font-bold">{sched.currentDay}</strong> of {sched.durationDays}</span>
                            <span className="font-extrabold">{Math.floor((sched.currentDay / sched.durationDays) * 100)}%</span>
                          </div>
                          <div className="w-full bg-gray-200/50 rounded-full h-1.5 overflow-hidden">
                            <div
                              className="bg-emerald-500 h-1.5 rounded-full transition-all duration-300"
                              style={{ width: `${Math.min(100, (sched.currentDay / sched.durationDays) * 100)}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Right Column: Tracking Progress and Day Actions Checklist */}
            <div className="space-y-6">
              {currentTrackedSchedule ? (
                <div className="bg-white rounded-3xl p-6 border border-emerald-100/30 shadow-sm space-y-6">
                  
                  {/* Detailed Interactive Day controls */}
                  <div className="pb-4 border-b border-gray-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                      <h4 className="font-bold text-lg text-gray-900">{currentTrackedSchedule.cropName} Track Log</h4>
                      <p className="text-xs text-gray-500">
                        Adjust current day tracker below to see matching schedules.
                      </p>
                    </div>

                    <div className="flex items-center gap-2 bg-emerald-50 p-1.5 rounded-xl border border-emerald-100/40 w-full sm:w-auto justify-between">
                      <button
                        id="btn-prev-day"
                        onClick={() => handleIncrementDay(currentTrackedSchedule.id, -1)}
                        className="p-2 py-1 bg-white text-emerald-800 rounded-lg text-xs font-bold shadow hover:bg-gray-50 shrink-0"
                      >
                        - Day
                      </button>
                      <span className="text-xs font-bold text-emerald-950 px-3 py-1">
                        Active Day: <span className="text-sm text-emerald-600 font-extrabold">{currentTrackedSchedule.currentDay}</span>
                      </span>
                      <button
                        id="btn-next-day"
                        onClick={() => handleIncrementDay(currentTrackedSchedule.id, 1)}
                        className="p-2 py-1 bg-white text-emerald-800 rounded-lg text-xs font-bold shadow hover:bg-gray-50 shrink-0"
                      >
                        + Day
                      </button>
                    </div>
                  </div>

                  {/* Find tasks corresponding to Current Sowing Day */}
                  {(() => {
                    const currentDay = currentTrackedSchedule.currentDay;
                    // Find active daily timeline items
                    const matchingAction = currentTrackedSchedule.plan.dailyTimeline.find(item => {
                      const range = item.dayRange.toLowerCase();
                      if (range.includes('to')) {
                        const [start, end] = range.replace('days', '').trim().split('to').map(v => parseInt(v.trim()));
                        return currentDay >= start && currentDay <= end;
                      } else if (range.includes('-')) {
                        const [start, end] = range.replace('days', '').trim().split('-').map(v => parseInt(v.trim()));
                        return currentDay >= start && currentDay <= end;
                      } else {
                        const dayVal = parseInt(range.replace('days', '').replace('day', '').trim());
                        return currentDay === dayVal;
                      }
                    });

                    // If no single match, locate nearest range
                    const currentMonth = Math.ceil(currentDay / 30);
                    const matchingMonthGuide = currentTrackedSchedule.plan.monthlyGuide[Math.min(currentTrackedSchedule.plan.monthlyGuide.length - 1, currentMonth - 1)];

                    return (
                      <div className="space-y-5">
                        
                        {/* Current Status Box */}
                        <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/30 space-y-2">
                          <p className="font-extrabold text-[10px] text-emerald-800 uppercase tracking-widest flex items-center gap-1">
                            <Clock size={12} /> Today's Physiological Phase (Day {currentDay})
                          </p>
                          {matchingAction ? (
                            <div className="space-y-1">
                              <div className="flex justify-between items-center">
                                <h5 className="font-extrabold text-sm text-gray-900">{matchingAction.stage}</h5>
                                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full ${
                                  matchingAction.importance === 'High' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'
                                }`}>
                                  {matchingAction.importance} Priority
                                </span>
                              </div>
                              <p className="text-xs text-gray-700 leading-relaxed">{matchingAction.action}</p>
                              {matchingAction.fertilizer && (
                                <p className="text-xs text-emerald-800 bg-white p-2 rounded-xl mt-2 border border-emerald-100/20 font-medium">
                                  🧪 <strong className="font-bold">Fertilization Routine:</strong> {matchingAction.fertilizer}
                                </p>
                              )}
                            </div>
                          ) : (
                            <div>
                              <p className="font-bold text-xs text-gray-800">Vegetative Growth Stage</p>
                              <p className="text-xs text-gray-600">Keep up regular weeding and watering according to the month overview.</p>
                            </div>
                          )}
                        </div>

                        {/* Interactive Task list Checklist */}
                        <div className="space-y-3">
                          <p className="text-xs font-extrabold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                            <ListTodo size={14} className="text-emerald-500" /> Checklist for {matchingMonthGuide?.month || "This Stage"}
                          </p>
                          <p className="text-[11px] text-gray-400 font-medium">
                            Complete daily procedures and tap to check off:
                          </p>

                          {matchingMonthGuide ? (
                            <div className="space-y-2">
                              {matchingMonthGuide.tasks.map((task, tIdx) => {
                                const taskKey = `${matchingMonthGuide.month}-task-${tIdx}`;
                                const isCompleted = currentTrackedSchedule.completedTasks.includes(taskKey);
                                return (
                                  <div
                                    id={`task-${schedIdAndTaskIdx(currentTrackedSchedule.id, taskKey)}`}
                                    key={tIdx}
                                    onClick={() => handleToggleTask(currentTrackedSchedule.id, taskKey)}
                                    className={`p-3 rounded-2xl border flex items-start gap-3 transition-all cursor-pointer ${
                                      isCompleted 
                                        ? 'bg-emerald-50/40 border-emerald-100/50 text-gray-400 line-through' 
                                        : 'bg-white border-gray-100 text-gray-800 hover:bg-gray-50/60'
                                    }`}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={isCompleted}
                                      readOnly
                                      className="mt-0.5 accent-emerald-600 rounded"
                                    />
                                    <span className="text-xs leading-relaxed font-medium">{task}</span>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <p className="text-xs text-gray-500 italic">No checklist configured for this month range.</p>
                          )}
                        </div>

                        {/* Summary of full grow details */}
                        <div className="pt-4 border-t border-gray-100 space-y-3">
                          <p className="text-xs font-extrabold text-gray-400 uppercase tracking-widest flex items-center gap-1">
                            📕 Quick Method References
                          </p>
                          <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 space-y-2">
                            <div>
                              <p className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider">Water Intervals:</p>
                              <p className="text-xs text-gray-700 font-medium leading-relaxed">{currentTrackedSchedule.plan.methods.irrigation}</p>
                            </div>
                            <div className="pt-2 border-t border-gray-100">
                              <p className="text-[10px] font-extrabold text-gray-500 uppercase tracking-wider">Harvest indicators:</p>
                              <p className="text-xs text-gray-700 font-medium leading-relaxed">{currentTrackedSchedule.plan.methods.harvest}</p>
                            </div>
                          </div>
                        </div>

                      </div>
                    );
                  })()}

                </div>
              ) : (
                <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 border border-gray-100 text-center text-gray-500 text-xs">
                  Select a live sowing schedule track on the left to see action lists, checkmark tasks, and adjust dates!
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* SUBTAB 3: AI GENERATOR */}
        {activeSubTab === 'ai-generator' && (
          <motion.div
            key="ai-generator"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Input card */}
            <div className="bg-white rounded-3xl p-6 border border-emerald-100/30 shadow-sm space-y-4">
              <div className="flex items-center gap-2">
                <Sparkles size={20} className="text-amber-500 animate-pulse" />
                <h3 className="font-extrabold text-gray-900 text-base">Personalized AI Crop Plan Generator</h3>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Generate month-wise and day-wise scheduling for any localized crop (e.g. Ginger, Wheat, Groundnut, Tapioca). AGRI AI will calculate standard timelines, irrigation advice, and weeding recommendations.
              </p>

              <form onSubmit={handleGenerateAIPlan} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Crop Name</label>
                    <input
                      id="ai-input-cropname"
                      type="text"
                      className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      placeholder="e.g. Groundnut, Mustard, Red Gram, Ginger"
                      value={aiCropName}
                      onChange={e => setAiCropName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Estimated Sowing Date</label>
                    <input
                      id="ai-input-sowingdate"
                      type="date"
                      className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      value={aiSowingDate}
                      onChange={e => setAiSowingDate(e.target.value)}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Farming Method</label>
                    <select
                      id="ai-select-method"
                      className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      value={aiFarmingMethod}
                      onChange={e => setAiFarmingMethod(e.target.value)}
                    >
                      <option>Organic Farming</option>
                      <option>Conventional Farming</option>
                      <option>ZBNF (Zero Budget Natural Farming)</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Local Soil Type</label>
                    <select
                      id="ai-select-soil"
                      className="w-full p-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                      value={aiSoilType}
                      onChange={e => setAiSoilType(e.target.value)}
                    >
                      <option>Loamy</option>
                      <option>Clayey</option>
                      <option>Sandy</option>
                      <option>Alluvial</option>
                      <option>Black Soil</option>
                    </select>
                  </div>
                </div>

                {aiError && (
                  <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2 border border-red-100">
                    <AlertCircle size={16} className="shrink-0" />
                    <span>{aiError}</span>
                  </div>
                )}

                <button
                  id="btn-ai-generate-submit"
                  type="submit"
                  disabled={aiLoading}
                  className="w-full py-4 bg-emerald-600 text-white font-bold text-sm rounded-2xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {aiLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Generating Custom Crop Guidelines...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles size={16} className="text-amber-300 animate-pulse" />
                      <span>Create Personalized Crop Plan</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* AI result display */}
            <AnimatePresence>
              {generatedPlan && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-3xl p-6 border border-emerald-100/30 shadow-md space-y-6"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-100">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-xl">
                        ✨
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-gray-900">{generatedPlan.cropName} AGRI AI Plan</h4>
                        <div className="flex items-center gap-2 text-xs text-emerald-700 mt-0.5">
                          <span className="font-medium">Calculated Duration:</span>
                          <strong className="bg-emerald-50 px-2 py-0.5 rounded-md">{generatedPlan.durationDays} Days Guide</strong>
                        </div>
                      </div>
                    </div>

                    <button
                      id="btn-track-generated"
                      onClick={() => handleStartTracking(generatedPlan)}
                      className="px-5 py-3 bg-emerald-600 text-white font-bold text-xs rounded-xl shadow-md hover:bg-emerald-700 active:scale-95 transition-all flex items-center justify-center gap-2"
                    >
                      <Plus size={16} /> Track generated Log
                    </button>
                  </div>

                  {/* Grow and Harvest methods */}
                  <div>
                    <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1">
                      🔬 Cultivation Methods Summary
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/20 space-y-1">
                        <p className="font-extrabold text-[10px] text-emerald-800 uppercase tracking-wide">Soil Prep</p>
                        <p className="text-xs text-gray-600 leading-relaxed">{generatedPlan.methods.soilPrep}</p>
                      </div>
                      <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/20 space-y-1">
                        <p className="font-extrabold text-[10px] text-emerald-800 uppercase tracking-wide">Sowing</p>
                        <p className="text-xs text-gray-600 leading-relaxed">{generatedPlan.methods.sowing}</p>
                      </div>
                      <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/20 space-y-1">
                        <p className="font-extrabold text-[10px] text-emerald-800 uppercase tracking-wide">Watering & Care</p>
                        <p className="text-xs text-gray-600 leading-relaxed">{generatedPlan.methods.irrigation}</p>
                      </div>
                      <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100/20 space-y-1">
                        <p className="font-extrabold text-[10px] text-amber-800 uppercase tracking-wide">Harvesting Indications</p>
                        <p className="text-xs text-gray-600 leading-relaxed">{generatedPlan.methods.harvest}</p>
                      </div>
                    </div>
                  </div>

                  {/* Monthly guides */}
                  <div>
                    <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest mb-3">
                      📅 Month-wise Milestone Actions
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {generatedPlan.monthlyGuide.map((g, idx) => (
                        <div key={idx} className="p-4 rounded-2xl border border-gray-100 bg-white shadow-sm space-y-2">
                          <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-2.5 py-0.5 rounded-full">{g.month}</span>
                          <p className="font-bold text-xs text-gray-900">{g.title}</p>
                          <ul className="space-y-1.5">
                            {g.tasks.map((t, tIdx) => (
                              <li key={tIdx} className="flex items-start gap-2 text-xs text-gray-600 leading-relaxed">
                                <span className="text-emerald-500 mt-0.5">✦</span>
                                <span>{t}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Day range guidelines timeline */}
                  <div className="space-y-4">
                    <h4 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest">
                      🌿 Complete Day-Wise Timeline
                    </h4>
                    <div className="relative border-l border-emerald-100 pl-4 ml-2 space-y-6">
                      {generatedPlan.dailyTimeline.map((item, idx) => (
                        <div key={idx} className="relative">
                          <div className="absolute -left-[21px] top-1.5 w-3.5 h-3.5 rounded-full bg-emerald-600 border-2 border-white shadow" />
                          <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-150 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-emerald-800">{item.dayRange}</span>
                              <span className="text-[10px] font-bold text-gray-500 bg-gray-200/60 px-2 py-0.5 rounded">
                                {item.stage}
                              </span>
                              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                                item.importance === 'High' ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-700'
                              }`}>
                                {item.importance} Priority
                              </span>
                            </div>
                            <div className="text-xs space-y-1 text-gray-700 leading-relaxed">
                              <p className="font-semibold">{item.action}</p>
                              {item.fertilizer && (
                                <p className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded inline-block mt-0.5 font-medium">
                                  🧪 <span className="font-bold">Fertilizer recommendation:</span> {item.fertilizer}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Simple ID clean helper for HTML elements
function schedIdAndTaskIdx(schedId: string, taskKey: string): string {
  return `${schedId}-${taskKey}`.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase();
}
