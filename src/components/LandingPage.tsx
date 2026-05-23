import React, { useState } from "react";
import { 
  Shield, CreditCard, ChevronRight, CheckCircle2, Landmark,
  TrendingUp, Globe, Sparkles, HelpCircle, Lock, Smartphone, Users, Zap
} from "lucide-react";
import { FAQ_ITEMS } from "../data";

interface LandingPageProps {
  onLaunchApp: (mode: "login" | "signup") => void;
  primaryCurrency: string;
}

export default function LandingPage({ onLaunchApp, primaryCurrency }: LandingPageProps) {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [sandboxConverter, setSandboxConverter] = useState("");
  const [convertedVal, setConvertedVal] = useState<number | null>(null);

  const handleConvert = (val: string) => {
    setSandboxConverter(val);
    const num = parseFloat(val);
    if (!isNaN(num)) {
      setConvertedVal(num * 1612.5); // NGN exchange simulator rate
    } else {
      setConvertedVal(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#05070A] text-slate-100 font-sans selection:bg-[#00D1FF] selection:text-slate-950 relative overflow-x-hidden">
      {/* Radiant Background Gradients */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-700/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-900/5 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Header */}
      <header className="sticky top-0 z-50 glass-panel border-b border-white/5 bg-[#05070A]/85 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-[#00D1FF] rounded-sm flex items-center justify-center shrink-0">
              <div className="w-2 h-2 bg-[#05070A] rounded-xs" />
            </div>
            <div>
              <span className="font-display font-bold tracking-tighter text-lg text-white">
                BITACHON
              </span>
              <span className="block text-[8px] tracking-[0.25em] text-white/30 uppercase font-mono mt-0.5">
                SECURED SYSTEM
              </span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-white/50 tracking-wider uppercase font-mono">
            <a href="#features" className="hover:text-[#00D1FF] transition-colors">Features</a>
            <a href="#how" className="hover:text-[#00D1FF] transition-colors">How It Works</a>
            <a href="#security" className="hover:text-[#00D1FF] transition-colors">Bitachon Shield</a>
            <a href="#faq" className="hover:text-[#00D1FF] transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => onLaunchApp("login")}
              className="text-xs font-mono uppercase tracking-wider text-white/55 hover:text-white px-4 py-2 transition-colors cursor-pointer"
            >
              Sign In
            </button>
            <button 
              onClick={() => onLaunchApp("signup")}
              className="px-5 py-2.5 rounded-xl bg-[#00D1FF] hover:bg-[#00D1FF]/90 text-xs font-bold text-slate-950 transition-all active:scale-95 shadow shadow-cyan-950/20 cursor-pointer"
            >
              Open Account
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-blue-400">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="font-mono tracking-wider uppercase text-[10px]">Private Wealth Management Tier</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
            Banking Built on <br />
            <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-slate-200 bg-clip-text text-transparent">
              Absolute Trust.
            </span>
          </h1>

          <p className="text-slate-400 text-base sm:text-lg max-w-lg leading-relaxed">
            Secure digital banking designed for the modern world. Marrying premium private banking caliber with cutting-edge fintech simplicity to safeguard your global liquidity.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <button 
              onClick={() => onLaunchApp("signup")}
              className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 flex items-center gap-2 active:scale-95 transition-all"
            >
              Start Banking <ChevronRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => onLaunchApp("login")}
              className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-850 text-sm font-medium text-slate-300 active:scale-95 transition-all"
            >
              Explore Sandbox Console
            </button>
          </div>

          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-slate-900">
            <div>
              <span className="block font-display text-2xl font-bold text-white">4.8%</span>
              <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">USD Goal APY</span>
            </div>
            <div>
              <span className="block font-display text-2xl font-bold text-white">Instant</span>
              <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">Global SWAP</span>
            </div>
            <div>
              <span className="block font-display text-2xl font-bold text-white">Zero</span>
              <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">KYC Friction</span>
            </div>
          </div>
        </div>

        {/* Live Interactive Dashboard Preview Cockpit */}
        <div className="relative group">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-500 to-emerald-500 opacity-20 blur-xl group-hover:opacity-30 transition-all duration-700" />
          
          <div className="relative glass-panel rounded-2xl p-6 border border-slate-800/80 shadow-2xl space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-slate-900">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-xs text-slate-400 font-mono">Live Operating Terminal</span>
              </div>
              <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-slate-800" />
                <div className="w-2 h-2 rounded-full bg-slate-800" />
                <div className="w-2 h-2 rounded-full bg-slate-800" />
              </div>
            </div>

            {/* Simulated Balance Card */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-mono uppercase">Vault Liquidity Pool</span>
                <span className="text-[10px] text-blue-400 bg-blue-950/50 px-2 py-0.5 rounded border border-blue-900/30">Active AI Boost</span>
              </div>
              <h3 className="font-display text-3xl font-bold tracking-tight text-white">
                $142,050.<span className="text-slate-500 text-xl">00</span>
              </h3>
              <div className="flex justify-between items-center text-xs pt-1">
                <span className="text-slate-400">Equivalent to: ₦229,121,500</span>
                <span className="text-emerald-400 flex items-center font-mono">+12.4% MoM</span>
              </div>
            </div>

            {/* Quick Interactive Tool: Mini Cross-Border Calculator */}
            <div className="space-y-3">
              <label className="block text-xs font-medium text-slate-400">
                ⚡ Instant Converter Sandbox (USD to NGN)
              </label>
              <div className="relative">
                <input 
                  type="number"
                  placeholder="Enter USD amount... (e.g. 100)"
                  value={sandboxConverter}
                  onChange={(e) => handleConvert(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-200 outline-none focus:border-blue-500 transition-colors placeholder:text-slate-700"
                />
                <span className="absolute right-3 top-3 text-xs text-slate-500 font-mono">USD</span>
              </div>
              {convertedVal !== null && (
                <div className="p-3 bg-blue-950/20 rounded-xl border border-blue-900/20 flex justify-between items-center animate-fade-in">
                  <span className="text-xs text-slate-400">Bitachon Treasury Value</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">
                    ₦{convertedVal.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </span>
                </div>
              )}
            </div>

            {/* Mock Transaction ticker */}
            <div className="space-y-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">SECURED TRANSACTION CHANNEL</span>
              <div className="flex items-center justify-between p-2 rounded bg-slate-950/80 border border-slate-900 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded bg-green-950/60 border border-green-900/30 flex items-center justify-center text-[10px] text-green-400 font-bold">+</div >
                  <div>
                    <p className="font-medium text-slate-300">Stripe SaaS Connect payout</p>
                    <p className="text-[10px] text-slate-500">2 minutes ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-mono text-emerald-400 font-semibold">+€1,450.00</p>
                  <p className="text-[9px] text-slate-600">Clearing complete</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Security Badge Section */}
      <section className="bg-slate-950 border-y border-slate-900/50 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center items-center gap-12 md:gap-24 text-slate-500 text-xs font-mono tracking-widest text-center">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-blue-500/50" />
            <span>BANK-LEVEL ENCRYPTION AES-256</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock className="w-5 h-5 text-emerald-500/50" />
            <span>COMPLIANT GLOBAL CUSTODY</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-purple-500/50" />
            <span>BIOMETRIC SAFETY FIREWALL</span>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-20 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">COSYSTEM ADVANTAGE</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Designed for those who demand elite security.
          </h2>
          <p className="text-slate-400">
            A private financial operating platform enabling effortless capital management without compromizing on security safeguards.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="glass-panel p-6 rounded-2xl space-y-4 hover:border-blue-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-950 flex items-center justify-center border border-blue-900/40 text-blue-400 mb-2">
              <Globe className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-white">Smart Multicurrency Accounts</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Keep liquidity pools in USD, EUR, GBP, and NGN. Rebalance instantly, avoiding local forex depreciation with zero clearing friction.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-4 hover:border-emerald-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 flex items-center justify-center border border-emerald-900/40 text-emerald-400 mb-2">
              <CreditCard className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-white">Bespoke Virtual & Physical Cards</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Provision single-use tokens or permanent metallic cards instantly. Configure spending caps, region restrictions, and lock/unlock triggers in real-time.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-2xl space-y-4 hover:border-blue-500/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-blue-950 flex items-center justify-center border border-blue-900/40 text-blue-400 mb-2">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-semibold text-white">AI Private Banker Suite</h3>
            <p className="text-sm text-slate-400 leading-relaxed">
              Leverage server-side Gemini threat modeling to analyze subscriptions, predict cache constraints, and secure real-time savings feedback.
            </p>
          </div>
        </div>
      </section>

      {/* Bitachon Shield Architecture Display */}
      <section id="security" className="bg-slate-900/30 border-y border-slate-900 py-16 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-widest">SECURITY PROTOCOL</span>
            <h2 className="font-display text-3xl font-bold text-white">
              The Bitachon Shield. Bank-Grade Security Re-engineered.
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              Trust underpins every single action in finance. That's why BANK BITACHON operates with an end-to-end encrypted ledger shielded by active fraud monitors, device tracking keys, and strict 2FA constraints.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Complete Tokenization of Virtual Payment Cards</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Automated KYC Risk Scoring & AML Verification Gateway</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>Server-Side Isolated Gemini Intelligence</span>
              </div>
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-slate-950 border border-slate-900 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl" />
            <h4 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-6">Threat Monitoring Interface</h4>
            
            <div className="space-y-4">
              <div className="p-3 bg-emerald-950/20 border border-emerald-900/30 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span className="text-slate-300 font-mono">System Integrity Index</span>
                </div>
                <span className="text-emerald-400 font-mono font-bold">99.81% Secured</span>
              </div>

              <div className="p-3 bg-blue-950/20 border border-blue-900/30 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-300 font-mono">2FA Hardware Seed Key</span>
                </div>
                <span className="text-blue-400 font-mono">STANDBY / PASSIVE</span>
              </div>

              <div className="p-3 bg-red-950/10 border border-red-900/20 rounded-xl flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-red-400 animate-pulse" />
                  <span className="text-slate-300 font-mono">Device Fingerprinting</span>
                </div>
                <span className="text-red-400 font-mono">VERIFIED ENVELOPE</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion Section */}
      <section id="faq" className="max-w-4xl mx-auto px-6 py-20 space-y-12">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">GET DISCLOSURES</span>
          <h2 className="font-display text-3xl font-bold text-white">Frequently Answered Queries</h2>
          <p className="text-slate-400 text-sm">Clear questions regarding licenses, wallets operations, and Bitachon protocols.</p>
        </div>

        <div className="space-y-4">
          {FAQ_ITEMS.map((faq, idx) => (
            <div key={idx} className="glass-panel rounded-xl overflow-hidden border border-slate-900">
              <button 
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-905/30 transition-colors"
              >
                <span className="font-semibold text-slate-200 text-sm">{faq.question}</span>
                <HelpCircle className="w-4 h-4 text-slate-500 shrink-0 ml-4" />
              </button>
              {activeFaq === idx && (
                <div className="px-6 pb-5 pt-1 text-slate-400 text-xs leading-relaxed border-t border-slate-900 bg-slate-950/50">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Regulatory compliant Footer */}
      <footer className="border-t border-slate-900 bg-slate-950/80 px-6 py-12 text-xs text-slate-600 font-mono">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-wrap justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Landmark className="w-4 h-4 text-blue-500" />
              <span className="font-semibold text-slate-400 tracking-wider font-display text-sm">BANK BITACHON</span>
            </div>
            <div className="flex gap-6 text-[10px]">
              <a href="#" className="hover:text-slate-400 transition-colors">Privacy Charter</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Client Covenant</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Card Disclosures</a>
              <a href="#" className="hover:text-slate-400 transition-colors">Vulnerability Report</a>
            </div>
          </div>

          <div className="space-y-3 leading-relaxed text-[11px] text-slate-500">
            <p>
              BANK BITACHON is an elite digital platform offering a high-tech private client portal prototype. All banking services, multi-currency escrow processing, exchange rates computations, and card tokens provisioned inside this platform simulate real fintech capabilities under sandbox parameters to illustrate modern decentralized treasury pipelines.
            </p>
            <p>
              Simulated security parameters are fueled by real-time server connections, running active predictive diagnostic threat models via Google GenAI. All actions processed inside this visual terminal remain client-isolated and are preserved in local persistence blocks.
            </p>
          </div>

          <div className="flex flex-wrap justify-between pt-6 border-t border-slate-900 text-[10px]">
            <span>© 2026 BANK BITACHON LTD. LICENSED BY PRIVATE COVENANT. ALL RIGHTS SECURED.</span>
            <span>SECURED CORRESPONDENCE BY TLS 1.3 | HOSTED IN SECURE RUN CONTAINER</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
