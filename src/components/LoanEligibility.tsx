import React, { useState } from 'react';
import { Landmark, Calendar, ShieldCheck, CreditCard, CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';
import { LoanOffer } from '../types';

interface LoanEligibilityProps {
  offer: LoanOffer;
  onDisburse: (amount: number) => void;
  onBackToHome: () => void;
  onViewActiveLoan: () => void;
}

export const LoanEligibility: React.FC<LoanEligibilityProps> = ({
  offer,
  onDisburse,
  onBackToHome,
  onViewActiveLoan
}) => {
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [disbursed, setDisbursed] = useState(false);

  const handleDisburseClick = () => {
    if (!acceptedTerms || isProcessing || disbursed) return;

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setDisbursed(true);
      onDisburse(offer.principal);
    }, 1800);
  };

  return (
    <main className="pt-18 pb-32 px-5 max-w-lg mx-auto space-y-5">
      {/* Navigation sub-header */}
      <div className="flex items-center justify-between pt-2">
        <button
          onClick={onBackToHome}
          className="p-2 rounded-full hover:bg-[#e5e2e1] text-[#004D40] transition-colors flex items-center gap-1.5 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Score</span>
        </button>

        <button
          onClick={onViewActiveLoan}
          className="text-xs font-bold text-[#00796B] hover:underline"
        >
          View Active Loan Tracker
        </button>
      </div>

      {/* Hero Offer Section */}
      <section className="bg-[#1B4D3E] rounded-2xl p-6 text-white relative overflow-hidden shadow-lg border border-[#2A9D8F]/30">
        <div className="relative z-10">
          <span className="inline-block bg-[#E5A93B]/20 text-[#E5A93B] px-3 py-1 rounded-full font-bold text-[11px] uppercase tracking-wider mb-3 border border-[#E5A93B]/30">
            EXCLUSIVE OFFER
          </span>
          <h1 className="font-['Syne'] font-bold text-2xl mb-2 text-white leading-tight">
            You are eligible for a ₦{offer.principal.toLocaleString()} loan
          </h1>
          <p className="text-sm opacity-90 leading-relaxed text-[#A7F3D0]">
            Grow your business today with an instant disbursement into your wallet.
          </p>
        </div>

        {/* Abstract Bank Pattern Decoration */}
        <div className="absolute -bottom-6 -right-6 opacity-10 pointer-events-none text-white">
          <Landmark className="w-36 h-36" />
        </div>
      </section>

      {/* Loan Terms Bento Grid */}
      <section className="grid grid-cols-2 gap-3">
        <div className="artistic-card rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[#5A554E] font-semibold text-xs uppercase tracking-wider">Principal</span>
          <span className="font-['Syne'] text-xl font-bold text-[#1C1B1B] mt-2">
            ₦{offer.principal.toLocaleString()}
          </span>
        </div>

        <div className="artistic-card rounded-xl p-4 flex flex-col justify-between">
          <span className="text-[#5A554E] font-semibold text-xs uppercase tracking-wider">
            Interest ({offer.interestPercent}%)
          </span>
          <span className="font-['Syne'] text-xl font-bold text-[#C85A32] mt-2">
            ₦{offer.interestAmount.toLocaleString()}
          </span>
        </div>

        <div className="artistic-card rounded-xl p-4 col-span-2 flex items-center justify-between">
          <div>
            <span className="text-[#5A554E] font-semibold text-xs uppercase tracking-wider">
              Total Repayment
            </span>
            <div className="font-['Syne'] text-xl font-bold text-[#1B4D3E] mt-0.5">
              ₦{offer.totalRepayment.toLocaleString()}
            </div>
          </div>
          <div className="text-right">
            <span className="text-[#5A554E] font-semibold text-xs uppercase tracking-wider">
              Duration
            </span>
            <div className="font-bold text-base text-[#1C1B1B] mt-0.5">
              {offer.durationDays} Days
            </div>
          </div>
        </div>
      </section>

      {/* Daily Deduction Highlight */}
      <div className="artistic-card-tint border-l-4 border-[#2A9D8F] rounded-r-xl p-4 flex items-start gap-3">
        <Calendar className="w-5 h-5 text-[#2A9D8F] shrink-0 mt-0.5" />
        <p className="text-xs text-[#5A554E] leading-relaxed">
          <span className="font-bold text-[#1C1B1B] text-sm">₦{offer.dailyDeduction.toLocaleString()}</span> will be deducted daily from your wallet to keep your repayment stress-free.
        </p>
      </div>

      {/* Security Note */}
      <div className="artistic-card rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck className="w-5 h-5 text-[#1B4D3E]" />
          <h3 className="font-bold text-xs text-[#1B4D3E] uppercase tracking-wider">Why this is safe</h3>
        </div>
        <p className="text-xs text-[#5A554E] leading-relaxed">
          KudiTrust is regulated and uses industry-standard encryption. We never share your data. Your daily repayments help improve your <b>Trust Score</b> for even larger future loans.
        </p>
      </div>

      {/* Terms Checkbox & Disburse CTA */}
      <div className="space-y-4 pt-1">
        <label className="flex items-center gap-3 cursor-pointer group p-1 select-none">
          <div className="relative">
            <input
              type="checkbox"
              id="terms-toggle"
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              className="sr-only"
            />
            <div className={`w-12 h-7 rounded-full transition-colors ${acceptedTerms ? 'bg-[#1B4D3E]' : 'bg-[#E8E2D5]'}`} />
            <div
              className={`absolute left-1 top-1 bg-white w-5 h-5 rounded-full transition-transform ${acceptedTerms ? 'translate-x-5' : 'translate-x-0'}`}
            />
          </div>
          <span className="text-sm font-medium text-[#1C1B1B] group-hover:text-[#1B4D3E] transition-colors">
            I accept the loan terms and conditions
          </span>
        </label>

        {disbursed ? (
          <div className="bg-[#2A9D8F] text-white p-4 rounded-xl text-center shadow-md animate-in fade-in">
            <div className="flex items-center justify-center gap-2 text-lg font-bold mb-1">
              <CheckCircle2 className="w-6 h-6" />
              <span>₦{offer.principal.toLocaleString()} Disbursed!</span>
            </div>
            <p className="text-xs text-[#A7F3D0] mb-3">
              Funds have been deposited into your KudiTrust Wallet.
            </p>
            <button
              onClick={onViewActiveLoan}
              className="bg-white text-[#1B4D3E] text-xs font-bold px-4 py-2 rounded-lg hover:bg-opacity-90 active:scale-95 transition-all shadow-xs"
            >
              Go to Active Loan Tracker
            </button>
          </div>
        ) : (
          <button
            id="disburse-btn"
            onClick={handleDisburseClick}
            disabled={!acceptedTerms || isProcessing}
            className={`w-full h-12 rounded-xl font-['Syne'] font-bold text-base transition-all flex items-center justify-center gap-2 shadow-md ${
              acceptedTerms && !isProcessing
                ? 'bg-[#1B4D3E] hover:bg-[#143B2F] text-white active:scale-[0.98]'
                : 'bg-[#E8E2D5] text-[#8C857B] cursor-not-allowed'
            }`}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Processing Disbursement...</span>
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                <span>Disburse to Wallet</span>
              </>
            )}
          </button>
        )}
      </div>
    </main>
  );
};
