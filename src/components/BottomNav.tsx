import React from 'react';
import { Home, Landmark, Users, TrendingUp, BarChart3, Lock } from 'lucide-react';
import { ActiveTab } from '../types';

interface BottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'loans', label: 'Loans', icon: Landmark },
    { id: 'ajo', label: 'Ajo', icon: Users },
    { id: 'business', label: 'Business', icon: TrendingUp },
    { id: 'reports', label: 'Reports', icon: BarChart3 },
    { id: 'security', label: 'Security', icon: Lock }
  ] as const;

  return (
    <nav className="fixed bottom-0 w-full z-40 bg-[#FAF7F2]/95 backdrop-blur-md rounded-t-2xl shadow-[0_-4px_20px_rgba(27,77,62,0.08)] border-t border-[#E8E2D5] flex justify-around items-center h-[72px] px-2 pb-safe max-w-4xl left-1/2 -translate-x-1/2">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`btn-nav-tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id as ActiveTab)}
            className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl transition-all duration-200 active:scale-90 ${
              isActive
                ? 'bg-[#1B4D3E] text-white shadow-sm'
                : 'text-[#5A554E] hover:bg-[#E8E2D5]/40'
            }`}
          >
            <Icon className={`w-5 h-5 ${isActive ? 'text-[#A7F3D0]' : 'text-[#5A554E]'}`} />
            <span
              className={`text-[11px] font-semibold mt-0.5 tracking-tight ${
                isActive ? 'text-[#ffffff]' : 'text-[#5A554E]'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
