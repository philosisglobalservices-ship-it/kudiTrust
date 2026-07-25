import { UserProfile, LoanOffer, ActiveLoanData, AjoCircle, FinancialRecord, FraudAlert, RegionalRisk } from '../types';

export const initialUserProfile: UserProfile = {
  name: "Mama Tunde",
  role: "Verified Merchant Trader",
  trustScore: 850,
  maxScore: 1000,
  statusText: "Excellent Status",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDTp8AC-oFzKAxcMem5G6D7N94gHEYgF0LwjWpNA8PvYY3LSEequgpnLFliavAHv7ECspWw7Mq_R3KHXhF2MYQlHUNwfJ5r-sAsRZq2WcO0-DZJuPWjkkOTT1AAliRjSbfF97sA8O5UdeQCToGXxfZ9NEz4v8DaRh8kfZAjEQ0-77Zy508xSJIA-RAKG3aefENu9Ma26Y8ATDMQUNkDQorIk_3HQsaDXmscur_LGwlmkfDZZvl48WIj3rhp449lmJ0CwT7Az3_WsRs",
  walletBalance: 125400,
  isBiometricEnabled: true,
  phoneNumber: "+234 803 442 8991",
  referralCode: "PS-MAMA-42",
  referralPoints: 45
};

export const sampleLoanOffer: LoanOffer = {
  id: "loan_offer_50k",
  title: "Inventory Expansion Loan",
  principal: 50000,
  interestPercent: 15,
  interestAmount: 7500,
  totalRepayment: 57500,
  durationDays: 60,
  dailyDeduction: 1000,
  isEligible: true
};

export const initialActiveLoan: ActiveLoanData = {
  id: "882",
  title: "Inventory Expansion Loan #882",
  repaidAmount: 25000,
  totalAmount: 57500,
  nextDeductionTime: "Today, 8:00 AM",
  dailyDeductionAmount: 1000,
  history: [
    {
      id: "tx_1",
      type: "auto",
      label: "Daily Auto-Deduction",
      date: "Oct 24, 2023 • 08:00 AM",
      amount: -2500
    },
    {
      id: "tx_2",
      type: "auto",
      label: "Daily Auto-Deduction",
      date: "Oct 23, 2023 • 08:00 AM",
      amount: -2500
    },
    {
      id: "tx_3",
      type: "early",
      label: "Early Repayment",
      date: "Oct 22, 2023 • 04:15 PM",
      amount: -10000
    }
  ]
};

export const sampleAjoCircles: AjoCircle[] = [
  {
    id: "circle_1",
    name: "Market Women Association",
    membersCount: 24,
    frequency: "Daily",
    contributionAmount: 1000,
    totalPot: 24000,
    nextPayoutDate: "Oct 24",
    status: "On Track",
    members: [
      {
        id: "m1",
        name: "Mama Tunde",
        initials: "MT",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDM1PF3Gxvd5UvOs6Bea-52G0uEOvE3WP7VbInNEABlzdHMfuVhqmWY6EEK1qxbRLp0VVNuGBa8NskU7lq2k6uQmIF0bQM2dedbGZh3_-w_NE7xQlGCXRVr5feKLgHOLQYMAyjPIq5Es-0VLXtcmEoH50vji7sMQRMwSRY-S9pDuhlhJ6b7LP_XaCoBuMDpNWf0cZVpzVvJQTc2PEVJxqyO2LKYCUFdQpt129y245P2NFJblDBFH2H9dJYzETVXrckth0uGDseJUhg",
        payoutDateText: "In 2 Days",
        payoutDaysLeft: 2,
        isNextInQueue: true,
        paidToday: true,
        paidTimeText: "08:15 AM"
      },
      {
        id: "m2",
        name: "Iya Bolu",
        initials: "IB",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9Qgb6hjWe1qtpxWnhqpkxIeptfS4RCV6jyFxIQ_flfznPZptvbciw81ma7_hq966PMW89s3Lh0u-_amHiAzQv-XiJntYr6SopUAUXaSKH3Y7jBmMmjgXY5Meg9tNLpnLc4O_h6XSEBvDq8DIcTiKRgxBG3qLrC-SMN_gZFLYODOKZ3HMTQeowNO3ZVt2q1sQOW84fPuUn-l5umvs_Y8MrlXb6HpBuPVISE8i_-6UD-YDRjbrGHh9IyFPlesbQVrTxtRLthPeQglA",
        payoutDateText: "In 5 Days",
        payoutDaysLeft: 5,
        paidToday: true,
        paidTimeText: "09:00 AM"
      },
      {
        id: "m3",
        name: "Aisha Sani",
        initials: "AS",
        payoutDateText: "In 8 Days",
        payoutDaysLeft: 8,
        paidToday: true,
        paidTimeText: "Paid at 08:45 AM"
      },
      {
        id: "m4",
        name: "Florence Kalu",
        initials: "FK",
        payoutDateText: "In 11 Days",
        payoutDaysLeft: 11,
        paidToday: false,
        remindedText: "Reminded 2h ago"
      },
      {
        id: "m5",
        name: "Blessing Okoro",
        initials: "BO",
        payoutDateText: "In 14 Days",
        payoutDaysLeft: 14,
        paidToday: true,
        paidTimeText: "Paid at 10:12 AM"
      }
    ]
  },
  {
    id: "circle_2",
    name: "Keke Owners Group",
    membersCount: 10,
    frequency: "Weekly",
    contributionAmount: 5000,
    totalPot: 50000,
    nextPayoutDate: "Nov 02",
    status: "Upcoming",
    members: [
      {
        id: "km1",
        name: "Baba Jide",
        initials: "BJ",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCkIBPQAFphjEG0L1xhLKshPiqd_eNPGjdk31rmLfynWCs5YOWq1RPzvxqMPDcJ_F7Yfo2l05cwgt_WUaWeB1dttyHg1jKhgvL7g8gpxCF1sF-MMyXEvL6x7E2F_UAPMmSIzzx47FtisZFlsr1SQbE0kQuVzuGvkxAbZPEFeuXvcA7E49PjZ_0sjINgl_zMizvi1inmbeaZlusLf-BwOvrdxPlpOSCwqJOW0BM6sgvU_bisjoZ6NPvMgxEx0OSRli5GnBjKnvi4CS4",
        payoutDateText: "In 6 Days",
        payoutDaysLeft: 6,
        paidToday: true
      },
      {
        id: "km2",
        name: "Kelechi Obi",
        initials: "KO",
        avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhcMLiDrJ6FOMjb5h2XL2R9IYCOA8aeMka8z91bX4-uebTzcL0V-urDcnrOR5_XXleX80txjT0Z6xwvTg8V3jbdQtkQgBAUz0FGHZx14DsrFadGEfJZ11SA8EK58Pc-iKVkYXAESjlcXVlS5spqCqOAcBSLUnAaDSycHsOyi3KR7OlXmx_Dj4jvQ5SpXMiZKKpGgsADb7Ia2uoEVUzk3qBEZgw_l1trULhkBDCWeJEf5Y39yhLOz4sSRG2hYcSRAoeqv7kejK8wGA",
        payoutDateText: "In 13 Days",
        payoutDaysLeft: 13,
        paidToday: false
      }
    ]
  }
];

export const sampleFinancialRecords: FinancialRecord[] = [
  {
    id: "rec_1",
    type: "income",
    amount: 5000,
    category: "Store Sales",
    description: "Morning market sales",
    date: "Today"
  },
  {
    id: "rec_2",
    type: "expense",
    amount: 2500,
    category: "Transport & Restock",
    description: "Keke delivery fee",
    date: "Today"
  }
];

export const sampleFraudAlerts: FraudAlert[] = [
  {
    id: "fa_1",
    title: "PIN mismatch - Agent 082",
    details: "2 attempts • ₦45,000 transaction • 14:02",
    time: "14:02",
    severity: "high",
    agentId: "Agent 082",
    status: "new"
  },
  {
    id: "fa_2",
    title: "Unusual Velocity - Agent 114",
    details: "5 withdrawals within 2 mins • 13:45",
    time: "13:45",
    severity: "high",
    agentId: "Agent 114",
    status: "new"
  },
  {
    id: "fa_3",
    title: "GPS Offset Detected",
    details: "Agent 012 operating outside zone • 12:30",
    time: "12:30",
    severity: "medium",
    agentId: "Agent 012",
    status: "new"
  }
];

export const sampleRegionalRisks: RegionalRisk[] = [
  {
    id: "reg_1",
    region: "Kano Central Cluster",
    lead: "Ibrahim Yusuf",
    code: "KA",
    healthPercent: 72,
    arrearsAmount: 1420000,
    status: "High Risk"
  },
  {
    id: "reg_2",
    region: "Aba Market West",
    lead: "Chioma Okoro",
    code: "AB",
    healthPercent: 81,
    arrearsAmount: 890500,
    status: "Watchlist"
  },
  {
    id: "reg_3",
    region: "Lagos Mainland II",
    lead: "Tunde Balogun",
    code: "LA",
    healthPercent: 65,
    arrearsAmount: 2100000,
    status: "CRITICAL"
  }
];
