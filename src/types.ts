export enum Currency {
  USD = "USD",
  EUR = "EUR",
  GBP = "GBP",
  NGN = "NGN",
}

export interface BankAccount {
  currency: Currency;
  symbol: string;
  balance: number;
  accountNumber: string;
}

export interface Transaction {
  id: string;
  amount: number;
  currency: Currency;
  category: "Transfer" | "Bill Payment" | "Investment" | "Subscription" | "Income" | "Card Spend";
  merchant: string;
  date: string;
  type: "credit" | "debit";
  status: "completed" | "pending" | "failed";
  suspicious?: boolean;
}

export interface VirtualCard {
  id: string;
  cardNumber: string;
  holderName: string;
  expiryDate: string;
  cvv: string;
  frozen: boolean;
  limit: number;
  spent: number;
  color: "gold" | "sapphire" | "emerald" | "platinum" | "carbon";
  intlEnabled: boolean;
  atmEnabled: boolean;
}

export interface BillPaymentGoal {
  id: string;
  name: string;
  category: "Airtime" | "Data" | "Electricity" | "Internet" | "Cable TV" | "Education";
  amount: number;
  biller: string;
  dueDate: string;
}

export interface SavingsVault {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  category: "Emergency" | "Techno" | "Travel" | "Investment" | "Automobile";
  dateCreated: string;
  lockedUntil?: string;
}

export interface InvestmentAsset {
  id: string;
  name: string;
  ticker: string;
  category: "Stock" | "Crypto" | "Treasury";
  price: number;
  change24h: number; // Percentage
  aiSuggestion: "Buy" | "Hold" | "Sell";
  riskLevel: "Low" | "Medium" | "High" | "Extremely High";
  holdings?: number;
}

export interface KYCUser {
  id: string;
  fullName: string;
  email: string;
  selfieUrl: string;
  idDocument: string;
  status: "approved" | "pending" | "rejected";
  riskScore: number; // 0 to 100
  submittedAt: string;
}

export interface ChatMessage {
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}
