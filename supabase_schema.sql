-- ============================================================
-- SUPABASE DATABASE SCHEMA FOR TRUSTPOINT (AJO & BUSINESS FINANCES)
-- Run this script in the Supabase SQL Editor (https://app.supabase.com)
-- ============================================================

-- Enable UUID extension if not enabled
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. USER PROFILES TABLE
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
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. FINANCIAL RECORDS (INCOME & EXPENSE) TABLE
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

-- 3. AJO CIRCLES TABLE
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

-- 4. AJO CIRCLE MEMBERS TABLE
CREATE TABLE IF NOT EXISTS public.ajo_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    circle_id UUID REFERENCES public.ajo_circles(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    initials TEXT NOT NULL,
    avatar_url TEXT,
    payout_date_text TEXT NOT NULL,
    payout_days_left INT NOT NULL DEFAULT 0,
    is_next_in_queue BOOLEAN DEFAULT false,
    paid_today BOOLEAN DEFAULT false,
    paid_time_text TEXT,
    reminded_text TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 5. LOAN OFFERS TABLE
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

-- 6. ACTIVE LOANS TABLE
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

-- 7. REPAYMENT TRANSACTIONS TABLE
CREATE TABLE IF NOT EXISTS public.repayment_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    loan_id UUID REFERENCES public.active_loans(id) ON DELETE CASCADE,
    type TEXT NOT NULL CHECK (type IN ('auto', 'early')),
    label TEXT NOT NULL,
    date TEXT NOT NULL,
    amount NUMERIC(15, 2) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT now()
);

-- 8. FRAUD ALERTS TABLE (FOR AGENT REPORTS)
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

-- 9. REGIONAL RISKS TABLE (FOR AGENT REPORTS)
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

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- Enabling public access for demonstration; customize per your auth rules
-- ============================================================

ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.financial_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ajo_circles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ajo_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.loan_offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.active_loans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.repayment_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.fraud_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.regional_risks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read/write access to user_profiles" ON public.user_profiles FOR ALL USING (true);
CREATE POLICY "Allow public read/write access to financial_records" ON public.financial_records FOR ALL USING (true);
CREATE POLICY "Allow public read/write access to ajo_circles" ON public.ajo_circles FOR ALL USING (true);
CREATE POLICY "Allow public read/write access to ajo_members" ON public.ajo_members FOR ALL USING (true);
CREATE POLICY "Allow public read/write access to loan_offers" ON public.loan_offers FOR ALL USING (true);
CREATE POLICY "Allow public read/write access to active_loans" ON public.active_loans FOR ALL USING (true);
CREATE POLICY "Allow public read/write access to repayment_transactions" ON public.repayment_transactions FOR ALL USING (true);
CREATE POLICY "Allow public read/write access to fraud_alerts" ON public.fraud_alerts FOR ALL USING (true);
CREATE POLICY "Allow public read/write access to regional_risks" ON public.regional_risks FOR ALL USING (true);

-- ============================================================
-- INITIAL SEED DATA
-- ============================================================

-- Seed Default User Profile
INSERT INTO public.user_profiles (id, name, role, trust_score, max_score, status_text, wallet_balance, is_biometric_enabled, phone_number, referral_code, referral_points)
VALUES ('00000000-0000-0000-0000-000000000001', 'Mama Ngozi', 'Balogun Market Trader', 840, 1000, 'Super-Trust Tier', 185000.00, true, '+234 803 123 4567', 'NGOZI2026', 120)
ON CONFLICT (id) DO NOTHING;

-- Seed Loan Offers
INSERT INTO public.loan_offers (title, principal, interest_percent, interest_amount, total_repayment, duration_days, daily_deduction, is_eligible) VALUES
('Micro Market Restock Loan', 150000, 3.5, 5250, 155250, 30, 5175, true),
('Balogun Shop Expansion Loan', 500000, 4.0, 20000, 520000, 60, 8667, true),
('Emergency Goods Advance', 50000, 2.0, 1000, 51000, 14, 3643, true)
ON CONFLICT DO NOTHING;

-- Seed Active Loan
INSERT INTO public.active_loans (id, user_id, title, repaid_amount, total_amount, next_deduction_time, daily_deduction_amount, status) VALUES
('11111111-1111-1111-1111-111111111111', '00000000-0000-0000-0000-000000000001', 'Market Restock Loan #402', 120000, 150000, 'Today, 6:00 PM', 5000, 'Active')
ON CONFLICT DO NOTHING;

-- Seed Repayment Transactions
INSERT INTO public.repayment_transactions (loan_id, type, label, date, amount) VALUES
('11111111-1111-1111-1111-111111111111', 'auto', 'Daily Auto-Deduction', 'Yesterday', 5000),
('11111111-1111-1111-1111-111111111111', 'early', 'Early Repayment Topup', 'Jul 21, 2026', 15000)
ON CONFLICT DO NOTHING;

-- Seed Financial Records
INSERT INTO public.financial_records (user_id, type, amount, category, description) VALUES
('00000000-0000-0000-0000-000000000001', 'income', 45000, 'Lace Fabric Sales', 'Sold 3 bundles of Ankara and Lace fabric'),
('00000000-0000-0000-0000-000000000001', 'expense', 12000, 'Market Stall Rent', 'Weekly stall fee paid to market union')
ON CONFLICT DO NOTHING;

-- Seed Fraud Alerts
INSERT INTO public.fraud_alerts (title, details, time, severity, agent_id, status) VALUES
('Unusual GPS Location Shift', 'Agent logged collection 42km outside designated market zone.', '12 mins ago', 'high', 'AGT-8821', 'new'),
('Rapid Consecutive Cash Injections', '5 transactions over ₦200,000 logged within 3 minutes.', '1 hour ago', 'medium', 'AGT-4402', 'new')
ON CONFLICT DO NOTHING;

-- Seed Regional Risks
INSERT INTO public.regional_risks (region, lead, code, health_percent, arrears_amount, status) VALUES
('Alaba International', 'Chidi O.', 'LOS-ALB', 62, 1450000, 'High Risk'),
('Kano Kurmi Market', 'Ibrahim M.', 'KAN-KUR', 88, 320000, 'Watchlist'),
('Onitsha Main Market', 'Emeka N.', 'ENU-ONM', 45, 3800000, 'CRITICAL')
ON CONFLICT DO NOTHING;
