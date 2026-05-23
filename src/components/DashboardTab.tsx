import React from "react";
import { 
  Eye, EyeOff, ArrowUpRight, ArrowDownLeft, Plus, 
  Send, Sparkles, AlertTriangle, RefreshCw, Landmark,
  TrendingUp, CreditCard, ShieldCheck, Wallet, Calendar, HelpCircle
} from "lucide-react";
import { Currency, BankAccount, Transaction } from "../types";

interface DashboardTabProps {
  balances: BankAccount[];
  transactions: Transaction[];
  onSelectTab: (tab: any) => void;
  hideBalance: boolean;
  setHideBalance: (val: boolean) => void;
  aiInsights: Array<{ title: string; text: string; type: string; actionLabel: string }>;
  streakMessage: string;
  insightsLoading: boolean;
  onRunDiagnostic: () => void;
  userEmail: string;
  onFundWallet: (amount: number, currency: Currency) => void;
}

export default function DashboardTab({
  balances,
  transactions,
  onSelectTab,
  hideBalance,
  setHideBalance,
  aiInsights,
  streakMessage,
  insightsLoading,
  onRunDiagnostic,
  userEmail,
  onFundWallet
}: DashboardTabProps) {
  
  // Calculate aggregate net asset value in USD for luxury indicator
  const conversionRatesUSD: Record<Currency, number> = {
    [Currency.USD]: 1.0,
    [Currency.EUR]: 1.09,
    [Currency.GBP]: 1.27,
    [Currency.NGN]: 0.00062, // 1 NGN = 0.00062 USD
  };

  const totalUSDWealth = balances.reduce((sum, item) => {
    return sum + (item.balance * conversionRatesUSD[item.currency]);
  }, 0);

  const handleQuickFund = () => {
    const amtStr = prompt("Enter USD amount to simulate sandbox wire injection (e.g. 1000):", "5000");
    const num = parseFloat(amtStr || "");
    if (!isNaN(num) && num > 0) {
      onFundWallet(num, Currency.USD);
      alert(`Ledger expanded: $${num.toLocaleString()} USD added to live sandbox wallet.`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in text-slate-100">
      
      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold font-display text-white">
            Grand Signatory Cabin
          </h1>
          <p className="text-xs text-white/40">
            Secure client ledger session active for: <span className="text-[#00D1FF] font-mono text-[11px]">{userEmail}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleQuickFund}
            className="px-4 py-2.5 bg-[#00D1FF] hover:bg-[#00D1FF]/90 rounded-xl text-xs font-semibold text-[#05070A] shadow shadow-cyan-950 flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Simulate Wire Deposit</span>
          </button>
          
          <button 
            onClick={() => setHideBalance(!hideBalance)}
            className="p-2.5 bg-white/5 hover:bg-white/10 rounded-xl text-white/55 hover:text-white border border-white/5 transition-colors cursor-pointer"
            title="Toggle Balance Masking"
          >
            {hideBalance ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Aggregate Wealth Display (Luxury private banking feeling) */}
      <div className="relative overflow-hidden rounded-2xl glass-panel p-6 border border-white/5">
        <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 rounded-full blur-[80px] pointer-events-none" />
        
        <div className="grid md:grid-cols-3 gap-8 items-center">
          <div className="space-y-2 md:col-span-2">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
              PORTFOLIO DECLARED ASSET VALUE (NET USD EQUIVALENT)
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display tracking-tight text-white">
                {hideBalance ? "••••••••" : `$${totalUSDWealth.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              </span>
              <span className="text-xs text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded font-mono border border-emerald-900/20">
                STABLE RESERVES
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed font-mono pt-1">
              Protected by TLS 1.3 encryption protocols. Assets compiled using real-time interbank currency feed.
            </p>
          </div>

          {/* Sizable Visual Ring Graph with SVG */}
          <div className="hidden md:flex justify-end pr-4">
            <div className="relative w-28 h-28">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                <path className="text-white/5" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-[#00D1FF]" strokeWidth="3" strokeDasharray="50, 100" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-emerald-400" strokeWidth="3" strokeDasharray="30, 100" strokeDashoffset="-50" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <path className="text-amber-500" strokeWidth="3" strokeDasharray="20, 100" strokeDashoffset="-80" strokeLinecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <div className="absolute inset-0 flex flex-col justify-center items-center text-center">
                <span className="text-[10px] text-white/30 font-mono uppercase tracking-tighter">Liquid</span>
                <span className="text-xs font-bold text-white font-mono">100%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Multi-currency Account Wallets (Currencies Swapping Panel) */}
      <div className="space-y-3">
        <h3 className="text-xs font-mono text-white/30 uppercase tracking-widest">
          Consolidated Wallet Clearings
        </h3>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {balances.map((acc) => (
            <div 
              key={acc.currency}
              className="glass-panel p-4 rounded-xl space-y-3 relative overflow-hidden group hover:border-white/10 transition-all cursor-pointer"
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm font-semibold font-mono text-white/40">{acc.currency}</span>
                  <span className="text-[9px] text-white/20 font-mono">[{acc.accountNumber.split("-")[0]}]</span>
                </div>
                <span className="text-xs text-white/20 font-mono font-bold">{acc.symbol}</span>
              </div>

              <div>
                <span className="block text-xl font-bold font-display tracking-tight text-white pt-1">
                  {hideBalance ? "••••••" : `${acc.symbol}${acc.balance.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
                </span>
                <span className="text-[10px] text-white/30 font-mono uppercase tracking-wider block pt-0.5">
                  AVAILABLE CAPACITY
                </span>
              </div>

              {/* Sparkline decoration */}
              <div className="h-6 w-full pt-1 opacity-20 group-hover:opacity-50 transition-opacity">
                <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path 
                    d="M0,10 C10,5 20,15 30,8 C40,2 50,18 60,10 C70,2 80,12 90,4 C95,2 100,8 100,8" 
                    fill="none" 
                    stroke="#00D1FF" 
                    strokeWidth="1.5" 
                  />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Fast Shortcuts Bar */}
      <div className="glass-panel p-4 rounded-xl flex flex-wrap gap-4 items-center justify-between border border-white/5 gap-y-4">
        <span className="text-xs font-mono text-white/30 uppercase tracking-wider">
          Quick Actions Workflow
        </span>
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => onSelectTab("transfers")}
            className="px-3.5 py-2 hover:bg-white/5 border border-white/5 text-xs font-medium rounded-xl text-white/70 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Send className="w-3.5 h-3.5 text-[#00D1FF]" />
            <span>Send Money</span>
          </button>
          <button 
            onClick={() => onSelectTab("cards")}
            className="px-3.5 py-2 hover:bg-white/5 border border-white/5 text-xs font-medium rounded-xl text-white/70 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <CreditCard className="w-3.5 h-3.5 text-emerald-400" />
            <span>Configure Cards</span>
          </button>
          <button 
            onClick={() => onSelectTab("bills")}
            className="px-3.5 py-2 hover:bg-white/5 border border-white/5 text-xs font-medium rounded-xl text-white/70 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-amber-500" />
            <span>Pay Utility bill</span>
          </button>
          <button 
            onClick={() => onSelectTab("savings")}
            className="px-3.5 py-2 hover:bg-white/5 border border-white/5 text-xs font-medium rounded-xl text-white/70 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>Locked Vaults</span>
          </button>
        </div>
      </div>

      {/* Split Block: 1. Live AI Insights & Diagnostics Tracker | 2. Bullet Transaction Register */}
      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* Live AI Budget Insights Scanner */}
        <div className="lg:col-span-1 glass-panel rounded-xl p-5 border border-white/5 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#00D1FF] animate-pulse" />
                <h4 className="text-sm font-semibold font-display text-white">
                  Bitachon AI Engine
                </h4>
              </div>
              <button 
                onClick={onRunDiagnostic}
                disabled={insightsLoading}
                className="p-1.5 bg-white/5 hover:bg-white/10 rounded-lg text-white/40 hover:text-white border border-white/5 transition-colors cursor-pointer"
                title="Initiate Real-time Diagnostics"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${insightsLoading ? "animate-spin" : ""}`} />
              </button>
            </div>

            {/* Streak text display */}
            {streakMessage && (
              <div className="text-[11px] font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-900/10 p-2.5 rounded-lg">
                {streakMessage}
              </div>
            )}

            {/* Active Insights */}
            <div className="space-y-3">
              {insightsLoading ? (
                <div className="space-y-3 py-4 animate-pulse">
                  <div className="h-4 bg-white/5 rounded w-3/4" />
                  <div className="h-10 bg-white/5 rounded" />
                  <div className="h-16 bg-white/5 rounded" />
                </div>
              ) : (
                aiInsights.map((insight, index) => (
                  <div 
                    key={index}
                    className="p-3 bg-white/[0.01] border border-white/5 rounded-xl space-y-2 animate-fade-in"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white tracking-tight flex items-center gap-1">
                        {insight.type === "warning" && <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                        <span>{insight.title}</span>
                      </span>
                      <span className={`text-[8px] font-mono uppercase px-1.5 py-0.5 rounded ${
                        insight.type === "warning" ? "bg-amber-950/50 text-amber-500" :
                        insight.type === "positive" ? "bg-emerald-950/50 text-emerald-500" :
                        "bg-white/5 text-[#00D1FF]"
                      }`}>
                        {insight.type}
                      </span>
                    </div>
                    <p className="text-[11px] text-white/40 leading-relaxed font-mono">
                      {insight.text}
                    </p>
                    <div className="pt-1 flex justify-end">
                      <button 
                        onClick={() => onSelectTab(insight.title.toLowerCase().includes("vault") ? "savings" : "assistant")}
                        className="text-[10px] text-[#00D1FF] font-bold hover:underline cursor-pointer"
                      >
                        {insight.actionLabel} →
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-white/30 font-mono">
            <span>Scan type: Auto-prediction</span>
            <span className="text-[10px] text-white/20 font-mono uppercase">SECURE LINK</span>
          </div>
        </div>

        {/* Dashboard Transactions Roll */}
        <div className="lg:col-span-2 glass-panel rounded-xl p-5 border border-white/5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-white/5">
            <h4 className="text-sm font-semibold font-display text-white">
              Recent Clearing Operations
            </h4>
            <button 
              onClick={() => onSelectTab("transactions")}
              className="text-xs text-[#00D1FF] hover:underline cursor-pointer font-medium"
            >
              Clearings Book →
            </button>
          </div>

          <div className="divide-y divide-white/5">
            {transactions.slice(0, 4).map((tx) => (
              <div key={tx.id} className="py-3 flex items-center justify-between hover:bg-white/[0.01] transition-all px-1">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs font-bold border ${
                    tx.type === "credit" 
                      ? "bg-green-950/20 text-green-400 border-green-900/10" 
                      : "bg-white/5 border-white/5 text-slate-300"
                  }`}>
                    {tx.type === "credit" ? "+" : "-"}
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-slate-200">{tx.merchant}</h5>
                    <div className="flex items-center gap-1.5 pt-0.5">
                      <span className="text-[9px] text-white/30 font-mono bg-white/5 px-1.5 py-0.25 rounded border border-white/5">
                        {tx.category}
                      </span>
                      <span className="text-[9px] text-white/25 font-mono">{tx.date}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`block font-mono text-xs font-bold ${
                    tx.type === "credit" ? "text-emerald-400" : "text-white/75"
                  }`}>
                    {tx.type === "credit" ? "+" : "-"}{tx.currency === Currency.USD ? "$" : tx.currency === Currency.GBP ? "£" : tx.currency === Currency.EUR ? "€" : "₦"}{tx.amount.toLocaleString()}
                  </span>
                  <span className="text-[9px] text-white/20 font-mono block uppercase pr-1">
                    {tx.status}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-white/5 flex justify-between items-center text-[10px] text-white/30 font-mono">
            <span>Secure Vault clearing code: SSL-1.3</span>
            <span>Total: {transactions.length} Ledger entries</span>
          </div>
        </div>

      </div>

    </div>
  );
}
