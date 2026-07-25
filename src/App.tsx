import React, { useState } from 'react';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { TrustScoreHome } from './components/TrustScoreHome';
import { LoanEligibility } from './components/LoanEligibility';
import { ActiveLoanTracker } from './components/ActiveLoanTracker';
import { BusinessDashboard } from './components/BusinessDashboard';
import { AjoCircles } from './components/AjoCircles';
import { AgentReports } from './components/AgentReports';
import { SecurityFlow } from './components/SecurityFlow';
import { InviteMemberModal } from './components/InviteMemberModal';
import { NotificationsModal } from './components/NotificationsModal';

import {
  initialUserProfile,
  sampleLoanOffer,
  initialActiveLoan,
  sampleAjoCircles,
  sampleFinancialRecords,
  sampleFraudAlerts,
  sampleRegionalRisks
} from './data/initialData';
import {
  ActiveTab,
  UserProfile,
  LoanOffer,
  ActiveLoanData,
  AjoCircle,
  FinancialRecord,
  FraudAlert,
  RegionalRisk
} from './types';

export default function App() {
  const [user, setUser] = useState<UserProfile>(initialUserProfile);
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [loansSubView, setLoansSubView] = useState<'eligibility' | 'active'>('eligibility');

  const [loanOffer] = useState<LoanOffer>(sampleLoanOffer);
  const [activeLoan, setActiveLoan] = useState<ActiveLoanData>(initialActiveLoan);
  const [ajoCircles, setAjoCircles] = useState<AjoCircle[]>(sampleAjoCircles);
  const [financialRecords, setFinancialRecords] = useState<FinancialRecord[]>(sampleFinancialRecords);
  const [fraudAlerts, setFraudAlerts] = useState<FraudAlert[]>(sampleFraudAlerts);
  const [regionalRisks] = useState<RegionalRisk[]>(sampleRegionalRisks);

  // Modals state
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);

  // Handlers for state updates
  const handleDisburseLoan = (principalAmount: number) => {
    setUser((prev) => ({
      ...prev,
      walletBalance: prev.walletBalance + principalAmount,
      trustScore: Math.min(prev.maxScore, prev.trustScore + 20)
    }));
    setLoansSubView('active');
  };

  const handlePayLoanEarly = (amount: number) => {
    setUser((prev) => ({
      ...prev,
      walletBalance: Math.max(0, prev.walletBalance - amount),
      trustScore: Math.min(prev.maxScore, prev.trustScore + 12)
    }));

    setActiveLoan((prev) => ({
      ...prev,
      repaidAmount: prev.repaidAmount + amount,
      history: [
        {
          id: `tx_${Date.now()}`,
          type: 'early',
          label: 'Early Repayment',
          date: 'Just Now',
          amount: -amount
        },
        ...prev.history
      ]
    }));
  };

  const handleAddFinancialRecord = (newRec: Omit<FinancialRecord, 'id' | 'date'>) => {
    const record: FinancialRecord = {
      ...newRec,
      id: `rec_${Date.now()}`,
      date: 'Today'
    };

    setFinancialRecords((prev) => [record, ...prev]);

    setUser((prev) => ({
      ...prev,
      walletBalance:
        record.type === 'income'
          ? prev.walletBalance + record.amount
          : Math.max(0, prev.walletBalance - record.amount)
    }));
  };

  const handleContributeAjo = (circleId: string, amount: number) => {
    setUser((prev) => ({
      ...prev,
      walletBalance: Math.max(0, prev.walletBalance - amount),
      trustScore: Math.min(prev.maxScore, prev.trustScore + 5)
    }));

    setAjoCircles((prev) =>
      prev.map((c) => {
        if (c.id === circleId) {
          return {
            ...c,
            totalPot: c.totalPot + amount,
            members: c.members.map((m) =>
              m.id === 'm1'
                ? { ...m, paidToday: true, paidTimeText: 'Paid Just Now' }
                : m
            )
          };
        }
        return c;
      })
    );
  };

  const handleSendInvite = (targetName: string) => {
    setUser((prev) => ({
      ...prev,
      trustScore: Math.min(prev.maxScore, prev.trustScore + 10),
      referralPoints: prev.referralPoints + 50
    }));
  };

  const handleFreezeAgent = (alertId: string) => {
    setFraudAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: 'frozen' } : a))
    );
  };

  const handleDismissAlert = (alertId: string) => {
    setFraudAlerts((prev) =>
      prev.map((a) => (a.id === alertId ? { ...a, status: 'dismissed' } : a))
    );
  };

  const handleUpdateBiometrics = (enabled: boolean) => {
    setUser((prev) => ({ ...prev, isBiometricEnabled: enabled }));
  };

  const handleLogout = () => {
    alert('Logged out. Session terminated safely.');
    setActiveTab('home');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1c1b1b] flex flex-col font-['Inter'] relative selection:bg-[#00796B] selection:text-white">
      {/* Top Fixed App Bar */}
      <Header
        user={user}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        unreadCount={unreadNotifications}
      />

      {/* Main Tab Views */}
      <div className="flex-1">
        {activeTab === 'home' && (
          <TrustScoreHome
            user={user}
            setActiveTab={setActiveTab}
            onCheckLoanEligibility={() => {
              setActiveTab('loans');
              setLoansSubView('eligibility');
            }}
            onOpenInvite={() => setIsInviteModalOpen(true)}
          />
        )}

        {activeTab === 'loans' && (
          <>
            {loansSubView === 'eligibility' ? (
              <LoanEligibility
                offer={loanOffer}
                onDisburse={handleDisburseLoan}
                onBackToHome={() => setActiveTab('home')}
                onViewActiveLoan={() => setLoansSubView('active')}
              />
            ) : (
              <ActiveLoanTracker
                activeLoan={activeLoan}
                onPayEarly={handlePayLoanEarly}
                onOpenEligibility={() => setLoansSubView('eligibility')}
              />
            )}
          </>
        )}

        {activeTab === 'ajo' && (
          <AjoCircles
            circles={ajoCircles}
            onOpenInviteModal={() => setIsInviteModalOpen(true)}
            onContribute={handleContributeAjo}
          />
        )}

        {activeTab === 'business' && (
          <BusinessDashboard
            financialRecords={financialRecords}
            onAddRecord={handleAddFinancialRecord}
          />
        )}

        {activeTab === 'reports' && (
          <AgentReports
            fraudAlerts={fraudAlerts}
            regionalRisks={regionalRisks}
            onFreezeAgent={handleFreezeAgent}
            onDismissAlert={handleDismissAlert}
          />
        )}

        {(activeTab === 'security' || activeTab === 'referrals') && (
          <SecurityFlow
            user={user}
            onUpdateBiometrics={handleUpdateBiometrics}
            onLogout={handleLogout}
            initialSubScreen={activeTab === 'referrals' ? 'referrals' : 'settings'}
          />
        )}
      </div>

      {/* Fixed Bottom Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Global Modals */}
      <InviteMemberModal
        isOpen={isInviteModalOpen}
        onClose={() => setIsInviteModalOpen(false)}
        onSendInvite={handleSendInvite}
      />

      <NotificationsModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        onClear={() => setUnreadNotifications(0)}
      />
    </div>
  );
}
