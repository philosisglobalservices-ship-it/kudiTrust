import React from 'react';
import { Bell, ShieldAlert, CheckCircle2, Clock, X } from 'lucide-react';

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClear: () => void;
}

export const NotificationsModal: React.FC<NotificationsModalProps> = ({
  isOpen,
  onClose,
  onClear
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: 'n1',
      title: 'Daily Loan Auto-Deduction',
      desc: '₦1,000 deducted for Active Loan #882.',
      time: 'Today, 08:00 AM',
      type: 'success'
    },
    {
      id: 'n2',
      title: 'Ajo Savings Contribution',
      desc: 'Market Women Association payout queue updated.',
      time: 'Yesterday',
      type: 'info'
    },
    {
      id: 'n3',
      title: 'Security Alert: Biometrics Active',
      desc: 'Fingerprint authorization is enabled.',
      time: '2 days ago',
      type: 'alert'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end">
      <div className="bg-[#FAF7F2] w-full max-w-sm h-full p-5 space-y-4 shadow-2xl flex flex-col animate-in slide-in-from-right duration-300 border-l border-[#E8E2D5]">
        <div className="flex items-center justify-between border-b border-[#E8E2D5] pb-3">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[#1B4D3E]" />
            <h2 className="font-['Syne'] font-bold text-base text-[#1B4D3E]">
              Notifications
            </h2>
          </div>
          <button onClick={onClose} className="p-1 text-[#5A554E] hover:text-[#1C1B1B]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 space-y-3 overflow-y-auto no-scrollbar">
          {notifications.map((n) => (
            <div
              key={n.id}
              className="p-3.5 rounded-xl border border-[#E8E2D5] bg-white flex items-start gap-3 shadow-2xs"
            >
              <div className="mt-0.5">
                {n.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-[#2A9D8F]" />
                ) : n.type === 'alert' ? (
                  <ShieldAlert className="w-5 h-5 text-[#E5A93B]" />
                ) : (
                  <Clock className="w-5 h-5 text-[#1B4D3E]" />
                )}
              </div>
              <div className="flex-1 text-xs">
                <p className="font-bold text-[#1C1B1B]">{n.title}</p>
                <p className="text-[#5A554E] mt-0.5">{n.desc}</p>
                <span className="text-[10px] text-[#5A554E] mt-1 block">{n.time}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 border-t border-[#E8E2D5] flex gap-2">
          <button
            onClick={() => {
              onClear();
              onClose();
            }}
            className="w-full py-2.5 bg-[#E8E2D5]/50 text-[#1B4D3E] font-bold text-xs rounded-xl hover:bg-[#E8E2D5]"
          >
            Mark All as Read
          </button>
        </div>
      </div>
    </div>
  );
};
