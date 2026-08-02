import { Home, Leaf, Sprout, Bug, MessageSquare, ShoppingCart, Landmark, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem = ({ icon, label, active, onClick }: NavItemProps) => (
  <button
    id={`nav-${label.toLowerCase()}`}
    onClick={onClick}
    className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${
      active ? 'text-emerald-600' : 'text-gray-500'
    }`}
  >
    <div className="relative">
      {icon}
      {active && (
        <motion.div
          layoutId="nav-active"
          className="absolute -inset-2 bg-emerald-100 rounded-full -z-10"
          initial={false}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </div>
    <span className="text-[10px] font-medium uppercase tracking-wider">{label}</span>
  </button>
);

export const BottomNav = ({ activeTab, onTabChange }: { activeTab: string; onTabChange: (tab: string) => void }) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/70 backdrop-blur-xl border-t border-emerald-100/20 h-20 px-2 pb-safe z-50 flex items-center justify-around shadow-2xl safe-area-bottom lg:hidden overflow-x-auto no-scrollbar">
      <NavItem icon={<Home size={20} />} label="Home" active={activeTab === 'home'} onClick={() => onTabChange('home')} />
      <NavItem icon={<Sprout size={20} />} label="Crops" active={activeTab === 'crops'} onClick={() => onTabChange('crops')} />
      <NavItem icon={<Calendar size={20} />} label="Planner" active={activeTab === 'planner'} onClick={() => onTabChange('planner')} />
      <NavItem icon={<Leaf size={20} />} label="Soil" active={activeTab === 'soil'} onClick={() => onTabChange('soil')} />
      <NavItem icon={<Bug size={20} />} label="Pests" active={activeTab === 'pests'} onClick={() => onTabChange('pests')} />
      <NavItem icon={<MessageSquare size={20} />} label="Ask" active={activeTab === 'ask'} onClick={() => onTabChange('ask')} />
      <NavItem icon={<ShoppingCart size={20} />} label="Market" active={activeTab === 'market'} onClick={() => onTabChange('market')} />
      <NavItem icon={<Landmark size={20} />} label="Gov" active={activeTab === 'schemes'} onClick={() => onTabChange('schemes')} />
    </nav>
  );
};
