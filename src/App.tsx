import React, { useState, useEffect } from "react";
import { 
  Landmark, Shield, Cpu, CreditCard, Send, TrendingUp, Settings,
  LogOut, ArrowUpRight, ArrowDownLeft, Eye, EyeOff, RefreshCw, Plus, 
  Trash2, Lock, Unlock, HelpCircle, ChevronRight, CheckCircle2, AlertTriangle,
  MessageSquare, Layers, Globe, Smartphone, Search, Check, Info, Bell,
  Calendar, Award, Wallet, DollarSign, PieChart, Users, Zap, Briefcase, Sparkles
} from "lucide-react";

import { Currency, BankAccount, Transaction, VirtualCard, BillPaymentGoal, SavingsVault, InvestmentAsset, KYCUser, ChatMessage } from "./types";
import { 
  INITIAL_ACCOUNTS, INITIAL_TRANSACTIONS, INITIAL_CARDS, 
  GENERAL_BILL_SCHEDULES, INITIAL_VAULTS, INVESTMENT_OPTIONS, 
  INITIAL_KYC_USERS, FAQ_ITEMS 
} from "./data";

// Subcomponent imports
import LandingPage from "./components/LandingPage";
import AuthGateway from "./components/AuthGateway";
import DashboardTab from "./components/DashboardTab";
import SavingsTab from "./components/SavingsTab";
import CardsTab from "./components/CardsTab";
import AdminTab from "./components/AdminTab";
import InvestmentTab from "./components/InvestmentTab";

export default function App() {
  // Global View States
  const [authStep, setAuthStep] = useState<"landing" | "signup" | "otp" | "authenticated">("landing");
  const [activeTab, setActiveTab] = useState<
    "dashboard" | "transactions" | "transfers" | "cards" | "bills" | "savings" | "investments" | "assistant" | "admin" | "settings"
  >("dashboard");

  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // User details
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Core Persistent State
  const [balances, setBalances] = useState<BankAccount[]>(() => {
    const cached = localStorage.getItem("bitachon_balances");
    return cached ? JSON.parse(cached) : INITIAL_ACCOUNTS;
  });

  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const cached = localStorage.getItem("bitachon_transactions");
    return cached ? JSON.parse(cached) : INITIAL_TRANSACTIONS;
  });

  const [cards, setCards] = useState<VirtualCard[]>(() => {
    const cached = localStorage.getItem("bitachon_cards");
    return cached ? JSON.parse(cached) : INITIAL_CARDS;
  });

  const [vaults, setVaults] = useState<SavingsVault[]>(() => {
    const cached = localStorage.getItem("bitachon_vaults");
    return cached ? JSON.parse(cached) : INITIAL_VAULTS;
  });

  const [investments, setInvestments] = useState<InvestmentAsset[]>(() => {
    const cached = localStorage.getItem("bitachon_investments");
    return cached ? JSON.parse(cached) : INVESTMENT_OPTIONS;
  });

  const [kycUsers, setKycUsers] = useState<KYCUser[]>(() => {
    const cached = localStorage.getItem("bitachon_kyc");
    return cached ? JSON.parse(cached) : INITIAL_KYC_USERS;
  });

  const [billGoals, setBillGoals] = useState<BillPaymentGoal[]>(GENERAL_BILL_SCHEDULES);

  // Global Visibility preferences
  const [hideBalance, setHideBalance] = useState<boolean>(() => {
    const cached = localStorage.getItem("bitachon_hide_balance");
    return cached ? cached === "true" : false;
  });

  // AI Diagnostic insights
  const [aiInsights, setAiInsights] = useState<Array<{ title: string; text: string; type: string; actionLabel: string }>>([
    {
      title: "Consolidated Liquidity diagnostic",
      text: "You are currently holding standard cash balances. Rebalancing 10% cash into secured savings goals vaults shields capital indices.",
      type: "info",
      actionLabel: "Rebalance assets"
    },
    {
      title: "Unresolved virtual limits",
      text: "No active threshold limitations detected on your Premier carbon card. Secure your transaction boundaries.",
      type: "warning",
      actionLabel: "Configure cards limits"
    }
  ]);
  const [streakMessage, setStreakMessage] = useState("Your savings pipeline is operating with optimal sandbox compliance.");
  const [insightsLoading, setInsightsLoading] = useState(false);

  // Chat message logs state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      sender: "ai",
      text: "Salutations. I am your Bitachon AI Suite. As a registered private client, you have live-grounded budget support. Ask me to parse your cash accounts, analyze card ceilings, or suggest locked vault targets.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  // State synchronization with Web Storage Cache
  useEffect(() => {
    localStorage.setItem("bitachon_balances", JSON.stringify(balances));
  }, [balances]);

  useEffect(() => {
    localStorage.setItem("bitachon_transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("bitachon_cards", JSON.stringify(cards));
  }, [cards]);

  useEffect(() => {
    localStorage.setItem("bitachon_vaults", JSON.stringify(vaults));
  }, [vaults]);

  useEffect(() => {
    localStorage.setItem("bitachon_investments", JSON.stringify(investments));
  }, [investments]);

  useEffect(() => {
    localStorage.setItem("bitachon_kyc", JSON.stringify(kycUsers));
  }, [kycUsers]);

  useEffect(() => {
    localStorage.setItem("bitachon_hide_balance", String(hideBalance));
  }, [hideBalance]);

  // Launch initial server diagnostic sweep as soon as authenticated
  useEffect(() => {
    if (authStep === "authenticated") {
      fetchGeminiInsights();
    }
  }, [authStep]);

  // API Call: Fetch real-time budget insights using Gemini / server endpoints
  const fetchGeminiInsights = async () => {
    setInsightsLoading(true);
    try {
      const res = await fetch("/api/gemini/insights", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ balances, transactions }),
      });
      const data = await res.json();
      if (data.insights && data.insights.length > 0) {
        setAiInsights(data.insights);
      }
      if (data.streakMessage) {
        setStreakMessage(data.streakMessage);
      }
    } catch (err) {
      console.error("Endpoint diagnostics failure", err);
    } finally {
      setInsightsLoading(false);
    }
  };

  // API Call: Live text-generations response for financial chat assistance
  const handleSendChatMessage = async (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (textToSend.trim() === "") return;

    const userMsg: ChatMessage = {
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const newHistory = [...chatMessages, userMsg];
    setChatMessages(newHistory);
    setChatInput("");
    setChatLoading(true);

    try {
      const res = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: newHistory,
          balances,
          transactions
        })
      });
      const data = await res.json();
      
      const responseMsg: ChatMessage = {
        sender: "ai",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, responseMsg]);
    } catch (err) {
      console.error("AI Coach connection interrupted", err);
      setChatMessages(prev => [
        ...prev,
        {
          sender: "ai",
          text: "Safe pipeline communications are locked. The fallback budget analyzer suggests reviewing your multi-currency liquidity coefficients.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setChatLoading(false);
    }
  };

  // State Manipulators
  const handleGlobalReset = () => {
    if (confirm("Reset current virtual session variables, card structures, and cash values to standard private defaults?")) {
      localStorage.removeItem("bitachon_balances");
      localStorage.removeItem("bitachon_transactions");
      localStorage.removeItem("bitachon_cards");
      localStorage.removeItem("bitachon_vaults");
      localStorage.removeItem("bitachon_investments");
      localStorage.removeItem("bitachon_kyc");
      setBalances(INITIAL_ACCOUNTS);
      setTransactions(INITIAL_TRANSACTIONS);
      setCards(INITIAL_CARDS);
      setVaults(INITIAL_VAULTS);
      setInvestments(INVESTMENT_OPTIONS);
      setKycUsers(INITIAL_KYC_USERS);
      setChatMessages([
        {
          sender: "ai",
          text: "System configurations rebalanced. Private ledger session recycled.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
      alert("Session recycled. Default banking coefficients online.");
    }
  };

  // Multi-Currency Ledger updates
  const handleFundWallet = (amount: number, currency: Currency) => {
    setBalances(prev => 
      prev.map(b => b.currency === currency ? { ...b, balance: b.balance + amount } : b)
    );
    
    // Add transaction audit trail entry
    const newTx: Transaction = {
      id: `tx-dep-${Date.now()}`,
      amount,
      currency,
      category: "Income",
      merchant: "Secured Electronic Wire Transfer",
      date: new Date().toISOString().split("T")[0],
      type: "credit",
      status: "completed"
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // Transfers Form Submission handler
  const [recipientBank, setRecipientBank] = useState("Union Bank of Bitachon");
  const [recipientAccount, setRecipientAccount] = useState("");
  const [transferAmount, setTransferAmount] = useState("");
  const [transferCurrency, setTransferCurrency] = useState<Currency>(Currency.USD);
  const [transferNarration, setTransferNarration] = useState("Elite Escrow Liquidation");
  const [transferPin, setTransferPin] = useState("");
  const [showTransferSuccess, setShowTransferSuccess] = useState(false);

  const handleExecuteTransfer = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(transferAmount);
    const sourceAccount = balances.find(b => b.currency === transferCurrency);

    if (isNaN(amt) || amt <= 0 || !sourceAccount) return;

    if (sourceAccount.balance < amt) {
      alert("Trade transaction denied: Insufficient capital to clear this transfer.");
      return;
    }

    if (transferPin !== "1204" && transferPin.length > 0) {
      alert("Security exception: Incorrect device approval PIN.");
      return;
    }

    // Process balances changes
    setBalances(prev => 
      prev.map(b => b.currency === transferCurrency ? { ...b, balance: Math.max(0, b.balance - amt) } : b)
    );

    // Append to transactions array
    const newTx: Transaction = {
      id: `tx-trsf-${Date.now()}`,
      amount: amt,
      currency: transferCurrency,
      category: "Transfer",
      merchant: `${recipientAccount} (${recipientBank})`,
      date: new Date().toISOString().split("T")[0],
      type: "debit",
      status: "completed"
    };

    setTransactions(prev => [newTx, ...prev]);
    setShowTransferSuccess(true);
    setTransferAmount("");
    setRecipientAccount("");
    setTransferPin("");
  };

  // Cards state hooks
  const handleToggleFreeze = (cardId: string) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, frozen: !c.frozen } : c));
  };

  const handleUpdateCardLimit = (cardId: string, limit: number) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, limit } : c));
  };

  const handleToggleCardInternational = (cardId: string) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, intlEnabled: !c.intlEnabled } : c));
  };

  const handleToggleCardAtm = (cardId: string) => {
    setCards(prev => prev.map(c => c.id === cardId ? { ...c, atmEnabled: !c.atmEnabled } : c));
  };

  const handleIssueVirtualCard = (color: any, limit: number, holderName: string) => {
    const rawNumber = Array.from({ length: 4 }, () => Math.floor(1000 + Math.random() * 9000)).join(" ");
    const newCard: VirtualCard = {
      id: `card-${Date.now()}`,
      cardNumber: `•••• •••• •••• ${rawNumber.split(" ").pop()}`,
      holderName: holderName.toUpperCase(),
      expiryDate: "12/32",
      cvv: String(Math.floor(100 + Math.random() * 900)),
      frozen: false,
      limit,
      spent: 0,
      color,
      intlEnabled: true,
      atmEnabled: false
    };

    setCards(prev => [newCard, ...prev]);
    
    // Log as transaction / alert
    const newTx: Transaction = {
      id: `tx-card-issue-${Date.now()}`,
      amount: 0,
      currency: Currency.USD,
      category: "Card Spend",
      merchant: `Provisioned Virtual Card [CVV Hidden]`,
      date: new Date().toISOString().split("T")[0],
      type: "debit",
      status: "completed"
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  // Savings progress events
  const handleAddSavingsVault = (valGoal: Omit<SavingsVault, "id" | "dateCreated">) => {
    const newVault: SavingsVault = {
      ...valGoal,
      id: `vault-${Date.now()}`,
      dateCreated: new Date().toISOString().split("T")[0]
    };
    setVaults(prev => [...prev, newVault]);
  };

  const handleAllocateSavings = (vaultId: string, amount: number, isAdding: boolean) => {
    const usdWallet = balances.find(b => b.currency === Currency.USD);
    if (!usdWallet) return false;

    if (isAdding) {
      if (usdWallet.balance < amount) return false;
      // Subtract from cash wallet, append to savings vault
      setBalances(prev => prev.map(b => b.currency === Currency.USD ? { ...b, balance: b.balance - amount } : b));
      setVaults(prev => prev.map(v => v.id === vaultId ? { ...v, currentAmount: v.currentAmount + amount } : v));
      
      const newTx: Transaction = {
        id: `tx-alloc-${Date.now()}`,
        amount,
        currency: Currency.USD,
        category: "Transfer",
        merchant: `Vault capitalization sweep`,
        date: new Date().toISOString().split("T")[0],
        type: "debit",
        status: "completed"
      };
      setTransactions(prev => [newTx, ...prev]);
    } else {
      // Allocate from savings back to liquid cash
      setBalances(prev => prev.map(b => b.currency === Currency.USD ? { ...b, balance: b.balance + amount } : b));
      setVaults(prev => prev.map(v => v.id === vaultId ? { ...v, currentAmount: Math.max(0, v.currentAmount - amount) } : v));

      const newTx: Transaction = {
        id: `tx-alloc-draw-${Date.now()}`,
        amount,
        currency: Currency.USD,
        category: "Income",
        merchant: `Vault drawdown drawdown value`,
        date: new Date().toISOString().split("T")[0],
        type: "credit",
        status: "completed"
      };
      setTransactions(prev => [newTx, ...prev]);
    }
    return true;
  };

  const handleDeleteVault = (vId: string) => {
    if (confirm("Dismantle savings vault and return remaining assets to primary USD cash liquid cash reserves?")) {
      const v = vaults.find(item => item.id === vId);
      if (v && v.currentAmount > 0) {
        setBalances(prev => prev.map(b => b.currency === Currency.USD ? { ...b, balance: b.balance + v.currentAmount } : b));
      }
      setVaults(prev => prev.filter(item => item.id !== vId));
    }
  };

  // Investment Trading logic
  const handleTradeAsset = (assetId: string, shares: number, action: "buy" | "sell") => {
    const asset = investments.find(inv => inv.id === assetId);
    const usdWallet = balances.find(b => b.currency === Currency.USD);
    if (!asset || !usdWallet) return false;

    const totalCost = shares * asset.price;

    if (action === "buy") {
      if (usdWallet.balance < totalCost) return false;
      // Deduct balance, add shares
      setBalances(prev => prev.map(b => b.currency === Currency.USD ? { ...b, balance: b.balance - totalCost } : b));
      setInvestments(prev => prev.map(inv => inv.id === assetId ? { ...inv, holdings: (inv.holdings || 0) + shares } : inv));
      
      const newTx: Transaction = {
        id: `tx-trade-buy-${Date.now()}`,
        amount: totalCost,
        currency: Currency.USD,
        category: "Investment",
        merchant: `Bought ${shares} shares of ${asset.ticker}`,
        date: new Date().toISOString().split("T")[0],
        type: "debit",
        status: "completed"
      };
      setTransactions(prev => [newTx, ...prev]);
    } else {
      if ((asset.holdings || 0) < shares) return false;
      // Restructure balance, withdraw shares
      setBalances(prev => prev.map(b => b.currency === Currency.USD ? { ...b, balance: b.balance + totalCost } : b));
      setInvestments(prev => prev.map(inv => inv.id === assetId ? { ...inv, holdings: Math.max(0, (inv.holdings || 0) - shares) } : inv));

      const newTx: Transaction = {
        id: `tx-trade-sell-${Date.now()}`,
        amount: totalCost,
        currency: Currency.USD,
        category: "Income",
        merchant: `Sold ${shares} shares of ${asset.ticker}`,
        date: new Date().toISOString().split("T")[0],
        type: "credit",
        status: "completed"
      };
      setTransactions(prev => [newTx, ...prev]);
    }
    return true;
  };

  // Bills Payments Hooks
  const handlePayBill = (billId: string) => {
    const goal = billGoals.find(g => g.id === billId);
    if (!goal) return-1;

    // Deduct standard USD or NGN equivalent based on category
    const isNgn = goal.category !== "Education";
    const billCurrency = isNgn ? Currency.NGN : Currency.USD;
    const wallet = balances.find(b => b.currency === billCurrency);

    if (!wallet || wallet.balance < goal.amount) {
      alert(`Asset warning: Insufficient ${billCurrency} cash to clear scheduled ${goal.name}.`);
      return;
    }

    // Deduct
    setBalances(prev => prev.map(b => b.currency === billCurrency ? { ...b, balance: b.balance - goal.amount } : b));
    
    // Add log
    const newTx: Transaction = {
      id: `tx-bill-pay-${Date.now()}`,
      amount: goal.amount,
      currency: billCurrency,
      category: "Bill Payment",
      merchant: `${goal.name} (Settled via escrow)`,
      date: new Date().toISOString().split("T")[0],
      type: "debit",
      status: "completed"
    };
    setTransactions(prev => [newTx, ...prev]);

    // Update scheduled list
    setBillGoals(prev => prev.filter(g => g.id !== billId));
    alert(`Bill settlement resolved: ${goal.symbol || ""}${goal.amount} ${billCurrency} paid to ${goal.biller}.`);
  };

  // Administrative verification KYC toggler actions
  const handleApproveKYCUser = (userId: string) => {
    setKycUsers(prev => prev.map(user => user.id === userId ? { ...user, status: "approved" } : user));
  };

  const handleDenyKYCUser = (userId: string) => {
    setKycUsers(prev => prev.map(user => user.id === userId ? { ...user, status: "rejected" } : user));
  };

  // Navigations routing
  const navigateToAuthMode = (mode: "login" | "signup") => {
    setUser({ name: "Paul Nwosu", email: "nwosupaul3@gmail.com" });
    setAuthStep(mode === "login" ? "otp" : "signup");
  };

  const handleSuccessAuthentication = (name: string, email: string) => {
    setUser({ name, email });
    setAuthStep("authenticated");
    setActiveTab("dashboard");
  };

  const handleSignOut = () => {
    setUser(null);
    setAuthStep("landing");
  };

  return (
    <div className={`${theme === "dark" ? "bg-[#05070A] text-slate-100 animate-fade-in" : "bg-slate-50 text-slate-900"} min-h-screen font-sans transition-colors duration-200`}>
      
      {/* 1. Landing Public View */}
      {authStep === "landing" && (
        <LandingPage 
          onLaunchApp={navigateToAuthMode}
          primaryCurrency={Currency.USD}
        />
      )}

      {/* 2. Onboarding Gateways */}
      {(authStep === "signup" || authStep === "otp") && (
        <AuthGateway 
          initialMode={authStep === "signup" ? "signup" : "login"}
          onLoginSuccess={handleSuccessAuthentication}
          onBackToLanding={handleSignOut}
        />
      )}

      {/* 3. Secure Private client terminal */}
      {authStep === "authenticated" && (
        <div className="flex h-screen overflow-hidden">
          
          {/* SECURE SIDEBAR INTERFACE */}
          <aside className={`w-64 max-w-xs shrink-0 hidden md:flex flex-col justify-between border-r p-6 ${
            theme === "dark" ? "bg-[#05070A] border-white/5" : "bg-slate-100 border-slate-200"
          }`}>
            <div className="space-y-8">
              {/* Brand Emblem */}
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-[#00D1FF] rounded-sm flex items-center justify-center shrink-0">
                  <div className="w-2 h-2 bg-[#05070A] rounded-xs" />
                </div>
                <div>
                  <h3 className="font-display font-bold tracking-tighter text-base text-white uppercase leading-none">BITACHON</h3>
                  <span className="block text-[8px] font-mono text-white/30 tracking-[0.2em] uppercase pt-0.5">PRIVATE PORTAL</span>
                </div>
              </div>

              {/* Navigation Tab lists */}
              <nav className="space-y-1">
                {[
                  { id: "dashboard", label: "Dashboard", icon: Landmark },
                  { id: "transactions", label: "Clearings Book", icon: Wallet },
                  { id: "transfers", label: "Wire Transfer", icon: Send },
                  { id: "cards", label: "Cards Firewall", icon: CreditCard },
                  { id: "bills", label: "Pay Utilities", icon: Calendar },
                  { id: "savings", label: "Savings Vaults", icon: Award },
                  { id: "investments", label: "Asset Portfolios", icon: TrendingUp },
                  { id: "assistant", label: "AI Finance Coach", icon: Cpu },
                  { id: "admin", label: "Control Center", icon: Users },
                  { id: "settings", label: "Ledger Settings", icon: Settings },
                ].map((tab) => {
                  const IconComp = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <button 
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`w-full px-3 py-2 text-xs font-medium rounded-lg flex items-center justify-between transition-all text-left cursor-pointer ${
                        isActive 
                          ? (theme === "dark" ? "active-nav-item" : "active-nav-item-light")
                          : "text-white/40 hover:text-white"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <IconComp className={`w-4 h-4 ${isActive ? "text-[#00D1FF]" : "text-white/20"}`} />
                        <span>{tab.label}</span>
                      </div>
                      <span className={`w-1 h-1 rounded-full ${isActive ? "bg-[#00D1FF]" : "bg-transparent"}`} />
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Private customer tier label & signout */}
            <div className={`pt-4 border-t space-y-4 ${theme === "dark" ? "border-white/5" : "border-slate-200"}`}>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/5 flex items-center justify-center font-bold text-xs text-[#00D1FF]">
                  PN
                </div>
                <div>
                  <span className="block text-xs font-semibold text-slate-200 uppercase leading-none">{user?.name || "Paul Nwosu"}</span>
                  <span className="text-[10px] text-white/30 font-mono">VIP Signatory Tier</span>
                </div>
              </div>

              <button 
                onClick={handleSignOut}
                className="w-full py-2 bg-transparent text-left font-mono tracking-wider text-[9px] text-white/30 hover:text-[#00D1FF] flex items-center gap-2 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 shrink-0" />
                <span>TERMINATE SECURE SESSION</span>
              </button>
            </div>
          </aside>

          {/* MASTER CONTENT CONTAINER */}
          <main className={`flex-1 flex flex-col h-full overflow-hidden ${
            theme === "dark" ? "bg-[#05070A]" : "bg-white"
          }`}>
            
            {/* Header control line */}
            <header className={`px-6 py-4 border-b flex justify-between items-center ${
              theme === "dark" ? "border-white/5 bg-[#05070A]" : "border-slate-200 bg-white"
            }`}>
              <div className="flex gap-4 items-center">
                <span className="p-1 px-2.5 font-mono text-[9px] rounded-full bg-white/5 text-[#00D1FF] border border-white/5 tracking-widest uppercase">
                  ENC CON: SSL 1.3
                </span>
                <span className="hidden sm:inline font-mono text-[9px] text-white/20 uppercase">
                  Session token: verified-envelope-0x419
                </span>
              </div>

              <div className="flex items-center gap-4">
                {/* Theme switch button */}
                <button 
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="text-xs font-mono text-white/40 hover:text-white border border-white/5 hover:bg-white/5 rounded-lg px-2.5 py-1 transition-colors cursor-pointer"
                >
                  Theme: <span className="uppercase font-bold">{theme}</span>
                </button>
                <span className="text-xs font-mono text-slate-500">UTC System Time: 17:24</span>
              </div>
            </header>

            {/* Inner scrollable block */}
            <div className="flex-1 overflow-y-auto p-6 max-w-7xl w-full mx-auto space-y-6">
              
              {/* Conditional rendering depending on tab selections */}
              {activeTab === "dashboard" && (
                <DashboardTab 
                  balances={balances}
                  transactions={transactions}
                  onSelectTab={setActiveTab as any}
                  hideBalance={hideBalance}
                  setHideBalance={setHideBalance}
                  aiInsights={aiInsights}
                  streakMessage={streakMessage}
                  insightsLoading={insightsLoading}
                  onRunDiagnostic={fetchGeminiInsights}
                  userEmail={user?.email || "nwosupaul3@gmail.com"}
                  onFundWallet={handleFundWallet}
                />
              )}

              {activeTab === "transactions" && (
                <div className="space-y-6 animate-fade-in text-slate-100">
                  <div>
                    <h2 className="text-xl font-bold font-display text-white">Consolidated Clearing Books</h2>
                    <p className="text-xs text-slate-400">Examine TLS transactional audit records and escrow completions</p>
                  </div>

                  <div className="glass-panel p-5 rounded-2xl border border-slate-900 space-y-4">
                    <div className="flex justify-between items-center flex-wrap gap-4 pt-1">
                      <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                        Complete Clearings ledger
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-slate-900 font-mono text-slate-500 uppercase">
                            <th className="py-2.5">Clear Code</th>
                            <th className="py-2.5">Signatory Destination</th>
                            <th className="py-2.5">Category</th>
                            <th className="py-2.5">Date</th>
                            <th className="py-2.5">Clearing Rate</th>
                            <th className="py-2.5 text-right">Value Asset</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-1000">
                          {transactions.map((tx) => (
                            <tr key={tx.id} className="hover:bg-slate-950/20">
                              <td className="py-3 font-mono text-slate-500 text-[10px]">{tx.id}</td>
                              <td className="py-3 font-semibold text-slate-200">{tx.merchant}</td>
                              <td className="py-3">
                                <span className="bg-slate-900 border border-slate-850 px-2 py-0.5 rounded font-mono text-[9px]">
                                  {tx.category}
                                </span>
                              </td>
                              <td className="py-3 text-slate-400">{tx.date}</td>
                              <td className="py-3">
                                <span className="text-emerald-400 font-bold font-mono">TLSSECURE</span>
                              </td>
                              <td className={`py-3 text-right font-mono font-bold ${
                                tx.type === "credit" ? "text-emerald-400" : "text-slate-300"
                              }`}>
                                {tx.type === "credit" ? "+" : "-"}{tx.currency === Currency.USD ? "$" : tx.currency === Currency.GBP ? "£" : tx.currency === Currency.EUR ? "€" : "₦"}{tx.amount.toLocaleString()}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "transfers" && (
                <div className="space-y-6 animate-fade-in text-slate-100 max-w-3xl">
                  <div>
                    <h2 className="text-xl font-bold font-display text-white">Execute Sovereign Wire Transfer</h2>
                    <p className="text-xs text-slate-400">Clear cross-border transactions instantaneously using encrypted gateways</p>
                  </div>

                  {!showTransferSuccess ? (
                    <div className="glass-panel p-6 rounded-2xl border border-slate-900 space-y-6">
                      <h3 className="text-sm font-semibold text-white font-display">Capital allocation instruction</h3>
                      
                      <form onSubmit={handleExecuteTransfer} className="space-y-4">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Recipient Ledger / Username (@)</label>
                            <input 
                              type="text"
                              required
                              placeholder="e.g. @fola_k or NG-2201-9988"
                              value={recipientAccount}
                              onChange={(e) => setRecipientAccount(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-900 px-3 py-2.5 text-xs rounded-xl text-slate-200 outline-none"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Recipient Biller Bank</label>
                            <input 
                              type="text"
                              required
                              value={recipientBank}
                              onChange={(e) => setRecipientBank(e.target.value)}
                              placeholder="Union Bank of Bitachon"
                              className="w-full bg-slate-950 border border-slate-900 px-3 py-2.5 text-xs rounded-xl text-slate-200 outline-none"
                            />
                          </div>
                        </div>

                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Asset Cash Value</label>
                            <input 
                              type="number"
                              required
                              placeholder="0.00"
                              value={transferAmount}
                              onChange={(e) => setTransferAmount(e.target.value)}
                              className="w-full bg-slate-950 border border-slate-900 px-3 py-2.5 text-xs rounded-xl text-slate-200 outline-none"
                            />
                          </div>

                          <div className="space-y-1.5">
                            <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Base Clearing Currency</label>
                            <select 
                              value={transferCurrency}
                              onChange={(e) => setTransferCurrency(e.target.value as Currency)}
                              className="w-full bg-slate-950 border border-slate-900 px-3 py-2.5 text-xs rounded-xl text-slate-350 outline-none cursor-pointer"
                            >
                              <option value={Currency.USD}>USD Wallet ($)</option>
                              <option value={Currency.EUR}>EUR Wallet (€)</option>
                              <option value={Currency.GBP}>GBP Wallet (£)</option>
                              <option value={Currency.NGN}>NGN Wallet (₦)</option>
                            </select>
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-wider">Signatory Narration</label>
                          <input 
                            type="text"
                            required
                            value={transferNarration}
                            onChange={(e) => setTransferNarration(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-900 px-3 py-2.5 text-xs rounded-xl text-slate-200 outline-none"
                          />
                        </div>

                        <div className="space-y-1.5 border-t border-slate-900/60 pt-4 max-w-sm">
                          <label className="block text-[10px] font-mono text-slate-400 uppercase tracking-widest">Signatory authorization PIN</label>
                          <input 
                            type="password"
                            maxLength={4}
                            placeholder="••••"
                            value={transferPin}
                            onChange={(e) => setTransferPin(e.target.value.replace(/\D/g, ""))}
                            className="w-full font-mono tracking-[0.25em] bg-slate-950 border border-slate-900 px-3 py-2 rounded-xl text-center outline-none"
                          />
                          <span className="block text-[8px] font-mono text-slate-500 uppercase">Input '1204' to sign clearing certificate</span>
                        </div>

                        <div className="pt-4 border-t border-slate-900/60 flex justify-end gap-3">
                          <button 
                            type="button"
                            onClick={() => {
                              setTransferAmount("");
                              setRecipientAccount("");
                            }}
                            className="px-4 py-2 border border-slate-800 text-xs text-slate-400 rounded-xl"
                          >
                            Recycle View
                          </button>
                          <button 
                            type="submit"
                            className="px-6 py-2 bg-gradient-to-r from-blue-700 to-indigo-650 hover:from-blue-600 rounded-xl text-xs font-bold text-white shadow shadow-blue-900 active:scale-95 transition-transform"
                          >
                            Sign Ledger Instruction
                          </button>
                        </div>
                      </form>
                    </div>
                  ) : (
                    <div className="glass-panel p-8 rounded-2xl border border-slate-900 space-y-6 text-center max-w-lg mx-auto">
                      <div className="w-16 h-16 rounded-full bg-emerald-950/20 border border-emerald-900/20 text-emerald-400 flex items-center justify-center mx-auto animate-pulse">
                        <Check className="w-8 h-8" />
                      </div>
                      
                      <div className="space-y-2">
                        <h3 className="text-lg font-bold font-display text-white">Exchange Clearing Complete</h3>
                        <p className="text-xs text-slate-400 max-w-sm mx-auto">
                          Asset certificate settled. Ledger rebalanced successfully across decentralized nodes.
                        </p>
                      </div>

                      <div className="bg-slate-950 p-4 border border-slate-900 rounded-xl text-xs font-mono space-y-1.5 text-left text-slate-500">
                        <div className="flex justify-between">
                          <span>Clearing Code:</span>
                          <span className="text-slate-350">TX-TRSF-{Date.now().toString().slice(-4)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Recipient:</span>
                          <span className="text-slate-350">{recipientAccount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Exchange pipeline:</span>
                          <span className="text-emerald-400 font-bold">STABLE LOCK [TLS 1.3]</span>
                        </div>
                      </div>

                      <button 
                        onClick={() => setShowTransferSuccess(false)}
                        className="px-6 py-2 bg-slate-900 hover:bg-slate-850 rounded-xl text-xs text-slate-300 border border-slate-850 cursor-pointer"
                      >
                        Exit Clearing routine
                      </button>
                    </div>
                  )}
                </div>
              )}

              {activeTab === "cards" && (
                <CardsTab 
                  cards={cards}
                  onToggleFreeze={handleToggleFreeze}
                  onUpdateLimit={handleUpdateCardLimit}
                  onToggleInternational={handleToggleCardInternational}
                  onToggleAtm={handleToggleCardAtm}
                  onIssueVirtualCard={handleIssueVirtualCard}
                />
              )}

              {activeTab === "bills" && (
                <div className="space-y-6 animate-fade-in text-slate-100 max-w-4xl">
                  <div>
                    <h2 className="text-xl font-bold font-display text-white">Settle Scheduled Bills</h2>
                    <p className="text-xs text-slate-400">Examine outstanding corporate utilities and schedule direct settlement sweeps</p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    {billGoals.map((bill) => {
                      const isNgn = bill.category !== "Education";
                      const sym = isNgn ? "₦" : "$";

                      return (
                        <div 
                          key={bill.id}
                          className="glass-panel p-5 rounded-2xl border border-slate-900 flex flex-col justify-between"
                        >
                          <div className="space-y-3">
                            <div className="flex justify-between items-start">
                              <div>
                                <span className="text-[9px] font-mono text-slate-500 uppercase tracking-widest bg-slate-900 px-2 py-0.5 rounded border border-slate-850">
                                  {bill.category}
                                </span>
                                <h4 className="text-sm font-semibold text-slate-150 pt-1 font-display">{bill.name}</h4>
                              </div>
                              <span className="text-xs text-slate-400 font-mono">{bill.dueDate}</span>
                            </div>

                            <p className="text-[11px] text-slate-500 font-mono">Biller service agent: {bill.biller}</p>
                          </div>

                          <div className="pt-4 border-t border-slate-905/60 mt-4 flex justify-between items-center flex-wrap gap-2">
                            <div>
                              <span className="block text-lg font-bold text-slate-200 font-mono">{sym}{bill.amount.toLocaleString()}</span>
                              <span className="text-[9px] text-slate-600 font-mono">BILL ARREARS DUE</span>
                            </div>

                            <button 
                              onClick={() => handlePayBill(bill.id)}
                              className="px-4 py-2 bg-slate-900 hover:bg-slate-850 text-xs font-semibold rounded-xl text-slate-200 border border-slate-850 active:scale-95 transition-transform cursor-pointer"
                            >
                              Settle Escrow
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === "savings" && (
                <SavingsTab 
                  vaults={vaults}
                  balances={balances}
                  onAddVault={handleAddSavingsVault}
                  onAllocateFunds={handleAllocateSavings}
                  onDeleteVault={handleDeleteVault}
                />
              )}

              {activeTab === "investments" && (
                <InvestmentTab 
                  investments={investments}
                  balances={balances}
                  onTradeAsset={handleTradeAsset}
                />
              )}

              {activeTab === "assistant" && (
                <div className="h-[calc(100vh-140px)] flex flex-col space-y-4 animate-fade-in text-slate-100">
                  
                  {/* Assistant Title header */}
                  <div className="flex justify-between items-center shrink-0">
                    <div>
                      <h2 className="text-lg font-bold font-display text-white">AI Private Banker Suite</h2>
                      <p className="text-xs text-slate-400">Contextual wealth counseling powered by server-side Gemini intelligence</p>
                    </div>

                    <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-900/10 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      Live Grounded
                    </span>
                  </div>

                  {/* Message stack */}
                  <div className="flex-1 glass-panel border border-slate-900 rounded-2xl p-5 overflow-y-auto space-y-4">
                    {chatMessages.map((msg, index) => (
                      <div 
                        key={index}
                        className={`flex gap-3 max-w-lg ${msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"}`}
                      >
                        <div className={`w-8 h-8 rounded-xl shrink-0 flex items-center justify-center font-bold text-xs ${
                          msg.sender === "user" 
                            ? "bg-slate-900 border border-slate-800 text-blue-400" 
                            : "bg-blue-950 border border-blue-900/30 text-white"
                        }`}>
                          {msg.sender === "user" ? "PN" : "AI"}
                        </div>

                        <div className={`p-3.5 rounded-2xl border text-xs leading-relaxed font-mono ${
                          msg.sender === "user"
                            ? "bg-slate-905 border-slate-900 text-slate-200 rounded-tr-none"
                            : "bg-slate-950/90 border-slate-900 text-slate-350 rounded-tl-none whitespace-pre-wrap"
                        }`}>
                          <p>{msg.text}</p>
                          <span className="block text-[8px] text-slate-600 font-mono text-right pt-1 uppercase">
                            {msg.timestamp}
                          </span>
                        </div>
                      </div>
                    ))}

                    {chatLoading && (
                      <div className="flex gap-3 max-w-lg mr-auto">
                        <div className="w-8 h-8 rounded-xl shrink-0 bg-blue-950 border border-blue-900/30 text-white flex items-center justify-center font-bold animate-pulse">
                          AI
                        </div>
                        <div className="p-3.5 rounded-2xl bg-slate-950/90 border border-slate-900 text-xs text-slate-500 font-mono italic animate-pulse">
                          Bitachon private analyzer parsing ledger coefficients...
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Preset Quick pills */}
                  <div className="shrink-0 flex flex-wrap gap-2 justify-start">
                    <button 
                      onClick={() => handleSendChatMessage("Scan my active subscription loads.")}
                      className="px-3 py-1.5 bg-slate-900 border border-slate-850 rounded-lg text-[10px] text-slate-300 hover:text-white hover:border-slate-800 text-left font-mono active:scale-95"
                    >
                      🔮 Analyse subscriptions
                    </button>
                    <button 
                      onClick={() => handleSendChatMessage("Provide recommendations for USD Vault lock APYs.")}
                      className="px-3 py-1.5 bg-slate-900 border border-slate-850 rounded-lg text-[10px] text-slate-300 hover:text-white hover:border-slate-800 text-left font-mono active:scale-95"
                    >
                      📈 Suggest Vault targets
                    </button>
                    <button 
                      onClick={() => handleSendChatMessage("What threat parameters protect my virtual cards?")}
                      className="px-3 py-1.5 bg-slate-900 border border-slate-850 rounded-lg text-[10px] text-slate-300 hover:text-white hover:border-slate-800 text-left font-mono active:scale-95"
                    >
                      🛡️ Card firewalls check
                    </button>
                  </div>

                  {/* Input form */}
                  <form 
                    onSubmit={(e) => { e.preventDefault(); handleSendChatMessage(); }}
                    className="shrink-0 flex gap-2"
                  >
                    <input 
                      type="text"
                      placeholder="Ask the Bitachon suite about budgets, fraud analysis, or vaults..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      className="flex-1 bg-slate-950 border border-slate-900 rounded-xl px-4 py-3 text-xs text-slate-200 outline-none focus:border-slate-850 placeholder:text-slate-700"
                    />
                    <button 
                      type="submit"
                      className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white rounded-xl shadow active:scale-95 transition-transform cursor-pointer"
                    >
                      Query Assistant
                    </button>
                  </form>

                </div>
              )}

              {activeTab === "admin" && (
                <AdminTab 
                  kycUsers={kycUsers}
                  onApproveKYC={handleApproveKYCUser}
                  onRejectKYC={handleDenyKYCUser}
                  transactionsAudit={transactions}
                />
              )}

              {activeTab === "settings" && (
                <div className="space-y-6 animate-fade-in text-slate-100 max-w-2xl">
                  <div>
                    <h2 className="text-xl font-bold font-display text-white">Covenant Ledger Settings</h2>
                    <p className="text-xs text-slate-400">Configure safety rules, cryptographic coordinates, or recycle local state</p>
                  </div>

                  <div className="glass-panel p-6 rounded-2xl border border-slate-900 space-y-6">
                    <h3 className="text-sm font-semibold font-display text-white">Client session diagnostics</h3>
                    
                    <div className="space-y-4">
                      {/* Sandbox Reset */}
                      <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl flex items-center justify-between flex-wrap gap-4">
                        <div className="space-y-0.5">
                          <span className="text-xs font-semibold text-slate-200">Reset Local Sandbox State</span>
                          <p className="text-[10px] text-slate-500 leading-none">Revert balances, virtual cards, and holdings to starting values</p>
                        </div>
                        <button 
                          onClick={handleGlobalReset}
                          className="px-4 py-2 bg-red-950/20 border border-red-900/30 hover:bg-red-950/40 text-red-400 rounded-xl text-xs font-semibold active:scale-95 transition-transform"
                        >
                          Recycle State variables
                        </button>
                      </div>

                      {/* Device status info */}
                      <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl text-xs font-mono space-y-1.5 text-slate-550 leading-relaxed">
                        <div className="flex justify-between">
                          <span>Connection Tunnel encryption:</span>
                          <span className="text-emerald-400 font-bold">ACTIVE (TLS 1.3)</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Compliance state:</span>
                          <span className="text-slate-350">SANDBOX VERIFIED</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Signatory biometric ID certificate:</span>
                          <span className="text-blue-400">ENROLLED [HARDWARE KEY ON]</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </main>

        </div>
      )}

    </div>
  );
}

// Minimal inline replacement classes to prevent React TypeScript warnings for missing components
function ShieldCheck({ className }: { className?: string }) {
  return <Shield className={className} />
}
