import React, { useState } from 'react';
import { Users, Store, Bike, Plus, ArrowLeft, CheckCircle2, Clock, UserPlus, Sparkles, X, ChevronRight } from 'lucide-react';
import { AjoCircle } from '../types';

interface AjoCirclesProps {
  circles: AjoCircle[];
  onOpenInviteModal: () => void;
  onContribute: (circleId: string, amount: number) => void;
}

export const AjoCircles: React.FC<AjoCirclesProps> = ({
  circles,
  onOpenInviteModal,
  onContribute
}) => {
  const [selectedCircle, setSelectedCircle] = useState<AjoCircle | null>(circles[0] || null);
  const [showContributeModal, setShowContributeModal] = useState(false);
  const [contributionSuccess, setContributionSuccess] = useState(false);

  const totalGroupSavings = circles.reduce((sum, c) => sum + c.totalPot * 100, 2450000);

  const handleMakeContribution = () => {
    if (!selectedCircle) return;
    onContribute(selectedCircle.id, selectedCircle.contributionAmount);
    setContributionSuccess(true);
    setTimeout(() => {
      setContributionSuccess(false);
      setShowContributeModal(false);
    }, 1400);
  };

  return (
    <main className="pt-18 pb-32 px-5 max-w-2xl mx-auto space-y-5">
      {/* If viewing Detail mode for a circle */}
      {selectedCircle && (
        <div className="space-y-4 animate-in fade-in">
          {/* Sub header for selected circle */}
          <div className="flex items-center justify-between border-b border-[#bfc9c4]/40 pb-3">
            <button
              onClick={() => setSelectedCircle(null)}
              className="flex items-center gap-1 text-xs font-bold text-[#004D40] hover:bg-[#e5e2e1] px-2.5 py-1.5 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>All Circles</span>
            </button>
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#004D40] truncate max-w-[200px]">
              {selectedCircle.name}
            </h2>
            <button
              onClick={onOpenInviteModal}
              className="p-1.5 rounded-full hover:bg-[#e5e2e1] text-[#004D40]"
              title="Invite Member"
            >
              <UserPlus className="w-5 h-5" />
            </button>
          </div>

          {/* NEXT PAYOUT QUEUE SECTION */}
          <section className="space-y-2">
            <h2 className="text-[11px] font-bold text-[#3f4945] uppercase tracking-wider">
              Next Payout Queue
            </h2>
            <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar snap-x">
              {selectedCircle.members.map((m) => (
                <div
                  key={m.id}
                  className={`flex-shrink-0 w-36 rounded-xl p-3.5 border transition-all snap-center ${
                    m.isNextInQueue
                      ? 'border-2 border-[#F59E0B] bg-[#ffddb8]/20 shadow-xs'
                      : 'border-[#bfc9c4]/60 bg-white'
                  }`}
                >
                  <div className="relative mb-2">
                    {m.avatarUrl ? (
                      <img
                        src={m.avatarUrl}
                        alt={m.name}
                        className="w-11 h-11 rounded-full object-cover border-2 border-[#bfc9c4]"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="w-11 h-11 rounded-full bg-[#f0edec] border-2 border-[#bfc9c4] flex items-center justify-center font-bold text-[#004D40] text-xs">
                        {m.initials}
                      </div>
                    )}
                    {m.isNextInQueue && (
                      <div className="absolute -bottom-1 -right-1 bg-[#F59E0B] text-[#1E293B] rounded-full p-0.5 shadow-2xs">
                        <Sparkles className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                  <p className="font-bold text-xs text-[#1c1b1b] truncate">{m.name}</p>
                  <p className="text-[11px] text-[#3f4945] mt-0.5">{m.payoutDateText}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CIRCLE RULES BENTO */}
          <section className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-4 border border-[#bfc9c4]/60 flex flex-col justify-between shadow-2xs">
              <span className="text-[#00796B] text-xs font-bold uppercase tracking-wider mb-2">
                Daily Pay
              </span>
              <div>
                <p className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#1E293B]">
                  ₦{selectedCircle.contributionAmount.toLocaleString()}
                </p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 border border-[#bfc9c4]/60 flex flex-col justify-between shadow-2xs">
              <span className="text-[#F59E0B] text-xs font-bold uppercase tracking-wider mb-2">
                Cycle Length
              </span>
              <div>
                <p className="font-['Plus_Jakarta_Sans'] text-xl font-bold text-[#1E293B]">
                  {selectedCircle.membersCount} Days
                </p>
              </div>
            </div>
          </section>

          {/* TODAY'S CONTRIBUTIONS */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[11px] font-bold text-[#3f4945] uppercase tracking-wider">
                Today's Contributions
              </h2>
              <div className="bg-[#94f0df] px-3 py-1 rounded-full text-xs font-bold text-[#006f62]">
                12 / 20 Paid
              </div>
            </div>

            <div className="space-y-2">
              {selectedCircle.members.map((m) => (
                <div
                  key={m.id}
                  className="bg-white border border-[#bfc9c4]/60 flex items-center justify-between p-3.5 rounded-xl shadow-2xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#f0edec] flex items-center justify-center font-bold text-[#004D40] text-xs shrink-0">
                      {m.initials}
                    </div>
                    <div>
                      <p className="font-bold text-xs text-[#1c1b1b]">{m.name}</p>
                      <p className="text-[11px] text-[#3f4945]">
                        {m.paidToday ? m.paidTimeText || 'Paid today' : m.remindedText || 'Pending'}
                      </p>
                    </div>
                  </div>

                  {m.paidToday ? (
                    <div className="text-[#004D40] bg-[#004d40]/10 p-1.5 rounded-full">
                      <CheckCircle2 className="w-5 h-5 text-[#00796B]" />
                    </div>
                  ) : (
                    <div className="text-[#F59E0B] bg-[#ffddb8]/30 p-1.5 rounded-full">
                      <Clock className="w-5 h-5 text-[#F59E0B]" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* INVITE NEW MEMBER CTA */}
          <div className="pt-2 flex gap-3">
            <button
              onClick={() => setShowContributeModal(true)}
              className="flex-1 bg-[#004D40] text-white h-12 rounded-xl font-bold text-sm flex items-center justify-center gap-2 shadow-md hover:bg-[#00342b] active:scale-[0.98] transition-all"
            >
              <span>Contribute ₦{selectedCircle.contributionAmount.toLocaleString()}</span>
            </button>

            <button
              onClick={onOpenInviteModal}
              className="px-4 border-2 border-[#004D40] text-[#004D40] h-12 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#004D40]/5 active:scale-[0.98] transition-all"
            >
              <UserPlus className="w-4 h-4" />
              <span>Invite</span>
            </button>
          </div>
        </div>
      )}

      {/* Overview list when no circle selected or default top overview */}
      {!selectedCircle && (
        <div className="space-y-5 animate-in fade-in">
          {/* Summary Dashboard Banner */}
          <section>
            <div className="bg-gradient-to-br from-[#1B4D3E] to-[#2A9D8F] rounded-2xl p-6 shadow-lg text-white">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[11px] font-bold opacity-90 uppercase tracking-wider text-[#A7F3D0]">
                    TOTAL GROUP SAVINGS
                  </p>
                  <h2 className="font-['Syne'] font-extrabold text-3xl mt-1 tracking-tight text-white">
                    ₦{totalGroupSavings.toLocaleString()}
                  </h2>
                </div>
                <div className="bg-white/20 p-2.5 rounded-xl text-white">
                  <Users className="w-6 h-6" />
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-white/20 pt-4 text-xs">
                <div>
                  <p className="opacity-80 text-[11px]">Active Circles</p>
                  <p className="font-bold text-sm text-white">12 Circles</p>
                </div>
                <div className="w-px h-8 bg-white/20" />
                <div>
                  <p className="opacity-80 text-[11px]">Payout Pending</p>
                  <p className="font-bold text-sm text-[#E5A93B]">₦45,000</p>
                </div>
              </div>
            </div>
          </section>

          {/* Discovery & Categories (Bento) */}
          <section>
            <h3 className="font-['Syne'] font-bold text-base text-[#1C1B1B] mb-3">
              Explore New Circles
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setSelectedCircle(circles[0])}
                className="artistic-card-tint rounded-xl p-4 flex flex-col justify-between h-28 text-left hover:brightness-95 active:scale-95 transition-all"
              >
                <Store className="w-6 h-6 text-[#1B4D3E]" />
                <p className="font-bold text-xs text-[#1B4D3E]">Market Traders</p>
              </button>

              <button
                onClick={() => setSelectedCircle(circles[1] || circles[0])}
                className="bg-[#FED7AA]/40 border border-[#E8E2D5] rounded-xl p-4 flex flex-col justify-between h-28 text-left hover:brightness-95 active:scale-95 transition-all"
              >
                <Bike className="w-6 h-6 text-[#C85A32]" />
                <p className="font-bold text-xs text-[#C85A32]">Keke Fleet</p>
              </button>
            </div>
          </section>

          {/* My Circles List */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-['Syne'] font-bold text-base text-[#1C1B1B]">
                My Circles
              </h3>
              <span className="text-xs font-bold text-[#2A9D8F]">Active List</span>
            </div>

            <div className="space-y-3">
              {circles.map((circle) => (
                <div
                  key={circle.id}
                  className="artistic-card rounded-xl p-4 flex flex-col gap-3 hover:border-[#2A9D8F] transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#E8E2D5]/50 flex items-center justify-center text-[#1B4D3E]">
                        <Users className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-xs text-[#1C1B1B]">{circle.name}</h4>
                        <p className="text-[11px] text-[#5A554E]">
                          {circle.membersCount} Members • {circle.frequency} Circle
                        </p>
                      </div>
                    </div>
                    <span className="artistic-badge-emerald text-[10px] font-bold px-2.5 py-1 rounded">
                      {circle.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 py-2 border-y border-[#E8E2D5] text-xs">
                    <div>
                      <p className="text-[10px] text-[#5A554E]">Contribution</p>
                      <p className="font-bold text-[#1B4D3E]">
                        ₦{circle.contributionAmount.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#5A554E]">Total Pot</p>
                      <p className="font-bold text-[#1C1B1B]">
                        ₦{circle.totalPot.toLocaleString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#5A554E]">Next Payout</p>
                      <p className="font-bold text-[#C85A32]">{circle.nextPayoutDate}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex -space-x-2 overflow-hidden">
                      {circle.members.slice(0, 3).map((m, idx) => (
                        <div
                          key={idx}
                          className="w-7 h-7 rounded-full border-2 border-white bg-[#E8E2D5] overflow-hidden flex items-center justify-center text-[10px] font-bold text-[#1B4D3E]"
                        >
                          {m.avatarUrl ? (
                            <img
                              src={m.avatarUrl}
                              alt={m.name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            m.initials
                          )}
                        </div>
                      ))}
                      <div className="w-7 h-7 rounded-full border-2 border-white bg-[#E8E2D5] flex items-center justify-center text-[10px] font-bold text-[#5A554E]">
                        +{circle.membersCount - 3}
                      </div>
                    </div>

                    <button
                      onClick={() => setSelectedCircle(circle)}
                      className="bg-[#1B4D3E] text-white px-4 py-2 rounded-lg font-bold text-xs flex items-center gap-1 hover:bg-[#143B2F] active:scale-95 transition-all"
                    >
                      <span>View Circle</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAB: Start a New Circle */}
          <button
            onClick={onOpenInviteModal}
            className="fixed bottom-24 right-6 w-14 h-14 bg-[#C85A32] text-white rounded-full shadow-xl flex items-center justify-center z-30 active:scale-90 transition-transform"
            title="Start New Circle / Invite"
          >
            <Plus className="w-8 h-8 stroke-[3]" />
          </button>
        </div>
      )}

      {/* Contribute Modal */}
      {showContributeModal && selectedCircle && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl relative animate-in fade-in">
            <button
              onClick={() => setShowContributeModal(false)}
              className="absolute top-4 right-4 text-[#707975] hover:text-[#1c1b1b]"
            >
              <X className="w-5 h-5" />
            </button>

            {contributionSuccess ? (
              <div className="text-center py-6 space-y-2">
                <CheckCircle2 className="w-12 h-12 text-[#00796B] mx-auto" />
                <h3 className="font-bold text-lg text-[#004D40]">Contribution Received!</h3>
                <p className="text-xs text-[#3f4945]">
                  ₦{selectedCircle.contributionAmount.toLocaleString()} paid to {selectedCircle.name}.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-[#004d40]/10 text-[#004D40] flex items-center justify-center mx-auto mb-2">
                    <Users className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-[#1c1b1b]">
                    Confirm Ajo Contribution
                  </h3>
                  <p className="text-xs text-[#3f4945] mt-1">
                    Pay ₦{selectedCircle.contributionAmount.toLocaleString()} daily pot contribution.
                  </p>
                </div>

                <div className="bg-[#f6f3f2] p-3 rounded-xl space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#707975]">Ajo Circle:</span>
                    <span className="font-bold text-[#1c1b1b]">{selectedCircle.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#707975]">Amount:</span>
                    <span className="font-bold text-[#004D40]">
                      ₦{selectedCircle.contributionAmount.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#707975]">Beneficiary Payout Date:</span>
                    <span className="font-bold text-[#F59E0B]">
                      {selectedCircle.nextPayoutDate}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleMakeContribution}
                  className="w-full py-3 bg-[#004D40] text-white font-bold text-sm rounded-xl hover:bg-[#00342b] active:scale-[0.98] transition-all shadow-md"
                >
                  Confirm Payment
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
