import React from 'react';
import { PiggyBank, Store, CheckCircle, Info, ArrowRight, Zap, Sparkles, ChevronRight, Share2 } from 'lucide-react';
import { UserProfile, ActiveTab } from '../types';

interface TrustScoreHomeProps {
  user: UserProfile;
  setActiveTab: (tab: ActiveTab) => void;
  onCheckLoanEligibility: () => void;
  onOpenInvite: () => void;
}

export const TrustScoreHome: React.FC<TrustScoreHomeProps> = ({
  user,
  setActiveTab,
  onCheckLoanEligibility,
  onOpenInvite
}) => {
  // Score percentage for conic gauge
  const percentage = Math.min(100, Math.max(0, (user.trustScore / user.maxScore) * 100));

  return (
    <main className="pt-20 pb-32 px-5 max-w-lg mx-auto space-y-6">
      {/* Hero: Trust Score Ring */}
      <section className="flex flex-col items-center justify-center pt-2">
        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* Circular Track */}
          <div className="absolute inset-0 rounded-full border-[14px] border-[#E8E2D5]" />
          
          {/* Active Progress Ring simulated via SVG */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
            <circle
              cx="128"
              cy="128"
              r="114"
              fill="transparent"
              stroke="#1B4D3E"
              strokeWidth="14"
              strokeDasharray={2 * Math.PI * 114}
              strokeDashoffset={2 * Math.PI * 114 * (1 - percentage / 100)}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          <div className="text-center z-10 flex flex-col items-center">
            <span className="text-xs font-bold tracking-wider text-[#5A554E] uppercase">
              TRUST SCORE
            </span>
            <div className="font-['Syne'] text-[#1B4D3E] flex items-baseline justify-center my-1">
              <span className="text-5xl font-extrabold tracking-tight">{user.trustScore}</span>
              <span className="text-xl text-[#5A554E] font-semibold">/{user.maxScore}</span>
            </div>
            <div className="artistic-badge-emerald px-3.5 py-1 rounded-full text-xs font-bold">
              {user.statusText}
            </div>
          </div>
        </div>
      </section>

      {/* Score Breakdown: Bento Cards */}
      <section className="grid grid-cols-1 gap-3">
        <div className="artistic-card p-4 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-[#1B4D3E]/10 flex items-center justify-center text-[#1B4D3E]">
              <PiggyBank className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1C1B1B]">Savings Consistency</p>
              <p className="text-xs text-[#5A554E]">45-day active streak</p>
            </div>
          </div>
          <span className="artistic-badge-emerald font-bold text-xs px-2.5 py-1 rounded-md">
            HIGH
          </span>
        </div>

        <div className="artistic-card p-4 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-[#E5A93B]/15 flex items-center justify-center text-[#B47C18]">
              <Store className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1C1B1B]">Business Age</p>
              <p className="text-xs text-[#5A554E]">Registered 8 months ago</p>
            </div>
          </div>
          <span className="artistic-badge-gold font-bold text-xs px-2.5 py-1 rounded-md">
            MEDIUM
          </span>
        </div>

        <div className="artistic-card p-4 rounded-xl flex items-center justify-between">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-lg bg-[#2A9D8F]/10 flex items-center justify-center text-[#2A9D8F]">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[#1C1B1B]">Verified Identity</p>
              <p className="text-xs text-[#5A554E]">BVN & Face Match</p>
            </div>
          </div>
          <CheckCircle className="w-6 h-6 text-[#2A9D8F] fill-[#2A9D8F]/20" />
        </div>
      </section>

      {/* Credit Builder Progress */}
      <section className="artistic-card-tint p-4 rounded-xl">
        <div className="flex justify-between items-end mb-2">
          <div>
            <h3 className="font-['Syne'] font-bold text-lg text-[#1B4D3E]">
              Credit Builder
            </h3>
            <p className="text-xs text-[#5A554E]">Unlock ₦250,000 credit limit</p>
          </div>
          <span className="font-bold text-sm text-[#1B4D3E]">85%</span>
        </div>
        <div className="w-full bg-[#E8E2D5] h-3 rounded-full overflow-hidden my-2">
          <div
            className="bg-[#2A9D8F] h-full rounded-full transition-all duration-700 shadow-[0_0_8px_rgba(42,157,143,0.3)]"
            style={{ width: '85%' }}
          />
        </div>
        <p className="mt-2 text-xs text-[#5A554E] flex items-center gap-1.5">
          <Info className="w-4 h-4 text-[#2A9D8F] shrink-0" />
          <span>Keep your streak for 5 more days to reach Excellent.</span>
        </p>
      </section>

      {/* Main CTA */}
      <button
        id="btn-[#check-loan-eligibility]"
        onClick={onCheckLoanEligibility}
        className="w-full h-12 bg-[#1B4D3E] hover:bg-[#143B2F] text-white rounded-xl font-['Syne'] font-bold text-base shadow-md active:scale-[0.98] transition-all flex items-center justify-center gap-2"
      >
        <span>Check Loan Eligibility</span>
        <ArrowRight className="w-5 h-5" />
      </button>

      {/* Improvement Tips Horizontal Cards */}
      <section>
        <div className="flex justify-between items-center mb-3">
          <h4 className="text-xs font-bold text-[#5A554E] uppercase tracking-wider">
            How to Improve Your Score
          </h4>
          <button
            onClick={() => setActiveTab('referrals')}
            className="text-xs font-bold text-[#2A9D8F] hover:underline flex items-center gap-0.5"
          >
            <span>Referrals Hub</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          <div className="min-w-[240px] artistic-card p-4 rounded-xl flex-1">
            <Zap className="w-6 h-6 text-[#2A9D8F] mb-2" />
            <p className="font-semibold text-sm text-[#1C1B1B] mb-1">Increase Turnover</p>
            <p className="text-xs text-[#5A554E]">
              Process more sales through your KudiTrust wallet to show business volume.
            </p>
            <button
              onClick={() => setActiveTab('business')}
              className="mt-3 text-xs font-bold text-[#2A9D8F] flex items-center gap-1 hover:underline"
            >
              <span>Log Daily Sales</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="min-w-[240px] artistic-card p-4 rounded-xl flex-1">
            <Sparkles className="w-6 h-6 text-[#C85A32] mb-2" />
            <p className="font-semibold text-sm text-[#1C1B1B] mb-1">Refer a Merchant</p>
            <p className="text-xs text-[#5A554E]">
              Earn 50 points for every verified business you invite to the network.
            </p>
            <button
              onClick={onOpenInvite}
              className="mt-3 text-xs font-bold text-[#C85A32] flex items-center gap-1 hover:underline"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Invite Merchant</span>
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
