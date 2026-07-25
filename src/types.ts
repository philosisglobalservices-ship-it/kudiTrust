export type ActiveTab = 'home' | 'loans' | 'ajo' | 'business' | 'reports' | 'security' | 'referrals';

export interface UserProfile {
  name: string;
  role: string;
  trustScore: number;
  maxScore: number;
  statusText: string;
  avatarUrl: string;
  walletBalance: number;
  isBiometricEnabled: boolean;
  phoneNumber: string;
  referralCode: string;
  referralPoints: number;
}

export interface LoanOffer {
  id: string;
  title: string;
  principal: number;
  interestPercent: number;
  interestAmount: number;
  totalRepayment: number;
  durationDays: number;
  dailyDeduction: number;
  isEligible: boolean;
}

export interface ActiveLoanData {
  id: string;
  title: string;
  repaidAmount: number;
  totalAmount: number;
  nextDeductionTime: string;
  dailyDeductionAmount: number;
  history: RepaymentTransaction[];
}

export interface RepaymentTransaction {
  id: string;
  type: 'auto' | 'early';
  label: string;
  date: string;
  amount: number;
}

export interface AjoMember {
  id: string;
  name: string;
  initials: string;
  avatarUrl?: string;
  payoutDateText: string;
  payoutDaysLeft: number;
  isNextInQueue?: boolean;
  paidToday?: boolean;
  paidTimeText?: string;
  remindedText?: string;
}

export interface AjoCircle {
  id: string;
  name: string;
  membersCount: number;
  frequency: 'Daily' | 'Weekly' | 'Monthly';
  contributionAmount: number;
  totalPot: number;
  nextPayoutDate: string;
  status: 'On Track' | 'Upcoming' | 'Completed';
  members: AjoMember[];
}

export interface FinancialRecord {
  id: string;
  type: 'income' | 'expense';
  amount: number;
  category: string;
  description: string;
  date: string;
}

export interface FraudAlert {
  id: string;
  title: string;
  details: string;
  time: string;
  severity: 'high' | 'medium' | 'low';
  agentId: string;
  status: 'new' | 'frozen' | 'dismissed';
}

export interface RegionalRisk {
  id: string;
  region: string;
  lead: string;
  code: string;
  healthPercent: number;
  arrearsAmount: number;
  status: 'High Risk' | 'Watchlist' | 'CRITICAL';
}
