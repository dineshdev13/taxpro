import type { UserData, OptimizationTip } from "../types";

// Simple Id generator
const generateId = () => Math.random().toString(36).substr(2, 9);

export const OptimizationService = {
    generateTips: (data: UserData): OptimizationTip[] => {
        const tips: OptimizationTip[] = [];

        // 1. 80C Analysis (Cap: 1.5L)
        const investment80C = data.taxInvestments
            .filter(inv => inv.section === "80C")
            .reduce((sum, inv) => sum + inv.amount, 0);

        const cap80C = 150000;
        if (investment80C < cap80C) {
            const shortfall = cap80C - investment80C;
            tips.push({
                id: generateId(),
                title: "Maximize 80C Deduction",
                description: `You have invested ₹${investment80C.toLocaleString()} in 80C. Invest another ₹${shortfall.toLocaleString()} to save tax. Options: ELSS, PPF, LIC.`,
                estimatedSavings: Math.round(shortfall * 0.312), // Approx 30% + cess
                tag: "80C",
                priority: "High"
            });
        }

        // 2. 80D Analysis (Health Insurance)
        const investment80D = data.taxInvestments
            .filter(inv => inv.section === "80D")
            .reduce((sum, inv) => sum + inv.amount, 0);

        if (investment80D === 0) {
            tips.push({
                id: generateId(),
                title: "Get Health Insurance (80D)",
                description: "You haven't claimed any 80D deduction. Buying health insurance for yourself and parents can save tax up to ₹75,000.",
                estimatedSavings: 15600, // Approx tax on 50k
                tag: "80D",
                priority: "Medium"
            });
        }

        // 3. Spending Analysis
        const income = data.transactions
            .filter(t => t.amount > 0)
            .reduce((sum, t) => sum + t.amount, 0);

        const expense = Math.abs(data.transactions
            .filter(t => t.amount < 0)
            .reduce((sum, t) => sum + t.amount, 0));

        if (income > 0 && expense > (income * 0.7)) {
            tips.push({
                id: generateId(),
                title: "High Monthly Spending",
                description: `Your expenses are ${Math.round((expense / income) * 100)}% of your income. Consider following the 50-30-20 rule.`,
                estimatedSavings: Math.round((expense - (income * 0.5)) * 12), // Annualized savings if reduced to 50%
                tag: "Other",
                priority: "High"
            });
        }

        // 4. Portfolio Diversification
        const assets = data.assets;
        const totalPortfolioValue = assets.reduce((sum, a) => sum + a.value, 0);

        if (totalPortfolioValue > 0) {
            const uniqueTypes = new Set(assets.map(a => a.type));
            if (uniqueTypes.size === 1) {
                tips.push({
                    id: generateId(),
                    title: "Diversify Portfolio",
                    description: `100% of your assets are in ${Array.from(uniqueTypes)[0]}. Diversify across Equity, Gold, and Debt to reduce risk.`,
                    estimatedSavings: 0, // Indirect savings
                    tag: "Other", // Using Other for Investing as tag type is limited
                    priority: "Medium"
                });
            }
        } else if (totalPortfolioValue === 0 && income > 50000) {
            tips.push({
                id: generateId(),
                title: "Start Investing (SIP)",
                description: "You have income but no investments. Start a monthly SIP of ₹5,000 to build wealth.",
                estimatedSavings: 0,
                tag: "Other",
                priority: "High"
            });
        }

        // 5. Housing Loan Interest (Section 24) - If "Other" deduction is low
        // This is a generic tip if we don't have specifics
        const housingInterest = data.taxInvestments.some(inv => inv.section === "Other" && inv.description.toLowerCase().includes("home loan"));
        if (!housingInterest) {
            tips.push({
                id: generateId(),
                title: "Claim Home Loan Interest",
                description: "If you have a home loan, you can claim up to ₹2L interest deduction under Section 24.",
                estimatedSavings: 62400,
                tag: "Other", // Should add Section24 tag if possible
                priority: "Low"
            });
        }

        return tips;
    }
};
