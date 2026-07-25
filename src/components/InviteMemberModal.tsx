import React, { useState } from 'react';
import { UserPlus, Search, Contact, Stars, Send, CheckCircle2, X } from 'lucide-react';

interface InviteMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSendInvite: (target: string) => void;
}

export const InviteMemberModal: React.FC<InviteMemberModalProps> = ({
  isOpen,
  onClose,
  onSendInvite
}) => {
  const [target, setTarget] = useState('');
  const [isSent, setIsSent] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!target.trim()) return;

    onSendInvite(target);
    setIsSent(true);
    setTimeout(() => {
      setIsSent(false);
      setTarget('');
      onClose();
    }, 1600);
  };

  const handlePickContact = (sampleName: string) => {
    setTarget(sampleName);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] rounded-2xl p-6 max-w-md w-full space-y-5 shadow-2xl relative animate-in fade-in zoom-in-95 border border-[#E8E2D5]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#5A554E] hover:text-[#1C1B1B] p-1"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header Illustration */}
        <div className="text-center space-y-2 pt-2">
          <div className="w-16 h-16 bg-[#A7F3D0]/50 rounded-full flex items-center justify-center mx-auto text-[#1B4D3E]">
            <UserPlus className="w-8 h-8" />
          </div>
          <h2 className="font-['Syne'] font-bold text-xl text-[#1B4D3E]">
            Invite New Member
          </h2>
          <p className="text-xs text-[#5A554E] max-w-xs mx-auto">
            Grow your community and boost your collective Trust Score by inviting a trusted partner.
          </p>
        </div>

        {isSent ? (
          <div className="text-center py-6 space-y-2">
            <CheckCircle2 className="w-12 h-12 text-[#2A9D8F] mx-auto" />
            <h3 className="font-bold text-base text-[#1B4D3E]">Invitation Sent!</h3>
            <p className="text-xs text-[#5A554E]">
              Invitation sent to <b>{target}</b>. You will receive +50 Trust Score points upon registration.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#5A554E] block">
                Phone Number or Full Name
              </label>
              <div className="relative flex items-center bg-white border-2 border-[#E8E2D5] rounded-xl overflow-hidden focus-within:border-[#1B4D3E]">
                <Search className="w-5 h-5 ml-3 text-[#5A554E]" />
                <input
                  type="text"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="e.g. 0801 234 5678 or John Doe"
                  className="w-full py-3 px-3 text-xs bg-transparent font-medium border-none focus:outline-none"
                  required
                />
              </div>
            </div>

            {/* Quick Contacts Pick simulation */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-bold text-[#5A554E] uppercase">
                Frequent Market Contacts:
              </span>
              <div className="flex gap-2 flex-wrap">
                {['Iya Basira (0802 334 1122)', 'Kelechi (0813 998 4400)', 'Sani Trader'].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => handlePickContact(c)}
                    className="text-[11px] font-semibold bg-white border border-[#E8E2D5] text-[#1B4D3E] px-2.5 py-1 rounded-lg hover:bg-[#E8E2D5]/30"
                  >
                    + {c.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>

            {/* Invite from Contacts Button */}
            <button
              type="button"
              onClick={() => handlePickContact('Iya Basira (0802 334 1122)')}
              className="w-full flex items-center justify-center gap-2 py-3 border-2 border-[#2A9D8F] rounded-xl text-[#2A9D8F] font-bold text-xs hover:bg-[#2A9D8F]/10 active:scale-[0.98] transition-all"
            >
              <Contact className="w-4 h-4" />
              <span>Invite from Phone Contacts</span>
            </button>

            {/* Benefit Highlight Card */}
            <div className="artistic-card-tint rounded-xl p-3.5 flex gap-3 items-start">
              <div className="bg-[#1B4D3E] text-white p-1.5 rounded-lg shrink-0 mt-0.5">
                <Stars className="w-4 h-4 text-[#E5A93B]" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-[#1B4D3E]">Boost Your Trust Score</h3>
                <p className="text-[11px] text-[#5A554E] leading-snug mt-0.5">
                  When your friend completes their first contribution, you both get a Trust Score boost.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#1B4D3E] text-white py-3 rounded-xl font-bold text-sm shadow-md hover:bg-[#143B2F] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <span>Send Invitation</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
