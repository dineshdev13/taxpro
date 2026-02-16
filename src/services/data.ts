import type { Transaction, Asset, Liability, OptimizationTip, TaxInvestment, UserData } from "../types";

const TRANSACTIONS_KEY = 'tax_savings_pro_transactions';
const ASSETS_KEY = 'tax_savings_pro_assets';
const LIABILITIES_KEY = 'tax_savings_pro_liabilities';
const TIPS_KEY = 'tax_savings_pro_tips';
const TAX_INVESTMENTS_KEY = 'tax_savings_pro_tax_investments';
// Helper key for tips if we want to save user specific generated tips, 
// strictly speaking tips are usually system generated but we'll stick to the pattern
const TIP_DATA_KEY = 'tax_savings_pro_user_tips';

// UserData moved to types.ts

export const DataService = {
    getData: (userEmail: string): UserData => {
        if (!userEmail) return { transactions: [], assets: [], liabilities: [], tips: [], taxInvestments: [] };

        const allTransactions = JSON.parse(localStorage.getItem(TRANSACTIONS_KEY) || '{}');
        const allAssets = JSON.parse(localStorage.getItem(ASSETS_KEY) || '{}');
        const allLiabilities = JSON.parse(localStorage.getItem(LIABILITIES_KEY) || '{}');
        const allTips = JSON.parse(localStorage.getItem(TIPS_KEY) || '{}');
        const allTaxInvestments = JSON.parse(localStorage.getItem(TAX_INVESTMENTS_KEY) || '{}');

        return {
            transactions: allTransactions[userEmail] || [],
            assets: allAssets[userEmail] || [],
            liabilities: allLiabilities[userEmail] || [],
            tips: allTips[userEmail] || [],
            taxInvestments: allTaxInvestments[userEmail] || []
        };
    },

    // Add methods for adding data
    addTransaction: (email: string, transaction: Transaction) => {
        const data = DataService.getData(email);
        data.transactions.unshift(transaction); // Add to beginning
        DataService.saveData(email, data);
    },

    addAsset: (email: string, asset: Asset) => {
        const data = DataService.getData(email);
        data.assets.push(asset);
        DataService.saveData(email, data);
    },

    addLiability: (email: string, liability: Liability) => {
        const data = DataService.getData(email);
        data.liabilities.push(liability);
        DataService.saveData(email, data);
    },

    addTaxInvestment: (email: string, investment: TaxInvestment) => {
        const data = DataService.getData(email);
        data.taxInvestments.push(investment);
        DataService.saveData(email, data);
    },

    saveData: (email: string, data: UserData) => {
        const allTransactions = JSON.parse(localStorage.getItem(TRANSACTIONS_KEY) || '{}');
        const allAssets = JSON.parse(localStorage.getItem(ASSETS_KEY) || '{}');
        const allLiabilities = JSON.parse(localStorage.getItem(LIABILITIES_KEY) || '{}');
        const allTips = JSON.parse(localStorage.getItem(TIP_DATA_KEY) || '{}'); // Using a different key for custom tips if needed, or just reusing generic tips key if we want to simulate user-specific tips
        const allTaxInvestments = JSON.parse(localStorage.getItem(TAX_INVESTMENTS_KEY) || '{}');

        allTransactions[email] = data.transactions;
        allAssets[email] = data.assets;
        allLiabilities[email] = data.liabilities;
        allTaxInvestments[email] = data.taxInvestments;

        localStorage.setItem(TRANSACTIONS_KEY, JSON.stringify(allTransactions));
        localStorage.setItem(ASSETS_KEY, JSON.stringify(allAssets));
        localStorage.setItem(LIABILITIES_KEY, JSON.stringify(allLiabilities));
        localStorage.setItem(TAX_INVESTMENTS_KEY, JSON.stringify(allTaxInvestments));
    }
};
