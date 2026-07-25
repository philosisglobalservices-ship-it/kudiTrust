import React, { useState } from 'react';
import {
  Fingerprint,
  Lock,
  Phone,
  Timer,
  Smartphone,
  ShieldCheck,
  LogOut,
  ChevronRight,
  Copy,
  CheckCircle2,
  Share2,
  Sparkles,
  Users,
  Award,
  ArrowRight,
  Check,
  Zap,
  HelpCircle,
  Delete
} from 'lucide-react';
import { UserProfile } from '../types';

interface SecurityFlowProps {
  user: UserProfile;
  onUpdateBiometrics: (enabled: boolean) => void;
  onLogout: () => void;
  initialSubScreen?: 'settings' | 'pin' | 'biometrics' | 'referrals';
}

export const SecurityFlow: React.FC<SecurityFlowProps> = ({
  user,
  onUpdateBiometrics,
  onLogout,
  initialSubScreen = 'settings'
}) => {
  const [subScreen, setSubScreen] = useState<'settings' | 'pin' | 'biometrics' | 'referrals'>(
    initialSubScreen
  );

  // PIN verification keypad state
  const [pinDigits, setPinDigits] = useState<string>('');
  const [pinError, setPinError] = useState(false);
  const [pinVerified, setPinErrorVerified] = useState(false);

  // Security toggles
  const [rememberDevice, setRememberDevice] = useState(true);
  const [securityAlerts, setSecurityAlerts] = useState(true);
  const [sessionTimeout, setSessionTimeout] = useState('5 mins');

  // Copy code feedback toast
  const [copyToast, setCopyToast] = useState(false);

  const handleKeypadPress = (val: string) => {
    if (pinDigits.length < 4) {
      const nextPin = pinDigits + val;
      setPinDigits(nextPin);

      if (nextPin.length === 4) {
        // Mock verification check
        if (nextPin === '1234' || nextPin === '8829') {
          setPinErrorVerified(true);
          setTimeout(() => {
            setPinErrorVerified(false);
            setPinDigits('');
            setSubScreen('settings');
          }, 1200);
        } else {
          setPinError(true);
          setTimeout(() => {
            setPinError(false);
            setPinDigits('');
          }, 600);
        }
      }
    }
  };

  const handleKeypadDelete = () => {
    if (pinDigits.length > 0) {
      setPinDigits((prev) => prev.slice(0, -1));
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(user.referralCode);
    setCopyToast(true);
    setTimeout(() => setCopyToast(false), 2200);
  };

  return (
    <main className="pt-18 pb-32 px-5 max-w-lg mx-auto space-y-5">
      {/* SubScreen Tabs Navigation */}
      <div className="flex bg-[#E8E2D5]/50 p-1 rounded-xl text-xs font-bold gap-1 mb-2 border border-[#E8E2D5]">
        <button
          onClick={() => setSubScreen('settings')}
          className={`flex-1 py-2 rounded-lg text-center transition-all ${
            subScreen === 'settings' ? 'bg-[#1B4D3E] text-white shadow-2xs' : 'text-[#5A554E]'
          }`}
        >
          Security
        </button>
        <button
          onClick={() => setSubScreen('pin')}
          className={`flex-1 py-2 rounded-lg text-center transition-all ${
            subScreen === 'pin' ? 'bg-[#1B4D3E] text-white shadow-2xs' : 'text-[#5A554E]'
          }`}
        >
          PIN Keypad
        </button>
        <button
          onClick={() => setSubScreen('biometrics')}
          className={`flex-1 py-2 rounded-lg text-center transition-all ${
            subScreen === 'biometrics' ? 'bg-[#1B4D3E] text-white shadow-2xs' : 'text-[#5A554E]'
          }`}
        >
          Biometrics
        </button>
        <button
          onClick={() => setSubScreen('referrals')}
          className={`flex-1 py-2 rounded-lg text-center transition-all ${
            subScreen === 'referrals' ? 'bg-[#1B4D3E] text-white shadow-2xs' : 'text-[#5A554E]'
          }`}
        >
          Referrals
        </button>
      </div>

      {/* 1. SECURITY SETTINGS SCREEN */}
      {subScreen === 'settings' && (
        <div className="space-y-5 animate-in fade-in">
          {/* Status Header Graphic */}
          <section className="relative overflow-hidden rounded-2xl bg-[#1B4D3E] p-6 text-white h-36 flex flex-col justify-end shadow-md border border-[#2A9D8F]/30">
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 mb-1 text-[#E5A93B]">
                <ShieldCheck className="w-5 h-5 fill-[#E5A93B]" />
                <p className="font-bold text-[11px] uppercase tracking-wider text-[#A7F3D0]">
                  SECURITY STATUS
                </p>
              </div>
              <h2 className="font-['Syne'] font-bold text-xl text-white">
                Your account is well protected
              </h2>
            </div>
          </section>

          {/* Authentication Section */}
          <section className="space-y-2">
            <h3 className="text-[11px] font-bold text-[#5A554E] uppercase tracking-widest px-1">
              Authentication
            </h3>
            <div className="artistic-card rounded-xl divide-y divide-[#E8E2D5]">
              {/* Biometric Login Toggle */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E8E2D5]/50 flex items-center justify-center text-[#1B4D3E]">
                    <Fingerprint className="w-5 h-5 text-[#1B4D3E]" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#1C1B1B]">Biometric Login</p>
                    <p className="text-[11px] text-[#5A554E]">Use fingerprint or face ID</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={user.isBiometricEnabled}
                    onChange={(e) => onUpdateBiometrics(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#E8E2D5] rounded-full peer peer-checked:bg-[#1B4D3E] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                </label>
              </div>

              {/* Change PIN */}
              <button
                onClick={() => setSubScreen('pin')}
                className="w-full flex items-center justify-between p-4 hover:bg-[#E8E2D5]/30 transition-colors text-left"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E8E2D5]/50 flex items-center justify-center text-[#1B4D3E]">
                    <Lock className="w-5 h-5 text-[#1B4D3E]" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#1C1B1B]">Change PIN</p>
                    <p className="text-[11px] text-[#5A554E]">Last updated 2 months ago</p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-[#5A554E]" />
              </button>

              {/* Phone Number */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#E8E2D5]/50 flex items-center justify-center text-[#1B4D3E]">
                    <Phone className="w-5 h-5 text-[#1B4D3E]" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#1C1B1B]">Phone Number</p>
                    <p className="text-[11px] text-[#5A554E]">{user.phoneNumber}</p>
                  </div>
                </div>
                <span className="artistic-badge-emerald text-[10px] font-bold px-2 py-0.5 rounded">
                  Verified
                </span>
              </div>
            </div>
          </section>

          {/* App Security Section */}
          <section className="space-y-2">
            <h3 className="text-[11px] font-bold text-[#707975] uppercase tracking-widest px-1">
              App Security
            </h3>
            <div className="bg-white rounded-xl border border-[#bfc9c4]/60 divide-y divide-[#bfc9c4]/40 shadow-2xs">
              {/* Session Timeout */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#f6f3f2] flex items-center justify-center text-[#00342b]">
                    <Timer className="w-5 h-5 text-[#004D40]" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#1c1b1b]">Session Timeout</p>
                    <p className="text-[11px] text-[#3f4945]">Lock app after inactivity</p>
                  </div>
                </div>
                <select
                  value={sessionTimeout}
                  onChange={(e) => setSessionTimeout(e.target.value)}
                  className="bg-transparent text-xs font-bold text-[#004D40] border-none focus:outline-none text-right cursor-pointer"
                >
                  <option value="2 mins">2 mins</option>
                  <option value="5 mins">5 mins</option>
                  <option value="10 mins">10 mins</option>
                </select>
              </div>

              {/* Remember Device */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#f6f3f2] flex items-center justify-center text-[#00342b]">
                    <Smartphone className="w-5 h-5 text-[#004D40]" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#1c1b1b]">Remember Device</p>
                    <p className="text-[11px] text-[#3f4945]">Samsung Galaxy S21 / Android</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberDevice}
                    onChange={(e) => setRememberDevice(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#bfc9c4] rounded-full peer peer-checked:bg-[#004D40] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                </label>
              </div>

              {/* Security Alerts Toggle */}
              <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-[#f6f3f2] flex items-center justify-center text-[#00342b]">
                    <ShieldCheck className="w-5 h-5 text-[#004D40]" />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-[#1c1b1b]">Security Alerts</p>
                    <p className="text-[11px] text-[#3f4945]">Notify on suspicious logins</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={securityAlerts}
                    onChange={(e) => setSecurityAlerts(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-[#bfc9c4] rounded-full peer peer-checked:bg-[#004D40] after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                </label>
              </div>
            </div>
          </section>

          {/* Logout Action */}
          <div className="pt-3 text-center">
            <button
              onClick={onLogout}
              className="w-full h-12 border-2 border-[#D32F2F] text-[#D32F2F] font-bold text-sm rounded-xl flex items-center justify-center gap-2 hover:bg-[#ffdad6]/20 active:scale-[0.98] transition-all"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout Account</span>
            </button>
            <p className="text-[10px] text-[#707975] mt-2">
              Version 2.4.1 (Build 890 - KudiTrust Secure OS)
            </p>
          </div>
        </div>
      )}

      {/* 2. PIN KEYPAD SCREEN */}
      {subScreen === 'pin' && (
        <div className="flex flex-col items-center justify-center pt-4 space-y-6 animate-in fade-in">
          <div className="text-center space-y-2">
            <div className="bg-[#004d40]/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-2 text-[#004D40]">
              <Lock className="w-8 h-8" />
            </div>
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#1c1b1b]">
              Enter Transaction PIN
            </h2>
            <p className="text-xs text-[#3f4945]">
              Confirm your identity to authorize transactions securely. (Default PIN: 1234)
            </p>
          </div>

          {/* PIN Dots */}
          <div className={`flex gap-5 my-4 ${pinError ? 'shake' : ''}`}>
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className={`w-4 h-4 rounded-full border-2 transition-all ${
                  i < pinDigits.length
                    ? pinVerified
                      ? 'bg-[#00796B] border-[#00796B] scale-110'
                      : pinError
                      ? 'bg-[#D32F2F] border-[#D32F2F]'
                      : 'bg-[#00342b] border-[#00342b] scale-110'
                    : 'border-[#bfc9c4]'
                }`}
              />
            ))}
          </div>

          {pinVerified && (
            <div className="text-xs font-bold text-[#00796B] flex items-center gap-1.5 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              <span>PIN Verified Successfully!</span>
            </div>
          )}

          {/* Keypad 0-9 */}
          <div className="grid grid-cols-3 gap-4 w-full max-w-[280px]">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((num) => (
              <button
                key={num}
                onClick={() => handleKeypadPress(num)}
                className="h-14 w-14 mx-auto rounded-full bg-white border border-[#bfc9c4]/40 font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#00342b] active:bg-[#f0edec] active:scale-90 transition-all shadow-2xs flex items-center justify-center"
              >
                {num}
              </button>
            ))}
            <div className="h-14 w-14" />
            <button
              onClick={() => handleKeypadPress('0')}
              className="h-14 w-14 mx-auto rounded-full bg-white border border-[#bfc9c4]/40 font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#00342b] active:bg-[#f0edec] active:scale-90 transition-all shadow-2xs flex items-center justify-center"
            >
              0
            </button>
            <button
              onClick={handleKeypadDelete}
              className="h-14 w-14 mx-auto rounded-full bg-[#f6f3f2] border border-[#bfc9c4]/40 text-[#3f4945] active:scale-90 transition-all shadow-2xs flex items-center justify-center"
              title="Backspace"
            >
              <Delete className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={() => alert('PIN Reset OTP sent to registered phone number.')}
            className="text-xs font-bold text-[#00796B] hover:underline pt-2"
          >
            Forgot PIN?
          </button>
        </div>
      )}

      {/* 3. BIOMETRICS ACTIVATION SCREEN */}
      {subScreen === 'biometrics' && (
        <div className="flex flex-col items-center pt-2 space-y-6 animate-in fade-in">
          {/* Main Visual Container */}
          <div className="relative w-full aspect-square max-w-[240px] bg-white border border-[#bfc9c4]/40 rounded-3xl flex items-center justify-center shadow-xs overflow-hidden">
            <div className="relative z-10 w-28 h-28 flex items-center justify-center bg-[#f6f3f2] rounded-2xl shadow-xs border border-[#bfc9c4]/30">
              <Fingerprint className="w-20 h-20 text-[#00796B]" />
              <div className="absolute -top-2 -right-2 bg-[#F59E0B] p-1.5 rounded-xl shadow-md text-white">
                <Lock className="w-4 h-4" />
              </div>
            </div>
          </div>

          <div className="text-center px-4 space-y-2">
            <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-xl text-[#00342b]">
              Secure your wallet with Biometrics
            </h1>
            <p className="text-xs text-[#3f4945] leading-relaxed max-w-xs mx-auto">
              Enable fingerprint or Face ID for faster, safer logins and instant transaction approvals.
            </p>
          </div>

          {/* Info Grid (Bento Style) */}
          <div className="grid grid-cols-2 gap-3 w-full">
            <div className="bg-[#f6f3f2] p-3.5 rounded-xl border border-[#bfc9c4]/30">
              <div className="flex items-center gap-1.5 mb-1 text-[#00796B]">
                <Zap className="w-4 h-4" />
                <span className="font-bold text-xs text-[#00342b]">Fast Access</span>
              </div>
              <p className="text-[11px] text-[#3f4945]">Bypass PIN entry for daily checks.</p>
            </div>

            <div className="bg-[#f6f3f2] p-3.5 rounded-xl border border-[#bfc9c4]/30">
              <div className="flex items-center gap-1.5 mb-1 text-[#00796B]">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-bold text-xs text-[#00342b]">Bank Grade</span>
              </div>
              <p className="text-[11px] text-[#3f4945]">Data never leaves this device.</p>
            </div>
          </div>

          <div className="w-full space-y-2 pt-2">
            <button
              onClick={() => {
                onUpdateBiometrics(!user.isBiometricEnabled);
                alert(`Biometrics ${!user.isBiometricEnabled ? 'Enabled' : 'Disabled'}`);
              }}
              className="w-full h-12 bg-[#004D40] text-white rounded-xl font-bold text-sm shadow-md hover:bg-[#00342b] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Fingerprint className="w-5 h-5" />
              <span>{user.isBiometricEnabled ? 'Disable Biometrics' : 'Enable Biometrics'}</span>
            </button>

            <button
              onClick={() => setSubScreen('settings')}
              className="w-full h-10 text-xs font-bold text-[#707975] hover:underline"
            >
              Not Now
            </button>
          </div>
        </div>
      )}

      {/* 4. REFERRALS HUB ("INVITE & EARN") */}
      {subScreen === 'referrals' && (
        <div className="space-y-5 animate-in fade-in">
          {/* Hero Section: Invite & Earn */}
          <section className="relative bg-[#004d40] rounded-2xl overflow-hidden p-6 text-white text-center shadow-md">
            <div className="relative z-10 flex flex-col items-center">
              <div className="mb-3 bg-white/10 p-3 rounded-full text-[#afefdd]">
                <Sparkles className="w-8 h-8 text-[#F59E0B]" />
              </div>
              <h1 className="font-['Plus_Jakarta_Sans'] font-bold text-xl mb-1 text-white">
                Invite & Earn
              </h1>
              <p className="text-xs text-[#7ebdac] max-w-xs">
                Help your community grow and boost your own Trust Score.
              </p>
            </div>
          </section>

          {/* Referral Code Box */}
          <section className="bg-white border border-[#bfc9c4]/60 rounded-xl p-5 shadow-2xs space-y-4">
            <p className="text-[11px] font-bold text-[#3f4945] uppercase tracking-wider text-center">
              YOUR UNIQUE CODE
            </p>
            <div className="flex items-center justify-between bg-[#f6f3f2] p-3.5 rounded-xl border-2 border-dashed border-[#00796B]">
              <span className="font-['Inter'] font-extrabold text-xl text-[#00342b] tracking-widest">
                {user.referralCode}
              </span>
              <button
                onClick={handleCopyCode}
                className="bg-[#00796B] text-white p-2.5 rounded-lg active:scale-90 transition-transform hover:bg-[#006b5e]"
                title="Copy Code"
              >
                <Copy className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-col gap-2 pt-1">
              <button
                onClick={handleCopyCode}
                className="w-full h-11 bg-[#004D40] text-white font-bold text-xs rounded-xl shadow-xs active:scale-[0.98] transition-all flex items-center justify-center gap-2 hover:bg-[#00342b]"
              >
                <Share2 className="w-4 h-4" />
                <span>Share Invite Link</span>
              </button>
            </div>
          </section>

          {/* Your Progress Section (Bento Style) */}
          <section className="space-y-3">
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#00342b]">
              Your Referral Progress
            </h2>
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 bg-[#613b00] text-white rounded-xl p-4 flex justify-between items-center shadow-2xs">
                <div>
                  <p className="text-[11px] opacity-80 uppercase tracking-wider">
                    Trust Boost Earned
                  </p>
                  <p className="font-['Plus_Jakarta_Sans'] font-extrabold text-2xl text-[#F59E0B]">
                    +{user.referralPoints} pts
                  </p>
                </div>
                <Award className="w-10 h-10 text-[#F59E0B]" />
              </div>

              <div className="bg-white border border-[#bfc9c4]/60 rounded-xl p-3.5 shadow-2xs">
                <p className="text-[11px] text-[#3f4945]">Total Referrals</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-bold text-lg text-[#00342b]">12</span>
                  <Users className="w-4 h-4 text-[#00796B]" />
                </div>
              </div>

              <div className="bg-white border border-[#bfc9c4]/60 rounded-xl p-3.5 shadow-2xs">
                <p className="text-[11px] text-[#3f4945]">Pending Verification</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-bold text-lg text-[#00342b]">3</span>
                  <Timer className="w-4 h-4 text-[#F59E0B]" />
                </div>
              </div>
            </div>
          </section>

          {/* GROW TOGETHER TIERS ROADMAP */}
          <section className="bg-white rounded-xl p-4 border border-[#bfc9c4]/60 shadow-2xs space-y-4">
            <h3 className="font-bold text-xs text-[#00342b] uppercase tracking-wider">
              Referral Tiers Roadmap
            </h3>

            <div className="relative pl-6 space-y-4 border-l-2 border-[#00796B]">
              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#00796B] ring-4 ring-white" />
                <p className="font-bold text-xs text-[#00342b]">Seedling (1-5 referrals)</p>
                <p className="text-[11px] text-[#00796B] font-semibold">+10 Trust Score Bonus</p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#F59E0B] ring-4 ring-white" />
                <p className="font-bold text-xs text-[#00342b]">Sapling (6-15 referrals)</p>
                <p className="text-[11px] text-[#F59E0B] font-semibold">
                  +25 Trust Score & Profile Badge
                </p>
              </div>

              <div className="relative">
                <div className="absolute -left-[31px] top-0 w-4 h-4 rounded-full bg-[#bfc9c4] ring-4 ring-white" />
                <p className="font-bold text-xs text-[#707975]">Oak (15+ referrals)</p>
                <p className="text-[11px] text-[#707975]">Lower Interest Rates & Priority Agent</p>
              </div>
            </div>
          </section>

          {/* Recent Referrals List */}
          <section className="space-y-3">
            <h2 className="font-['Plus_Jakarta_Sans'] font-bold text-base text-[#00342b]">
              Recent Referrals
            </h2>

            <div className="space-y-2">
              <div className="flex items-center justify-between bg-white border border-[#bfc9c4]/60 p-3.5 rounded-xl shadow-2xs text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#004d40] text-white flex items-center justify-center font-bold text-[10px]">
                    MB
                  </div>
                  <div>
                    <p className="font-bold text-[#1c1b1b]">Mama Bisi</p>
                    <p className="text-[10px] text-[#3f4945]">Joined 2 days ago</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-[#afefdd] text-[#00201a] text-[10px] font-bold rounded">
                  VERIFIED
                </span>
              </div>

              <div className="flex items-center justify-between bg-white border border-[#bfc9c4]/60 p-3.5 rounded-xl shadow-2xs text-xs">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#ffddb8] text-[#653e00] flex items-center justify-center font-bold text-[10px]">
                    BJ
                  </div>
                  <div>
                    <p className="font-bold text-[#1c1b1b]">Baba Jide</p>
                    <p className="text-[10px] text-[#3f4945]">Invited 5 days ago</p>
                  </div>
                </div>
                <span className="px-2 py-0.5 bg-[#ffddb8] text-[#653e00] text-[10px] font-bold rounded">
                  PENDING
                </span>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* Copy Toast */}
      {copyToast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-[#1c1b1b] text-white px-5 py-2.5 rounded-full text-xs font-bold shadow-2xl flex items-center gap-2 z-50 animate-in fade-in slide-in-from-bottom-3">
          <CheckCircle2 className="w-4 h-4 text-[#00796B]" />
          <span>Referral Code PS-MAMA-42 Copied!</span>
        </div>
      )}
    </main>
  );
};
