import { Currency, Transaction, VirtualCard, BillPaymentGoal, SavingsVault, InvestmentAsset, KYCUser } from "./types";

export const INITIAL_ACCOUNTS = [
  { currency: Currency.USD, symbol: "$", balance: 142050.0, accountNumber: "US-8812-4091" },
  { currency: Currency.EUR, symbol: "€", balance: 94200.0, accountNumber: "EU-2210-9943" },
  { currency: Currency.GBP, symbol: "£", balance: 78910.0, accountNumber: "UK-5431-1002" },
  { currency: Currency.NGN, symbol: "₦", balance: 48500200.0, accountNumber: "NG-7703-4122" },
];

export const INITIAL_TRANSACTIONS: Transaction[] = [
  {
    id: "tx-101",
    amount: 12000,
    currency: Currency.USD,
    category: "Transfer",
    merchant: "Alexander Vance (Direct Transfer)",
    date: "2026-05-22",
    type: "debit",
    status: "completed",
  },
  {
    id: "tx-102",
    amount: 8500,
    currency: Currency.NGN,
    category: "Bill Payment",
    merchant: "Ikeja Electricity Distribution (IKEDC)",
    date: "2026-05-21",
    type: "debit",
    status: "completed",
  },
  {
    id: "tx-103",
    amount: 45000,
    currency: Currency.USD,
    category: "Investment",
    merchant: "Treasury Bills ETF Primary Issue",
    date: "2026-05-18",
    type: "debit",
    status: "completed",
  },
  {
    id: "tx-104",
    amount: 1450,
    currency: Currency.EUR,
    category: "Income",
    merchant: "Stripe Connect Payout (Acme SaaS)",
    date: "2026-05-17",
    type: "credit",
    status: "completed",
  },
  {
    id: "tx-105",
    amount: 99,
    currency: Currency.USD,
    category: "Subscription",
    merchant: "Midjourney AI monthly tier",
    date: "2026-05-15",
    type: "debit",
    status: "completed",
    suspicious: true, // Let them flag or explore suspicious fraud alerting
  },
  {
    id: "tx-106",
    amount: 520,
    currency: Currency.GBP,
    category: "Card Spend",
    merchant: "Selfridges London flagship store",
    date: "2026-05-14",
    type: "debit",
    status: "completed",
  },
  {
    id: "tx-107",
    amount: 153000,
    currency: Currency.NGN,
    category: "Income",
    merchant: "Username transfer from @fola_k",
    date: "2026-05-10",
    type: "credit",
    status: "completed",
  },
  {
    id: "tx-108",
    amount: 10,
    currency: Currency.USD,
    category: "Subscription",
    merchant: "Github Copilot subscription",
    date: "2026-05-08",
    type: "debit",
    status: "completed",
  },
];

export const INITIAL_CARDS: VirtualCard[] = [
  {
    id: "card-1",
    cardNumber: "•••• •••• •••• 8109",
    holderName: "PAUL NWOSU",
    expiryDate: "10/31",
    cvv: "419",
    frozen: false,
    limit: 10000,
    spent: 2450,
    color: "carbon",
    intlEnabled: true,
    atmEnabled: true,
  },
  {
    id: "card-2",
    cardNumber: "•••• •••• •••• 4255",
    holderName: "PAUL NWOSU",
    expiryDate: "05/30",
    cvv: "324",
    frozen: false,
    limit: 3000,
    spent: 99,
    color: "sapphire",
    intlEnabled: true,
    atmEnabled: false,
  },
  {
    id: "card-3",
    cardNumber: "•••• •••• •••• 1204",
    holderName: "ACME CORP DEPUTY",
    expiryDate: "12/28",
    cvv: "910",
    frozen: true,
    limit: 25000,
    spent: 12050,
    color: "gold",
    intlEnabled: false,
    atmEnabled: true,
  },
];

export const GENERAL_BILL_SCHEDULES: BillPaymentGoal[] = [
  { id: "bill-1", name: "Premium MTN Unlimited Data", category: "Data", amount: 15000, biller: "MTN Communications", dueDate: "In 4 Days" },
  { id: "bill-2", name: "Metropolitan Power Grid (Electricity)", category: "Electricity", amount: 35000, biller: "NEPA Prepaid Service", dueDate: "In 9 Days" },
  { id: "bill-3", name: "Fibre Broadband (Home Workspace)", category: "Internet", amount: 24500, biller: "Spectranet Premium", dueDate: "In 12 Days" },
  { id: "bill-4", name: "Stanford Business Masterclass", category: "Education", amount: 450, biller: "Stanford University Online", dueDate: "In 20 Days" },
];

export const INITIAL_VAULTS: SavingsVault[] = [
  { id: "vault-1", name: "Emergency Operating Reserve", targetAmount: 25000, currentAmount: 18500, category: "Emergency", dateCreated: "2026-01-10" },
  { id: "vault-2", name: "Next-Gen Dev Rig (Quantum Tech)", targetAmount: 8500, currentAmount: 4300, category: "Techno", dateCreated: "2026-03-02" },
  { id: "vault-3", name: "St. Moritz Luxury Retreat", targetAmount: 12000, currentAmount: 9800, category: "Travel", dateCreated: "2026-02-15", lockedUntil: "2026-11-20" },
];

export const INVESTMENT_OPTIONS: InvestmentAsset[] = [
  { id: "inv-1", name: "Nvidia Corporation", ticker: "NVDA", category: "Stock", price: 124.52, change24h: 3.82, aiSuggestion: "Buy", riskLevel: "Medium", holdings: 120 },
  { id: "inv-2", name: "Bitcoin Primary Spot", ticker: "BTC", category: "Crypto", price: 91420.0, change24h: 1.45, aiSuggestion: "Hold", riskLevel: "High", holdings: 0.15 },
  { id: "inv-3", name: "Ethereum Decentralized", ticker: "ETH", category: "Crypto", price: 3450.8, change24h: -2.10, aiSuggestion: "Buy", riskLevel: "High", holdings: 1.4 },
  { id: "inv-4", name: "Sovereign Gold Bond ETF", ticker: "GLD", category: "Stock", price: 218.4, change24h: 0.15, aiSuggestion: "Hold", riskLevel: "Low", holdings: 10 },
  { id: "inv-5", name: "U.S. 10-Year Treasury Yield Security", ticker: "US10Y", category: "Treasury", price: 100.0, change24h: 0.0, aiSuggestion: "Hold", riskLevel: "Low", holdings: 15000 },
  { id: "inv-6", name: "Solana Supernet Token", ticker: "SOL", category: "Crypto", price: 184.2, change24h: 8.94, aiSuggestion: "Buy", riskLevel: "Extremely High", holdings: 0 },
];

export const INITIAL_KYC_USERS: KYCUser[] = [
  {
    id: "kyc-001",
    fullName: "Aaliyah Al-Mansoor",
    email: "aaliyah.mansoor@dubaimarkets.ae",
    selfieUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
    idDocument: "Dubai Sovereign Passport #AU-88201",
    status: "pending",
    riskScore: 12,
    submittedAt: "2026-05-23T10:14:00Z",
  },
  {
    id: "kyc-002",
    fullName: "Arthur Pendelton",
    email: "arthur@pendelton-equity.co.uk",
    selfieUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
    idDocument: "UK Driving License #PENDEL81029",
    status: "pending",
    riskScore: 48,
    submittedAt: "2026-05-23T11:45:00Z",
  },
  {
    id: "kyc-003",
    fullName: "Dmitri Volkov",
    email: "dmitri.cyber@runwaysecurity.ru",
    selfieUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
    idDocument: "Passport #RU-99201D",
    status: "pending",
    riskScore: 82, // High risk flags auto-detection!
    submittedAt: "2026-05-23T14:30:00Z",
  },
  {
    id: "kyc-004",
    fullName: "Elena Rostova",
    email: "elena.rost@swissfunds.ch",
    selfieUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
    idDocument: "Swiss National ID #SW-2901-44",
    status: "approved",
    riskScore: 5,
    submittedAt: "2026-05-20T08:00:00Z",
  }
];

export const FAQ_ITEMS = [
  {
    question: "What does the name 'Bitachon' denote?",
    answer: "Bitachon is the Hebrew term representing complete trust, secure confidence, and absolute peace of mind. We hold this value as our guiding charter: guaranteeing that your private capital, virtual card limits, and cross-border multi-currency transactions are fortified with absolute digital security.",
  },
  {
    question: "How does the multicurrency wallet exchange operate?",
    answer: "With Bank Bitachon, you can instantly swap liquid capital between USD, EUR, GBP, and NGN accounts. Transactions are protected utilizing localized clearing channels and computed instantaneously at institutional real-time treasury rates.",
  },
  {
    question: "Are Bitachon's virtual cards secure for international checkouts?",
    answer: "Absolutely. Our virtual card system enforces single-use tokenized firewalls. You can adjust transaction ceilings, lock local ATM integrations, freeze/unfreeze cards immediately in one-click, and toggle international cross-border transfers instantly.",
  },
  {
    question: "How does the AI Financial Assistant help with my budgeting?",
    answer: "Our engine uses server-side Gemini intelligence to run diagnostic scans on your active transactions. It parses merchant data to isolate subscription bloat, advise on savings goals limits, and alert you dynamically to suspicious charge structures.",
  },
];
