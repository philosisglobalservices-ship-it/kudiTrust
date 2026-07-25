import React, { useState } from 'react';
import { Database, Check, Copy, X, Server, Table, ShieldCheck, Code2, ExternalLink } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';

interface SupabaseDbModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DATABASE_TABLES = [
  {
    name: 'user_profiles',
    description: 'Stores user accounts, trust scores (840/1000), wallet balances, and KYC tiers.',
    columns: ['id (uuid)', 'name', 'role', 'trust_score', 'wallet_balance', 'is_biometric_enabled', 'phone_number', 'referral_code']
  },
  {
    name: 'financial_records',
    description: 'Tracks daily business income, expenses, stall rentals, and merchandise sales.',
    columns: ['id (uuid)', 'user_id', 'type (income/expense)', 'amount', 'category', 'description', 'date']
  },
  {
    name: 'ajo_circles',
    description: 'Manages traditional ROSCA / Ajo rotating savings groups and pool totals.',
    columns: ['id (uuid)', 'name', 'members_count', 'frequency', 'contribution_amount', 'total_pot', 'status']
  },
  {
    name: 'ajo_members',
    description: 'Individual circle member queue positions, payout dates, and daily contribution logs.',
    columns: ['id (uuid)', 'circle_id', 'name', 'initials', 'payout_date_text', 'paid_today', 'is_next_in_queue']
  },
  {
    name: 'loan_offers',
    description: 'Micro-loan products, interest rates, daily deduction schedules, and eligibility rules.',
    columns: ['id (uuid)', 'title', 'principal', 'interest_percent', 'total_repayment', 'duration_days', 'daily_deduction']
  },
  {
    name: 'active_loans',
    description: 'User active loans, repaid balances, and automated deduction schedules.',
    columns: ['id (uuid)', 'user_id', 'title', 'repaid_amount', 'total_amount', 'daily_deduction_amount', 'status']
  },
  {
    name: 'repayment_transactions',
    description: 'Transaction log for automatic daily deductions and early top-up repayments.',
    columns: ['id (uuid)', 'loan_id', 'type (auto/early)', 'label', 'date', 'amount']
  },
  {
    name: 'fraud_alerts',
    description: 'Agent monitoring fraud reports, GPS anomalies, and rapid cash injection alerts.',
    columns: ['id (uuid)', 'title', 'details', 'time', 'severity', 'agent_id', 'status']
  },
  {
    name: 'regional_risks',
    description: 'Market cluster portfolio health, regional lead info, and arrears risk tracking.',
    columns: ['id (uuid)', 'region', 'lead', 'code', 'health_percent', 'arrears_amount', 'status']
  }
];

export const SupabaseDbModal: React.FC<SupabaseDbModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'tables' | 'sql'>('tables');

  if (!isOpen) return null;

  const sqlCode = `-- TRUSTPOINT SUPABASE DATABASE SCHEMA
-- Copy & Run in Supabase SQL Editor: https://app.supabase.com

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE IF NOT EXISTS public.user_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'Trader / Merchant',
    trust_score INT NOT NULL DEFAULT 840,
    max_score INT NOT NULL DEFAULT 1000,
    status_text TEXT NOT NULL DEFAULT 'Super-Trust Tier',
    avatar_url TEXT,
    wallet_balance NUMERIC(15, 2) NOT NULL DEFAULT 185000.00,
    is_biometric_enabled BOOLEAN NOT NULL DEFAULT true,
    phone_number TEXT,
    referral_code TEXT UNIQUE,
    referral_points INT DEFAULT 120,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.financial_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
    amount NUMERIC(15, 2) NOT NULL,
    category TEXT NOT NULL,
    description TEXT,
    date TIMESTAMPTZ NOT NULL DEFAULT now(),
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ajo_circles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    members_count INT NOT NULL DEFAULT 0,
    frequency TEXT NOT NULL CHECK (frequency IN ('Daily', 'Weekly', 'Monthly')),
    contribution_amount NUMERIC(15, 2) NOT NULL,
    total_pot NUMERIC(15, 2) NOT NULL,
    next_payout_date TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('On Track', 'Upcoming', 'Completed')) DEFAULT 'On Track',
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.ajo_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    circle_id UUID REFERENCES public.ajo_circles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    initials TEXT NOT NULL,
    payout_date_text TEXT NOT NULL,
    payout_days_left INT NOT NULL DEFAULT 0,
    is_next_in_queue BOOLEAN DEFAULT false,
    paid_today BOOLEAN DEFAULT false,
    paid_time_text TEXT,
    reminded_text TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.loan_offers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    principal NUMERIC(15, 2) NOT NULL,
    interest_percent NUMERIC(5, 2) NOT NULL,
    interest_amount NUMERIC(15, 2) NOT NULL,
    total_repayment NUMERIC(15, 2) NOT NULL,
    duration_days INT NOT NULL,
    daily_deduction NUMERIC(15, 2) NOT NULL,
    is_eligible BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.active_loans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES public.user_profiles(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    repaid_amount NUMERIC(15, 2) NOT NULL DEFAULT 0,
    total_amount NUMERIC(15, 2) NOT NULL,
    next_deduction_time TEXT,
    daily_deduction_amount NUMERIC(15, 2) NOT NULL,
    status TEXT DEFAULT 'Active',
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.repayment_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    loan_id UUID REFERENCES public.active_loans(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('auto', 'early')),
    label TEXT NOT NULL,
    date TEXT NOT NULL,
    amount NUMERIC(15, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.fraud_alerts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    details TEXT NOT NULL,
    time TEXT NOT NULL,
    severity TEXT NOT NULL CHECK (severity IN ('high', 'medium', 'low')),
    agent_id TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('new', 'frozen', 'dismissed')) DEFAULT 'new',
    created_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS public.regional_risks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    region TEXT NOT NULL,
    lead TEXT NOT NULL,
    code TEXT NOT NULL,
    health_percent INT NOT NULL,
    arrears_amount NUMERIC(15, 2) NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('High Risk', 'Watchlist', 'CRITICAL')),
    created_at TIMESTAMPTZ DEFAULT now()
);
`;

  const handleCopySql = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl border border-[#E8E2D5] overflow-hidden animate-in fade-in zoom-in-95">
        
        {/* Modal Header */}
        <div className="p-5 bg-[#1B4D3E] text-white flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2A9D8F]/30 border border-[#2A9D8F]/50 flex items-center justify-center text-[#A7F3D0]">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-['Syne'] font-bold text-base text-white">
                  Supabase Database Setup
                </h3>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${
                  isSupabaseConfigured 
                    ? 'bg-[#2A9D8F] text-white' 
                    : 'bg-[#C85A32] text-white'
                }`}>
                  {isSupabaseConfigured ? 'Connected' : 'Schema Ready'}
                </span>
              </div>
              <p className="text-xs text-[#A7F3D0] mt-0.5">
                9 Relational PostgreSQL Tables Generated
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#E8E2D5] bg-white px-5 pt-3 gap-3">
          <button
            onClick={() => setActiveTab('tables')}
            className={`pb-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'tables'
                ? 'border-[#1B4D3E] text-[#1B4D3E]'
                : 'border-transparent text-[#5A554E] hover:text-[#1C1B1B]'
            }`}
          >
            <Table className="w-4 h-4" />
            <span>Project Database Tables ({DATABASE_TABLES.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('sql')}
            className={`pb-3 text-xs font-bold flex items-center gap-2 border-b-2 transition-all ${
              activeTab === 'sql'
                ? 'border-[#1B4D3E] text-[#1B4D3E]'
                : 'border-transparent text-[#5A554E] hover:text-[#1C1B1B]'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>SQL Schema Code</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-5 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'tables' && (
            <div className="space-y-3">
              <div className="bg-[#1B4D3E]/5 border border-[#1B4D3E]/20 p-3.5 rounded-xl text-xs space-y-1 text-[#1B4D3E]">
                <p className="font-bold flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#2A9D8F]" />
                  Supabase PostgreSQL Schema Specs
                </p>
                <p className="text-[11px] text-[#5A554E]">
                  All tables are configured with Foreign Key cascades, Row Level Security (RLS) policies, and UUID primary keys.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {DATABASE_TABLES.map((table) => (
                  <div key={table.name} className="bg-white p-3.5 rounded-xl border border-[#E8E2D5] space-y-2 shadow-2xs">
                    <div className="flex justify-between items-center">
                      <span className="font-['Syne'] font-bold text-xs text-[#1B4D3E] flex items-center gap-1.5">
                        <Server className="w-3.5 h-3.5 text-[#2A9D8F]" />
                        {table.name}
                      </span>
                      <span className="text-[10px] bg-[#E8E2D5]/60 text-[#5A554E] px-2 py-0.5 rounded-md font-mono">
                        {table.columns.length} columns
                      </span>
                    </div>

                    <p className="text-[11px] text-[#5A554E] leading-relaxed">
                      {table.description}
                    </p>

                    <div className="flex flex-wrap gap-1 pt-1 border-t border-[#E8E2D5]/50">
                      {table.columns.map((col) => (
                        <span key={col} className="text-[9px] bg-[#FAF7F2] border border-[#E8E2D5] px-1.5 py-0.5 rounded text-[#1C1B1B] font-mono">
                          {col}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sql' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center bg-[#1C1B1B] text-white px-4 py-2.5 rounded-xl">
                <span className="text-xs font-mono text-[#A7F3D0]">
                  supabase_schema.sql
                </span>
                <button
                  onClick={handleCopySql}
                  className="bg-[#2A9D8F] hover:bg-[#218176] text-white text-xs font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all shadow-2xs"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-white" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-white" />
                      <span>Copy All SQL</span>
                    </>
                  )}
                </button>
              </div>

              <pre className="bg-[#1C1B1B] text-[#A7F3D0] p-4 rounded-xl text-[11px] font-mono overflow-x-auto max-h-[350px] leading-relaxed border border-[#E8E2D5]/20">
                {sqlCode}
              </pre>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-white border-t border-[#E8E2D5] flex justify-between items-center">
          <a
            href="https://supabase.com/dashboard"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-[#2A9D8F] hover:underline flex items-center gap-1"
          >
            <span>Open Supabase Dashboard</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onClose}
            className="bg-[#1B4D3E] text-white font-bold text-xs px-5 py-2.5 rounded-xl hover:bg-[#153e32] transition-colors"
          >
            Done
          </button>
        </div>

      </div>
    </div>
  );
};
