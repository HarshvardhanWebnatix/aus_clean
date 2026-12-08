import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  Store,
  User,
  Home,
  AlertCircle,
  Loader2,
} from 'lucide-react';
import { DEMO_ACCOUNTS, useStore } from '../context/StoreContext';
import { PageTransition } from '../components/MotionPrimitives';

const GoogleMark: React.FC = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.49 12.27c0-.79-.07-1.54-.21-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.64v3.02h3.88c2.27-2.09 3.54-5.17 3.54-8.9Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.02c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.12A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.27A7.2 7.2 0 0 1 4.9 12c0-.79.14-1.56.38-2.27V6.61H1.29A12 12 0 0 0 0 12c0 1.94.46 3.77 1.29 5.39l3.99-3.12Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.61l3.99 3.12C6.23 6.88 8.88 4.77 12 4.77Z"
    />
  </svg>
);

const AppleMark: React.FC = () => (
  <svg className="w-4 h-4 shrink-0 fill-current" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
  </svg>
);

type AuthMode = 'login' | 'signup';
type ProviderSheet = 'none' | 'google' | 'phone' | 'magic-link';

export const AuthPage: React.FC<{ initialMode?: AuthMode }> = ({ initialMode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    loginWithCredentials,
    loginWithProvider,
    registerAccount,
    pushToast,
    region: storeRegion,
  } = useStore();

  const resolvedInitial: AuthMode =
    initialMode || (location.pathname.includes('signup') ? 'signup' : 'login');

  const [mode, setMode] = useState<AuthMode>(resolvedInitial);
  const [providerSheet, setProviderSheet] = useState<ProviderSheet>('none');
  const [busyProvider, setBusyProvider] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  // Classic login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  // Sign up fields
  const [signupRole, setSignupRole] = useState<'Home Kitchen' | 'Wholesale Partner'>(
    'Home Kitchen'
  );
  const [signupName, setSignupName] = useState('');
  const [signupEmail, setSignupEmail] = useState('');
  const [signupPhone, setSignupPhone] = useState('+61 ');
  const [signupRegion, setSignupRegion] = useState<'Melbourne' | 'Sydney'>(storeRegion);
  const [signupPassword, setSignupPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);

  // Interactive multi-option sub-flows
  const [customGmail, setCustomGmail] = useState('');
  const [otpPhone, setOtpPhone] = useState('+61 412 345 678');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [magicEmail, setMagicEmail] = useState('');

  useEffect(() => {
    setMode(resolvedInitial);
    setErrorMsg('');
  }, [resolvedInitial]);

  const getPasswordStrength = (pw: string) => {
    let score = 0;
    if (pw.length >= 6) score += 1;
    if (/[A-Z]/.test(pw) && /[0-9]/.test(pw)) score += 1;
    if (/[^A-Za-z0-9]/.test(pw) || pw.length >= 10) score += 1;
    return score;
  };
  const pwStrength = getPasswordStrength(signupPassword);

  const handleDemoFill = (email: string, password: string) => {
    setMode('login');
    setProviderSheet('none');
    setErrorMsg('');
    setLoginEmail(email);
    setLoginPassword(password);
    pushToast('Demo credentials filled! Click Sign In or use 1-Click Login.');
  };

  const handleDemoInstantSignIn = (email: string, password: string) => {
    setBusyProvider(email);
    setTimeout(() => {
      const res = loginWithCredentials(email, password);
      setBusyProvider(null);
      if (res.ok) {
        navigate('/account');
      }
    }, 350);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!loginEmail.trim() || !loginPassword) {
      setErrorMsg('Please enter both your email and password.');
      return;
    }
    const res = loginWithCredentials(loginEmail, loginPassword);
    if (res.ok) {
      navigate('/account');
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    if (!signupName.trim() || !signupEmail.trim() || signupPassword.length < 6) {
      setErrorMsg('Enter full name, valid email, and a password of at least 6 characters.');
      return;
    }
    if (!agreeTerms) {
      setErrorMsg('Please accept the Aus Pure Foods customer privacy & delivery terms.');
      return;
    }

    const res = registerAccount({
      name: signupName,
      email: signupEmail,
      password: signupPassword,
      phone: signupPhone,
      region: signupRegion,
      accountType: signupRole,
    });
    if (res.ok) {
      navigate('/account');
    } else {
      setErrorMsg(res.message);
    }
  };

  const handleQuickOAuth = (
    provider: 'google' | 'apple' | 'phone' | 'magic-link',
    identifier?: string
  ) => {
    setBusyProvider(provider);
    setTimeout(() => {
      loginWithProvider(provider, identifier);
      setBusyProvider(null);
      navigate('/account');
    }, 450);
  };

  const handleSendOtp = () => {
    if (otpPhone.trim().length < 6) {
      setErrorMsg('Please enter a valid Australian mobile number.');
      return;
    }
    setErrorMsg('');
    setOtpSent(true);
    pushToast('SMS verification code sent! Use Demo OTP: 4829');
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim() !== '4829') {
      setErrorMsg('Incorrect verification code. Enter Demo OTP 4829.');
      return;
    }
    setErrorMsg('');
    handleQuickOAuth('phone', otpPhone);
  };

  return (
    <PageTransition>
      <section className="relative py-12 sm:py-16 bg-[#F8FBF9] min-h-[calc(100vh-84px)] flex items-center overflow-hidden">
        {/* Subtle Warm Radial Glows */}
        <div className="pointer-events-none absolute -top-28 -left-28 w-[420px] h-[420px] rounded-full bg-[#018340]/6 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 -right-28 w-[420px] h-[420px] rounded-full bg-[#00A14E]/18 blur-3xl" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* ===============================================================
                LEFT STAGE: BOTANICAL-PINE HERITAGE SHOWCASE & DEMO CREDENTIALS
               =============================================================== */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-br from-[#018340] to-[#006B34] text-white p-7 sm:p-9 border border-[#00A14E] shadow-sm flex flex-col justify-between relative overflow-hidden">
              <div className="relative z-10 space-y-6">
                {/* Clean Brand Logo Crest */}
                <div className="flex items-center gap-4">
                  <div className="bg-white rounded-xl px-3 py-2 shadow-xs shrink-0">
                    <img
                      src="/images/brand/logo.png"
                      alt="Aus Pure Foods"
                      className="h-9 w-auto object-contain"
                    />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#E5F5EC]">
                      Bayswater Stone Mill · Melbourne
                    </span>
                    <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight mt-0.5">
                      {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
                    </h1>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#F2FAF5]/80 leading-relaxed">
                  Track stone-milled deliveries across{' '}
                  <strong className="text-[#B8F2D2]">Melbourne & Sydney</strong>, earn{' '}
                  <strong className="text-white">2x Loyalty Points</strong> on every chakki pack,
                  and unlock trade wholesale rate cards.
                </p>

                {/* Feature highlights */}
                <div className="grid grid-cols-2 gap-2.5 text-[11px]">
                  {[
                    'Freshly Milled in 48h',
                    'Earn $0.05/pt Loyalty',
                    'Live Order Invoices',
                    'Trade Rate Lists',
                  ].map((perk) => (
                    <div
                      key={perk}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/6 border border-[#8CD9B0]/20 text-[#F2FAF5]/90"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#B8F2D2] shrink-0" />
                      <span className="truncate font-medium">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DEMO CREDENTIALS VAULT */}
              <div className="relative z-10 mt-7 pt-6 border-t border-[#CFEAD9]/30 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold uppercase tracking-widest text-[#B8F2D2]">
                    <KeyRound className="w-3.5 h-3.5" />
                    Demo Credentials (Instant Test)
                  </span>
                  <span className="text-[10px] text-[#F2FAF5]/60">OTP Code: 4829</span>
                </div>

                <div className="space-y-2.5">
                  {DEMO_ACCOUNTS.map((demo) => (
                    <div
                      key={demo.id}
                      className="rounded-2xl bg-[#008E44]/90 border border-[#8CD9B0]/35 p-3.5 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-serif text-sm font-bold text-white flex items-center gap-1.5">
                          {demo.role === 'Wholesale Partner' ? (
                            <Store className="w-3.5 h-3.5 text-[#B8F2D2]" />
                          ) : (
                            <Home className="w-3.5 h-3.5 text-[#B8F2D2]" />
                          )}
                          {demo.label}
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#018340] text-[#B8F2D2] text-[10px] font-bold">
                          {demo.profile.loyaltyPoints} PTS
                        </span>
                      </div>

                      <div className="text-[11px] font-mono text-[#F2FAF5]/80 space-y-0.5 bg-black/25 rounded-xl px-3 py-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate">{demo.email}</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(demo.email);
                              pushToast('Copied demo email');
                            }}
                            aria-label="Copy email"
                            className="text-[#B8F2D2] hover:text-white shrink-0 cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex items-center justify-between gap-2 text-[#B8F2D2]">
                          <span>Pass: {demo.password}</span>
                          <button
                            type="button"
                            onClick={() => {
                              navigator.clipboard?.writeText(demo.password);
                              pushToast('Copied demo password');
                            }}
                            aria-label="Copy password"
                            className="text-[#B8F2D2] hover:text-white shrink-0 cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleDemoFill(demo.email, demo.password)}
                          className="flex-1 py-1.5 px-3 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white transition-colors cursor-pointer"
                        >
                          Fill Form
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDemoInstantSignIn(demo.email, demo.password)}
                          disabled={busyProvider === demo.email}
                          className="flex-1 py-1.5 px-3 rounded-full bg-[#D8F3E4] hover:bg-white text-[11px] font-bold text-[#111C16] transition-colors inline-flex items-center justify-center gap-1 cursor-pointer"
                        >
                          {busyProvider === demo.email ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            <>
                              <span>1-Click Login</span>
                              <ArrowRight className="w-3 h-3" />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* ===============================================================
                RIGHT CARD: SIGN IN / CREATE ACCOUNT + MULTIPLE AUTH OPTIONS
               =============================================================== */}
            <div className="lg:col-span-7 rounded-[32px] bg-white p-7 sm:p-10 border border-[#CFEAD9]/45 shadow-sm flex flex-col justify-between">
              <div>
                {/* Shared-Layout Animated Mode Switcher */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#CFEAD9]/30">
                  <div className="inline-flex p-1.5 rounded-full bg-[#E7F5EC] border border-[#CFEAD9]/40 self-start">
                    {[
                      { id: 'login' as const, label: 'Sign In' },
                      { id: 'signup' as const, label: 'Create Account' },
                    ].map((tab) => {
                      const active = mode === tab.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => {
                            setMode(tab.id);
                            setErrorMsg('');
                            setProviderSheet('none');
                          }}
                          className={`relative px-6 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                            active ? 'text-[#B8F2D2]' : 'text-[#111C16]/75 hover:text-[#111C16]'
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="auth-mode-pill"
                              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                              className="absolute inset-0 rounded-full bg-[#018340] shadow-sm"
                            />
                          )}
                          <span className="relative z-10">{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#018340]">
                    <ShieldCheck className="w-4 h-4" />
                    256-Bit Encrypted Pantry Portal
                  </span>
                </div>

                {/* MULTI-PROVIDER SIGN-IN / SIGN-UP OPTIONS */}
                <div className="mt-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#4A5D52]">
                      Instant Options ({mode === 'login' ? 'Sign In' : 'Quick Register'})
                    </span>
                    {providerSheet !== 'none' && (
                      <button
                        type="button"
                        onClick={() => {
                          setProviderSheet('none');
                          setErrorMsg('');
                        }}
                        className="text-xs font-bold text-[#018340] hover:underline cursor-pointer"
                      >
                        Close option
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    <button
                      type="button"
                      onClick={() =>
                        setProviderSheet((s) => (s === 'google' ? 'none' : 'google'))
                      }
                      className={`flex items-center justify-center gap-2 px-3 py-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                        providerSheet === 'google'
                          ? 'bg-[#018340] text-white border-[#018340]'
                          : 'bg-[#F8FBF9] text-[#111C16] border-[#CFEAD9]/45 hover:border-[#018340]'
                      }`}
                    >
                      <GoogleMark />
                      <span>Google Mail</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickOAuth('apple')}
                      disabled={busyProvider === 'apple'}
                      className="flex items-center justify-center gap-2 px-3 py-3 rounded-2xl border border-[#CFEAD9]/45 bg-[#F8FBF9] hover:bg-[#018340] hover:text-white text-[#111C16] text-xs font-bold transition-all cursor-pointer"
                    >
                      {busyProvider === 'apple' ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <AppleMark />
                      )}
                      <span>Apple ID</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProviderSheet((s) => (s === 'phone' ? 'none' : 'phone'));
                        setErrorMsg('');
                      }}
                      className={`flex items-center justify-center gap-2 px-3 py-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                        providerSheet === 'phone'
                          ? 'bg-[#018340] text-white border-[#018340]'
                          : 'bg-[#F8FBF9] text-[#111C16] border-[#CFEAD9]/45 hover:border-[#018340]'
                      }`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Mobile OTP</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setProviderSheet((s) => (s === 'magic-link' ? 'none' : 'magic-link'));
                        setErrorMsg('');
                      }}
                      className={`flex items-center justify-center gap-2 px-3 py-3 rounded-2xl border text-xs font-bold transition-all cursor-pointer ${
                        providerSheet === 'magic-link'
                          ? 'bg-[#018340] text-white border-[#018340]'
                          : 'bg-[#F8FBF9] text-[#111C16] border-[#CFEAD9]/45 hover:border-[#018340]'
                      }`}
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#00A14E]" />
                      <span>Magic Link</span>
                    </button>
                  </div>

                  {/* Interactive Expandable Drawer for Selected Provider */}
                  <AnimatePresence mode="wait">
                    {providerSheet === 'google' && (
                      <motion.div
                        key="google-sheet"
                        initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                        exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/50 p-4 space-y-3"
                      >
                        <div className="flex items-center gap-2 text-xs font-bold text-[#111C16]">
                          <GoogleMark />
                          <span>Choose a Google Mail account to continue</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {[
                            { name: 'Aarav Sharma', email: 'aarav.sharma@gmail.com' },
                            { name: 'Priya Kitchen', email: 'priya.kitchen.vic@gmail.com' },
                          ].map((g) => (
                            <button
                              key={g.email}
                              type="button"
                              onClick={() => handleQuickOAuth('google', g.email)}
                              disabled={busyProvider === 'google'}
                              className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-[#CFEAD9]/40 hover:border-[#018340] text-left transition-colors cursor-pointer"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-bold text-[#111C16] truncate">
                                  {g.name}
                                </p>
                                <p className="text-[11px] text-[#4A5D52] truncate">{g.email}</p>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-[#018340] shrink-0" />
                            </button>
                          ))}
                        </div>
                        <div className="flex gap-2">
                          <input
                            type="email"
                            value={customGmail}
                            onChange={(e) => setCustomGmail(e.target.value)}
                            placeholder="Or type any @gmail.com..."
                            className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#CFEAD9]/40 text-xs focus:outline-none focus:border-[#018340]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleQuickOAuth('google', customGmail || 'custom.user@gmail.com')
                            }
                            className="px-4 py-2 rounded-xl bg-[#018340] text-white text-xs font-bold cursor-pointer"
                          >
                            Continue
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {providerSheet === 'phone' && (
                      <motion.div
                        key="phone-sheet"
                        initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                        exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/50 p-4 space-y-3"
                      >
                        <div className="flex items-center justify-between text-xs font-bold text-[#111C16]">
                          <span>Mobile OTP Sign In (Australian Numbers)</span>
                          <span className="font-mono text-[#018340]">Demo Code: 4829</span>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="tel"
                            value={otpPhone}
                            onChange={(e) => setOtpPhone(e.target.value)}
                            placeholder="+61 412 345 678"
                            className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#CFEAD9]/40 text-xs font-mono focus:outline-none focus:border-[#018340]"
                          />
                          <button
                            type="button"
                            onClick={handleSendOtp}
                            className="px-4 py-2.5 rounded-xl bg-[#018340] text-[#B8F2D2] text-xs font-bold cursor-pointer"
                          >
                            {otpSent ? 'Resend OTP' : 'Send OTP'}
                          </button>
                        </div>
                        {otpSent && (
                          <div className="flex gap-2 items-center pt-1">
                            <input
                              type="text"
                              maxLength={4}
                              value={otpCode}
                              onChange={(e) => setOtpCode(e.target.value)}
                              placeholder="Enter 4-digit OTP (4829)"
                              className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#018340] text-xs font-mono tracking-widest focus:outline-none"
                            />
                            <button
                              type="button"
                              onClick={handleVerifyOtp}
                              className="px-5 py-2.5 rounded-xl bg-[#018340] text-white text-xs font-bold cursor-pointer"
                            >
                              Verify & Enter
                            </button>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {providerSheet === 'magic-link' && (
                      <motion.div
                        key="magic-sheet"
                        initial={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                        animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                        exit={{ opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/50 p-4 space-y-2.5"
                      >
                        <p className="text-xs font-bold text-[#111C16]">
                          Passwordless One-Tap Email Magic Link
                        </p>
                        <div className="flex flex-col sm:flex-row gap-2">
                          <input
                            type="email"
                            value={magicEmail}
                            onChange={(e) => setMagicEmail(e.target.value)}
                            placeholder="yourname@domain.com.au"
                            className="flex-1 px-3.5 py-2.5 rounded-xl bg-white border border-[#CFEAD9]/40 text-xs focus:outline-none focus:border-[#018340]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              handleQuickOAuth(
                                'magic-link',
                                magicEmail || 'harsh.vardhan@auspure.com.au'
                              )
                            }
                            className="px-5 py-2.5 rounded-xl bg-[#018340] text-white text-xs font-bold cursor-pointer"
                          >
                            Send & Sign In
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Divider */}
                <div className="my-6 flex items-center gap-3">
                  <div className="h-px flex-1 bg-[#00A14E]/30" />
                  <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#4A5D52]">
                    Or with email & password
                  </span>
                  <div className="h-px flex-1 bg-[#00A14E]/30" />
                </div>

                {errorMsg && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-5 p-3.5 rounded-2xl bg-[#B81D24]/10 border border-[#B81D24]/30 text-xs font-semibold text-[#B81D24] flex items-center gap-2.5"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </motion.div>
                )}

                {/* CLIP-PATH ANIMATED LOGIN / SIGNUP FORM BODY */}
                <AnimatePresence mode="wait">
                  {mode === 'login' ? (
                    <motion.form
                      key="login-form"
                      onSubmit={handleLoginSubmit}
                      initial={{ opacity: 0, clipPath: 'inset(0% 10% 0% 0%)' }}
                      animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                      exit={{ opacity: 0, clipPath: 'inset(0% 0% 0% 10%)' }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5D52] mb-1.5">
                          Email Address
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-[#018340] absolute left-4 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            placeholder="harsh.vardhan@auspure.com.au"
                            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/45 text-sm focus:outline-none focus:border-[#018340]"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5D52]">
                            Password
                          </label>
                          <button
                            type="button"
                            onClick={() => setForgotOpen((f) => !f)}
                            className="text-xs font-bold text-[#018340] hover:underline cursor-pointer"
                          >
                            Forgot Password?
                          </button>
                        </div>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-[#018340] absolute left-4 top-1/2 -translate-y-1/2" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={loginPassword}
                            onChange={(e) => setLoginPassword(e.target.value)}
                            placeholder="Enter your password"
                            className="w-full pl-11 pr-11 py-3.5 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/45 text-sm focus:outline-none focus:border-[#018340]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((p) => !p)}
                            aria-label="Toggle password visibility"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4A5D52] hover:text-[#111C16] cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </div>

                      {forgotOpen && (
                        <div className="rounded-2xl bg-[#F8FBF9] p-3.5 border border-[#CFEAD9]/40 flex gap-2">
                          <input
                            type="email"
                            value={forgotEmail}
                            onChange={(e) => setForgotEmail(e.target.value)}
                            placeholder="Account email for reset link..."
                            className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#CFEAD9]/40 text-xs focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              pushToast(
                                `Password reset instructions dispatched to ${
                                  forgotEmail || loginEmail || 'your inbox'
                                }`
                              );
                              setForgotOpen(false);
                            }}
                            className="px-4 py-2 rounded-xl bg-[#018340] text-[#B8F2D2] text-xs font-bold cursor-pointer"
                          >
                            Send Link
                          </button>
                        </div>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <label className="inline-flex items-center gap-2 text-xs font-medium text-[#4A5D52] cursor-pointer">
                          <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) => setRememberMe(e.target.checked)}
                            className="rounded border-[#CFEAD9] text-[#018340] focus:ring-[#006B38]"
                          />
                          <span>Keep me signed in for 30 days</span>
                        </label>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-full bg-[#018340] hover:bg-[#018340] text-white font-bold text-sm shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer mt-2"
                      >
                        <span>Sign In to Aus Pure Foods</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.form>
                  ) : (
                    <motion.form
                      key="signup-form"
                      onSubmit={handleSignupSubmit}
                      initial={{ opacity: 0, clipPath: 'inset(0% 0% 0% 10%)' }}
                      animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                      exit={{ opacity: 0, clipPath: 'inset(0% 10% 0% 0%)' }}
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="space-y-4"
                    >
                      {/* Account Role Selector Pill */}
                      <div className="grid grid-cols-2 gap-2.5">
                        {(
                          [
                            { id: 'Home Kitchen', icon: Home, sub: 'Personal Pantry Orders' },
                            { id: 'Wholesale Partner', icon: Store, sub: 'Grocers & Restaurants' },
                          ] as const
                        ).map((role) => {
                          const active = signupRole === role.id;
                          return (
                            <button
                              key={role.id}
                              type="button"
                              onClick={() => setSignupRole(role.id)}
                              className={`relative p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                                active
                                  ? 'border-[#018340] bg-[#018340] text-white'
                                  : 'border-[#CFEAD9]/40 bg-[#F8FBF9] text-[#111C16] hover:border-[#018340]'
                              }`}
                            >
                              <div className="flex items-center gap-2 text-xs font-bold">
                                <role.icon
                                  className={`w-3.5 h-3.5 ${
                                    active ? 'text-[#B8F2D2]' : 'text-[#018340]'
                                  }`}
                                />
                                <span>{role.id}</span>
                              </div>
                              <p
                                className={`text-[10px] mt-0.5 ${
                                  active ? 'text-[#B8F2D2]/90' : 'text-[#4A5D52]'
                                }`}
                              >
                                {role.sub}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5D52] mb-1.5">
                            {signupRole === 'Wholesale Partner' ? 'Business Name' : 'Full Name'}
                          </label>
                          <div className="relative">
                            <User className="w-4 h-4 text-[#018340] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="text"
                              value={signupName}
                              onChange={(e) => setSignupName(e.target.value)}
                              placeholder="Aarav Verma"
                              className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/45 text-sm focus:outline-none focus:border-[#018340]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5D52] mb-1.5">
                            Email Address
                          </label>
                          <div className="relative">
                            <Mail className="w-4 h-4 text-[#018340] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="email"
                              value={signupEmail}
                              onChange={(e) => setSignupEmail(e.target.value)}
                              placeholder="you@domain.com.au"
                              className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/45 text-sm focus:outline-none focus:border-[#018340]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5D52] mb-1.5">
                            Australian Mobile
                          </label>
                          <div className="relative">
                            <Phone className="w-4 h-4 text-[#018340] absolute left-3.5 top-1/2 -translate-y-1/2" />
                            <input
                              type="tel"
                              value={signupPhone}
                              onChange={(e) => setSignupPhone(e.target.value)}
                              placeholder="+61 412 345 678"
                              className="w-full pl-10 pr-3.5 py-3 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/45 text-sm focus:outline-none focus:border-[#018340]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5D52] mb-1.5">
                            Delivery Metro Region
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {(['Melbourne', 'Sydney'] as const).map((city) => (
                              <button
                                key={city}
                                type="button"
                                onClick={() => setSignupRegion(city)}
                                className={`py-3 rounded-2xl text-xs font-bold border transition-colors cursor-pointer ${
                                  signupRegion === city
                                    ? 'bg-[#018340] border-[#018340] text-white'
                                    : 'bg-[#F8FBF9] border-[#CFEAD9]/45 text-[#111C16]'
                                }`}
                              >
                                {city}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-wider text-[#4A5D52] mb-1.5">
                          Create Password
                        </label>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-[#018340] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type={showPassword ? 'text' : 'password'}
                            value={signupPassword}
                            onChange={(e) => setSignupPassword(e.target.value)}
                            placeholder="Minimum 6 characters"
                            className="w-full pl-10 pr-11 py-3 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/45 text-sm focus:outline-none focus:border-[#018340]"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((p) => !p)}
                            aria-label="Toggle password visibility"
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#4A5D52] cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="w-4 h-4" />
                            ) : (
                              <Eye className="w-4 h-4" />
                            )}
                          </button>
                        </div>

                        {/* Password Strength Segments */}
                        <div className="mt-2 flex items-center gap-2">
                          {[1, 2, 3].map((step) => (
                            <div
                              key={step}
                              className={`h-1.5 flex-1 rounded-full transition-colors ${
                                pwStrength >= step
                                  ? pwStrength === 3
                                    ? 'bg-[#018340]'
                                    : pwStrength === 2
                                    ? 'bg-[#00A14E]'
                                    : 'bg-[#B81D24]'
                                  : 'bg-[#E7F5EC]'
                              }`}
                            />
                          ))}
                          <span className="text-[10px] font-mono font-bold text-[#4A5D52]">
                            {pwStrength === 3
                              ? 'Strong'
                              : pwStrength === 2
                              ? 'Good'
                              : pwStrength === 1
                              ? 'Fair'
                              : 'Enter password'}
                          </span>
                        </div>
                      </div>

                      <label className="inline-flex items-start gap-2.5 text-xs text-[#4A5D52] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={agreeTerms}
                          onChange={(e) => setAgreeTerms(e.target.checked)}
                          className="mt-0.5 rounded border-[#CFEAD9] text-[#018340]"
                        />
                        <span>
                          I accept Aus Pure Foods Melbourne & Sydney delivery policy & receive{' '}
                          <strong className="text-[#018340]">50 Welcome Loyalty Points</strong>.
                        </span>
                      </label>

                      <button
                        type="submit"
                        className="w-full py-4 rounded-full bg-[#018340] hover:bg-[#018340] text-white font-bold text-sm shadow-lg transition-colors flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Create My Aus Pure Account (+50 PTS)</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-6 pt-5 border-t border-[#CFEAD9]/30 flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5D52]">
                <span>Want to browse grains first?</span>
                <Link
                  to="/products"
                  className="font-bold text-[#018340] hover:text-[#111C16] inline-flex items-center gap-1"
                >
                  Continue as Guest to Shop <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
