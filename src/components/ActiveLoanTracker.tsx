import React, { useState } from 'react';
import { CalendarClock, ShieldCheck, ArrowRightLeft, Rocket, CheckCircle2, X } from 'lucide-react';
import { ActiveLoanData } from '../types';

interface ActiveLoanTrackerProps {
  activeLoan: ActiveLoanData;
  onPayEarly: (amount: number) => void;
  onOpenEligibility: () => void;
}

export const ActiveLoanTracker: React.FC<ActiveLoanTrackerProps> = ({
  activeLoan,
  onPayEarly,
  onOpenEligibility
}) => {
  const [showPayModal, setShowPayModal] = useState(false);
  const [payAmount, setPayAmount] = useState('5000');
  const [isSuccess, setIsSuccess] = useState(false);

  const percentRepaid = Math.round((activeLoan.repaidAmount / activeLoan.totalAmount) * 100);

  const handleConfirmEarlyPayment = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(payAmount);
    if (!amt || amt <= 0) return;

    onPayEarly(amt);
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      setShowPayModal(false);
    }, 1500);
  };

  return (
    <main className="pt-18 pb-32 px-5 max-w-md mx-auto space-y-5">
      {/* Loan Status Header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#1c1b1b]">
            Active Loan
          </h1>
          <p className="text-xs text-[#3f4945] font-medium">{activeLoan.title}</p>
        </div>
        <button
          onClick={onOpenEligibility}
          className="text-xs font-bold text-[#00796B] hover:underline bg-[#00796B]/10 px-3 py-1.5 rounded-lg"
        >
          New Offer
        </button>
      </div>

      {/* Repayment Progress Ring Section (Bento Style) */}
      <section className="artistic-card rounded-2xl p-6 flex flex-col items-center justify-center space-y-5 relative overflow-hidden">
        {/* Progress Ring */}
        <div className="relative w-48 h-48 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="80"
              fill="transparent"
              stroke="#E8E2D5"
              strokeWidth="12"
            />
            <circle
              cx="96"
              cy="96"
              r="80"
              fill="transparent"
              stroke="#1B4D3E"
              strokeWidth="12"
              strokeDasharray={2 * Math.PI * 80}
              strokeDashoffset={2 * Math.PI * 80 * (1 - percentRepaid / 100)}
              strokeLinecap="round"
              className="transition-all duration-1000 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[11px] font-bold text-[#5A554E] uppercase tracking-wider">
              REPAID
            </span>
            <span className="font-['Syne'] text-2xl font-extrabold text-[#1B4D3E] my-0.5">
              ₦{activeLoan.repaidAmount.toLocaleString()}
            </span>
            <span className="text-xs text-[#5A554E] font-medium">
              of ₦{activeLoan.totalAmount.toLocaleString()} ({percentRepaid}%)
            </span>
          </div>
        </div>

        {/* Next Deduction Alert */}
        <div className="w-full artistic-card-tint rounded-xl p-3.5 flex items-center gap-3">
          <CalendarClock className="w-6 h-6 text-[#E5A93B] shrink-0" />
          <div className="flex flex-col">
            <span className="text-xs text-[#5A554E]">Next Daily Auto-Deduction</span>
            <span className="text-sm font-bold text-[#1C1B1B]">
              {activeLoan.nextDeductionTime} • ₦{activeLoan.dailyDeductionAmount.toLocaleString()}
            </span>
          </div>
        </div>
      </section>

      {/* Trust Score Booster Callout */}
      <section className="bg-[#1B4D3E] text-white rounded-2xl p-5 flex flex-col gap-3.5 shadow-md border border-[#2A9D8F]/30">
        <div className="flex justify-between items-start">
          <div className="space-y-1">
            <h3 className="font-['Syne'] font-bold text-base text-white">
              Boost Your Trust Score
            </h3>
            <p className="text-xs text-[#A7F3D0] leading-relaxed">
              Pay ₦5,000 early to increase your score by +12 points today.
            </p>
          </div>
          <ShieldCheck className="w-8 h-8 text-[#E5A93B] shrink-0" />
        </div>

        <button
          onClick={() => setShowPayModal(true)}
          className="bg-[#C85A32] hover:bg-[#B34B24] text-white font-bold text-sm h-11 rounded-xl flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-xs"
        >
          <Rocket className="w-4 h-4" />
          <span>Pay Early to Boost Score</span>
        </button>
      </section>

      {/* Recent Repayments List */}
      <section className="space-y-3 pt-2">
        <div className="flex justify-between items-center px-1">
          <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#1c1b1b]">
            Recent Repayments
          </h2>
          <span className="text-xs text-[#3f4945] font-semibold">
            {activeLoan.history.length} Transactions
          </span>
        </div>

        <div className="bg-white border border-[#bfc9c4]/60 rounded-xl overflow-hidden divide-y divide-[#bfc9c4]/40 shadow-2xs">
          {activeLoan.history.map((tx) => (
            <div
              key={tx.id}
              className="p-4 flex items-center justify-between hover:bg-[#f6f3f2] transition-colors"
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    tx.type === 'early'
                      ? 'bg-[#ffddb8] text-[#653e00]'
                      : 'bg-[#94f0df] text-[#006f62]'
                  }`}
                >
                  {tx.type === 'early' ? (
                    <Rocket className="w-5 h-5" />
                  ) : (
                    <ArrowRightLeft className="w-5 h-5" />
                  )}
                </div>
                <div>
                  <p className="font-semibold text-xs text-[#1c1b1b]">{tx.label}</p>
                  <p className="text-[11px] text-[#3f4945]">{tx.date}</p>
                </div>
              </div>
              <span className="font-bold text-xs text-[#004D40]">
                -₦{Math.abs(tx.amount).toLocaleString()}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Early Payment Modal */}
      {showPayModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl relative animate-in fade-in zoom-in-95">
            <button
              onClick={() => setShowPayModal(false)}
              className="absolute top-4 right-4 text-[#707975] hover:text-[#1c1b1b]"
            >
              <X className="w-5 h-5" />
            </button>

            {isSuccess ? (
              <div className="text-center py-6 space-y-2">
                <CheckCircle2 className="w-12 h-12 text-[#00796B] mx-auto" />
                <h3 className="font-bold text-lg text-[#004D40]">Payment Successful!</h3>
                <p className="text-xs text-[#3f4945]">
                  ₦{parseFloat(payAmount).toLocaleString()} recorded. Your Trust Score increased!
                </p>
              </div>
            ) : (
              <form onSubmit={handleConfirmEarlyPayment} className="space-y-4">
                <div className="text-center">
                  <div className="w-12 h-12 rounded-full bg-[#ffddb8] text-[#653e00] flex items-center justify-center mx-auto mb-2">
                    <Rocket className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-lg text-[#1c1b1b]">Make Early Repayment</h3>
                  <p className="text-xs text-[#3f4945] mt-1">
                    Pay ahead to reduce interest and gain +12 Trust Score points.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#3f4945] mb-1">
                    Enter Repayment Amount (₦)
                  </label>
                  <input
                    type="number"
                    value={payAmount}
                    onChange={(e) => setPayAmount(e.target.value)}
                    className="w-full px-4 py-2.5 border-2 border-[#bfc9c4] rounded-xl font-bold text-lg text-[#004D40] focus:border-[#004D40] focus:outline-none"
                    placeholder="e.g. 5000"
                    min="500"
                    required
                  />
                </div>

                <div className="flex gap-2">
                  {[2000, 5000, 10000].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setPayAmount(preset.toString())}
                      className="flex-1 py-1.5 border border-[#bfc9c4] rounded-lg text-xs font-bold hover:bg-[#f6f3f2]"
                    >
                      +₦{preset.toLocaleString()}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#004D40] text-white font-bold text-sm rounded-xl hover:bg-[#00342b] active:scale-[0.98] transition-all shadow-md"
                >
                  Confirm ₦{parseFloat(payAmount || '0').toLocaleString()} Repayment
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
};
