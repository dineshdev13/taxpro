export type TransactionCategory =
    | "Salary"
    | "Food"
    | "Travel"
    | "Bills"
    | "Shopping"
    | "Investment"
    | "Health"
    | "Other";

export type PaymentMethod = "UPI" | "Card" | "Cash" | "Bank";

export interface Transaction {
    id: string;
    date: string; // YYYY-MM-DD
    description: string;
    category: TransactionCategory;
    amount: number; // positive for income, negative for expense
    paymentMethod: PaymentMethod;
    notes?: string;
}

export type AssetType =
    | "Cash"
    | "Stock"
    | "MutualFund"
    | "Gold"
    | "RealEstate"
    | "Crypto"
    | "Other";

export interface Asset {
    id: string;
    name: string;
    type: AssetType;
    value: number;
    changePct: number;
    lastUpdated: string;
}

export type LiabilityType = "Loan" | "CreditCard" | "Mortgage" | "Other";

export interface Liability {
    id: string;
    name: string;
    type: LiabilityType;
    balance: number;
    interestRate?: number;
}

export type OptimizationTag =
    | "80C"
    | "80D"
    | "HRA"
    | "NPS"
    | "CapitalGains"
    | "Other";

export type Priority = "High" | "Medium" | "Low";

export interface OptimizationTip {
    id: string;
    title: string;
    description: string;
    estimatedSavings: number;
    tag: OptimizationTag;
    priority: Priority;
}

export type TaxSection = "80C" | "80D" | "NPS" | "HRA" | "Other";

export interface TaxInvestment {
    id: string;
    description: string;
    section: TaxSection;
    amount: number;
    date: string;
}

export type ChatRole = "user" | "assistant";

export interface ChatMessage {
    id: string;
    role: ChatRole;
    content: string;
    timestamp: string;
}

export interface UserData {
    transactions: Transaction[];
    assets: Asset[];
    liabilities: Liability[];
    tips: OptimizationTip[];
    taxInvestments: TaxInvestment[];
}
