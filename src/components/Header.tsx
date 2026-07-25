import React from 'react';
import { Bell, ShieldCheck, User, Database } from 'lucide-react';
import { UserProfile, ActiveTab } from '../types';

interface HeaderProps {
  user: UserProfile;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  onOpenNotifications: () => void;
  onOpenDatabase?: () => void;
  unreadCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  activeTab,
  setActiveTab,
  onOpenNotifications,
  onOpenDatabase,
  unreadCount
}) => {
  // Title dynamic based on current screen context
  const getHeaderTitle = () => {
    switch (activeTab) {
      case 'home':
        return 'KudiTrust';
      case 'loans':
        return 'KudiTrust Loans';
      case 'ajo':
        return 'Savings Circles';
      case 'business':
        return 'Business Dashboard';
      case 'reports':
        return 'NairaOS Reports';
      case 'security':
        return 'Security Settings';
      case 'referrals':
        return 'Invite & Earn';
      default:
        return 'KudiTrust';
    }
  };

  return (
    <header className="fixed top-0 w-full z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8E2D5] flex items-center justify-between px-5 h-14 shadow-xs">
      <div className="flex items-center gap-3">
        <button
          id="btn-header-profile"
          onClick={() => setActiveTab('security')}
          className="w-10 h-10 rounded-full bg-[#1B4D3E]/10 flex items-center justify-center overflow-hidden active:scale-95 transition-transform border border-[#E8E2D5] focus:outline-none focus:ring-2 focus:ring-[#1B4D3E]"
          title="Open Profile & Security"
        >
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          ) : (
            <User className="w-5 h-5 text-[#1B4D3E]" />
          )}
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="font-['Syne'] text-lg text-[#1B4D3E] font-bold tracking-tight">
              {getHeaderTitle()}
            </span>
            {activeTab === 'home' && (
              <span className="artistic-badge-emerald text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wide">
                Verified
              </span>
            )}
          </div>
          <span className="text-[11px] text-[#5A554E] font-medium hidden sm:inline">
            Wallet: ₦{user.walletBalance.toLocaleString()}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          id="btn-header-security-quick"
          onClick={() => setActiveTab('security')}
          className="p-2 rounded-full hover:bg-[#E8E2D5]/50 text-[#1B4D3E] transition-colors"
          title="Security"
        >
          <ShieldCheck className="w-5 h-5" />
        </button>

        <button
          id="btn-header-notifications"
          onClick={onOpenNotifications}
          className="relative p-2 rounded-full hover:bg-[#E8E2D5]/50 text-[#1B4D3E] transition-colors active:scale-95"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#C85A32] rounded-full ring-2 ring-white animate-pulse" />
          )}
        </button>
      </div>
    </header>
  );
};
