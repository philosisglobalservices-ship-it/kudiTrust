import React, { useState } from 'react';
import { Wallet, AlertTriangle, Users, Rocket, ShieldAlert, Download, CheckCircle2, ChevronRight, RefreshCw, X } from 'lucide-react';
import { FraudAlert, RegionalRisk } from '../types';

interface AgentReportsProps {
  fraudAlerts: FraudAlert[];
  regionalRisks: RegionalRisk[];
  onFreezeAgent: (alertId: string) => void;
  onDismissAlert: (alertId: string) => void;
}

export const AgentReports: React.FC<AgentReportsProps> = ({
  fraudAlerts,
  regionalRisks,
  onFreezeAgent,
  onDismissAlert
}) => {
  const [activeReportView, setActiveReportView] = useState<'performance' | 'portfolio'>('performance');
  const [settled, setSettled] = useState(false);
  const [showToast, setShowToast] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setShowToast(msg);
    setTimeout(() => setShowToast(null), 2500);
  };

  const handleSettleNow = () => {
    setSettled(true);
    triggerToast(' Treasury settlement requested successfully.');
  };

  return (
    <main className="pt-18 pb-32 px-5 max-w-5xl mx-auto space-y-6">
      {/* Top Controls Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-['Syne'] font-bold text-xl text-[#1B4D3E]">
              Performance & Portfolio Health
            </span>
            <span className="artistic-badge-emerald text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
              NairaOS Agent
            </span>
          </div>
          <p className="text-xs text-[#5A554E]">Real-time risk assessment and treasury recovery metrics.</p>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-[#E8E2D5]/50 p-1 rounded-xl flex text-xs font-bold border border-[#E8E2D5]">
            <button
              onClick={() => setActiveReportView('performance')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeReportView === 'performance' ? 'bg-[#1B4D3E] text-white shadow-2xs' : 'text-[#5A554E]'
              }`}
            >
              Performance
            </button>
            <button
              onClick={() => setActiveReportView('portfolio')}
              className={`px-3 py-1.5 rounded-lg transition-all ${
                activeReportView === 'portfolio' ? 'bg-[#1B4D3E] text-white shadow-2xs' : 'text-[#5A554E]'
              }`}
            >
              Portfolio Health
            </button>
          </div>

          <button
            onClick={() => triggerToast('CSV Report Downloaded')}
            className="bg-[#1B4D3E] text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 hover:bg-[#143B2F] active:scale-95 transition-all shadow-xs shrink-0"
          >
            <Download className="w-4 h-4" />
            <span className="hidden md:inline">Export CSV</span>
          </button>
        </div>
      </div>

      {/* METRIC BENTO GRID */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {/* Total Collections */}
        <div className="artistic-card p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-lg bg-[#A7F3D0]/50 text-[#1B4D3E]">
              <Wallet className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#2A9D8F]">+12.5%</span>
          </div>
          <p className="text-[10px] font-bold text-[#5A554E] uppercase tracking-wider">
            Total Collections
          </p>
          <h3 className="font-['Syne'] text-2xl font-extrabold text-[#1C1B1B] mt-0.5">
            ₦4.2M
          </h3>
          <p className="text-[10px] text-[#5A554E] mt-1">vs. last month</p>
        </div>

        {/* PAR 30 */}
        <div className="artistic-card p-4 rounded-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-lg bg-[#C85A32]/15 text-[#C85A32]">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#C85A32]">+2.1%</span>
          </div>
          <p className="text-[10px] font-bold text-[#5A554E] uppercase tracking-wider">
            Portfolio at Risk (PAR 30)
          </p>
          <h3 className="font-['Syne'] text-2xl font-extrabold text-[#C85A32] mt-0.5">
            4.8%
          </h3>
          <div className="absolute bottom-0 left-0 h-1 bg-[#C85A32] w-[4.8%]" />
        </div>

        {/* Active Traders */}
        <div className="artistic-card p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-lg bg-[#E5A93B]/20 text-[#B47C18]">
              <Users className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#1B4D3E]">+48</span>
          </div>
          <p className="text-[10px] font-bold text-[#5A554E] uppercase tracking-wider">
            Active Traders
          </p>
          <h3 className="font-['Syne'] text-2xl font-extrabold text-[#1C1B1B] mt-0.5">
            1,204
          </h3>
          <p className="text-[10px] text-[#5A554E] mt-1">Currently Engaged</p>
        </div>

        {/* Agent Payouts */}
        <div className="artistic-card p-4 rounded-xl">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 rounded-lg bg-[#2A9D8F]/20 text-[#2A9D8F]">
              <Rocket className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-[#1C1B1B]">On Track</span>
          </div>
          <p className="text-[10px] font-bold text-[#5A554E] uppercase tracking-wider">
            Agent Payouts
          </p>
          <h3 className="font-['Syne'] text-2xl font-extrabold text-[#1C1B1B] mt-0.5">
            ₦842K
          </h3>
          <p className="text-[10px] text-[#5A554E] mt-1">Due in 4 days</p>
        </div>
      </section>

      {/* DASHBOARD BODY split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Main Left Column (Agents Table & Disbursement) */}
        <div className="lg:col-span-2 space-y-5">
          {/* Top Performing Agents */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#1c1b1b]">
                Top Performing Agents
              </h4>
              <span className="text-xs font-bold text-[#00796B]">Zone Leaders</span>
            </div>

            <div className="bg-white rounded-xl border border-[#bfc9c4]/60 overflow-x-auto shadow-2xs">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="bg-[#f6f3f2] border-b border-[#bfc9c4]/60 text-[11px] font-bold text-[#3f4945] uppercase">
                    <th className="px-4 py-3">Agent Name</th>
                    <th className="px-4 py-3">Collections</th>
                    <th className="px-4 py-3">Trust Score</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#bfc9c4]/30 text-xs">
                  <tr className="hover:bg-[#f6f3f2]/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-[#004d40] text-white flex items-center justify-center font-bold text-[10px]">
                          CO
                        </div>
                        <span className="font-bold text-[#1c1b1b]">Chidi Okafor</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-bold text-[#1E293B]">₦1,240,000</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-[#f0edec] rounded-full overflow-hidden">
                          <div className="h-full bg-[#00796B] w-[96%]" />
                        </div>
                        <span className="font-bold text-[11px]">96%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-[#afefdd] text-[#00201a] text-[10px] font-bold rounded uppercase">
                        Top Performer
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-[#f6f3f2]/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-[#00796B] text-white flex items-center justify-center font-bold text-[10px]">
                          AY
                        </div>
                        <span className="font-bold text-[#1c1b1b]">Amina Yusuf</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-bold text-[#1E293B]">₦980,500</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-[#f0edec] rounded-full overflow-hidden">
                          <div className="h-full bg-[#00796B] w-[89%]" />
                        </div>
                        <span className="font-bold text-[11px]">89%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-[#ebe7e7] text-[#3f4945] text-[10px] font-bold rounded uppercase">
                        Active
                      </span>
                    </td>
                  </tr>

                  <tr className="hover:bg-[#f6f3f2]/50 transition-colors">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-[#F59E0B] text-[#1E293B] flex items-center justify-center font-bold text-[10px]">
                          BP
                        </div>
                        <span className="font-bold text-[#1c1b1b]">Bolaji Peters</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 font-bold text-[#1E293B]">₦720,000</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-[#f0edec] rounded-full overflow-hidden">
                          <div className="h-full bg-[#F59E0B] w-[74%]" />
                        </div>
                        <span className="font-bold text-[11px]">74%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 bg-[#ebe7e7] text-[#3f4945] text-[10px] font-bold rounded uppercase">
                        Active
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Disbursement Summary (Asymmetric Banner) */}
          <div className="bg-[#00342b] text-white p-6 rounded-2xl relative overflow-hidden shadow-md">
            <div className="relative z-10 space-y-2">
              <h4 className="font-['Plus_Jakarta_Sans'] font-bold text-lg text-white">
                Disbursement Velocity
              </h4>
              <p className="text-xs text-[#7ebdac] max-w-md leading-relaxed">
                94% of collected funds have been disbursed to the main treasury. You have ₦142,000 in pending settlements.
              </p>
              <div className="pt-2 flex gap-3">
                <button
                  onClick={handleSettleNow}
                  disabled={settled}
                  className="bg-[#00796B] text-white px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-opacity-90 active:scale-95 transition-all flex items-center gap-2 shadow-xs"
                >
                  <Rocket className="w-4 h-4" />
                  <span>{settled ? 'Settlement Pending' : 'Settle Now'}</span>
                </button>
                <button
                  onClick={() => triggerToast('Viewing Settlement History')}
                  className="border border-white/30 px-5 py-2.5 rounded-xl font-bold text-xs hover:bg-white/10 transition-all text-white"
                >
                  History
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Sections (Fraud Alerts & Gauge) */}
        <div className="space-y-5">
          {/* Recent Fraud Alerts */}
          <div className="bg-white rounded-xl border border-[#ba1a1a]/30 shadow-2xs flex flex-col overflow-hidden">
            <div className="p-3.5 border-b border-[#bfc9c4]/40 bg-[#ffdad6]/20 flex items-center justify-between">
              <h4 className="font-bold text-xs text-[#ba1a1a] flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-[#ba1a1a]" />
                <span>Recent Fraud Alerts</span>
              </h4>
              <span className="bg-[#ba1a1a] text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                {fraudAlerts.filter((a) => a.status === 'new').length} NEW
              </span>
            </div>

            <div className="p-2 space-y-2">
              {fraudAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-3 rounded-lg border-l-4 transition-colors ${
                    alert.status === 'frozen'
                      ? 'bg-[#f0edec] border-l-[#707975] opacity-60'
                      : alert.status === 'dismissed'
                      ? 'hidden'
                      : 'bg-white border-l-[#ba1a1a] hover:bg-[#ffdad6]/10'
                  }`}
                >
                  <p className="font-bold text-xs text-[#1E293B]">{alert.title}</p>
                  <p className="text-[10px] text-[#3f4945] mt-0.5">{alert.details}</p>

                  {alert.status === 'new' && (
                    <div className="mt-2 flex gap-3 text-[10px]">
                      <button
                        onClick={() => {
                          onFreezeAgent(alert.id);
                          triggerToast(`${alert.agentId} Account Frozen`);
                        }}
                        className="font-bold text-[#ba1a1a] hover:underline uppercase"
                      >
                        Freeze Agent
                      </button>
                      <button
                        onClick={() => {
                          onDismissAlert(alert.id);
                          triggerToast('Alert Dismissed');
                        }}
                        className="font-bold text-[#3f4945] hover:underline uppercase"
                      >
                        Dismiss
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Portfolio Health Gauge */}
          <div className="bg-white p-5 rounded-xl border border-[#bfc9c4]/60 shadow-2xs flex flex-col items-center text-center">
            <h4 className="font-bold text-xs text-[#1c1b1b] mb-4 w-full text-left uppercase tracking-wider">
              Overall Portfolio Health
            </h4>
            <div className="relative w-32 h-32 mb-2">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  fill="transparent"
                  stroke="#ebe7e7"
                  strokeWidth="10"
                />
                <circle
                  cx="64"
                  cy="64"
                  r="52"
                  fill="transparent"
                  stroke="#00796B"
                  strokeWidth="10"
                  strokeDasharray={2 * Math.PI * 52}
                  strokeDashoffset={2 * Math.PI * 52 * (1 - 0.9)}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-[#004D40]">90%</span>
                <span className="text-[10px] font-bold text-[#3f4945] uppercase">Healthy</span>
              </div>
            </div>
            <p className="text-xs text-[#3f4945]">
              Your loan portfolio is outperforming the regional average by{' '}
              <span className="text-[#00796B] font-bold">4.2%</span>.
            </p>
          </div>
        </div>
      </div>

      {/* REGIONAL ACTION NEEDED TABLE */}
      <section className="bg-white border border-[#bfc9c4]/60 rounded-xl overflow-hidden shadow-2xs">
        <div className="p-4 border-b border-[#bfc9c4]/40 flex items-center justify-between">
          <h3 className="font-['Plus_Jakarta_Sans'] font-bold text-sm text-[#1E293B]">
            Action Needed: High Arrears Regional Focus
          </h3>
          <span className="px-3 py-1 bg-[#ffdad6] text-[#93000a] text-[11px] font-bold rounded-full">
            12 CRITICAL ALERTS
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead className="bg-[#f6f3f2] text-[11px] font-bold text-[#3f4945] uppercase">
              <tr>
                <th className="px-4 py-3">Agent / Region</th>
                <th className="px-4 py-3 text-center">Portfolio Quality</th>
                <th className="px-4 py-3">Arrears Amount</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#bfc9c4]/30 text-xs">
              {regionalRisks.map((rr) => (
                <tr key={rr.id} className="hover:bg-[#f6f3f2]/60 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-[#f0edec] flex items-center justify-center font-bold text-[#004D40] text-xs">
                        {rr.code}
                      </div>
                      <div>
                        <p className="font-bold text-[#1c1b1b]">{rr.region}</p>
                        <p className="text-[10px] text-[#3f4945]">Lead: {rr.lead}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-20 h-2 bg-[#f0edec] rounded-full overflow-hidden">
                        <div
                          className={`h-full ${
                            rr.healthPercent < 70
                              ? 'bg-[#D32F2F]'
                              : rr.healthPercent < 80
                              ? 'bg-[#F59E0B]'
                              : 'bg-[#00796B]'
                          }`}
                          style={{ width: `${rr.healthPercent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-bold">{rr.healthPercent}% Health</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-bold text-[#1E293B]">
                    ₦{rr.arrearsAmount.toLocaleString()}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`font-bold text-[10px] px-2 py-0.5 rounded ${
                        rr.status === 'CRITICAL' || rr.status === 'High Risk'
                          ? 'bg-[#ffdad6] text-[#D32F2F]'
                          : 'bg-[#ffddb8] text-[#653e00]'
                      }`}
                    >
                      {rr.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => triggerToast(`Assigned Field Agent Task for ${rr.region}`)}
                      className="px-3 py-1.5 border border-[#00796B] text-[#00796B] font-bold text-[11px] rounded-lg hover:bg-[#00796B]/10 active:scale-95 transition-all"
                    >
                      Assign Task
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Toast Alert */}
      {showToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#1E293B] text-white px-5 py-2.5 rounded-xl shadow-2xl flex items-center gap-2 z-50 text-xs font-bold animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-4 h-4 text-[#94f0df]" />
          <span>{showToast}</span>
        </div>
      )}
    </main>
  );
};
