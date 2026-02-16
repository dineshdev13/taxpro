import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CreditCard, PieChart, PiggyBank } from "lucide-react";
import { useUser } from "../context/UserContext";
import { DataService } from "../services/data";
import type { Transaction, Asset, TaxInvestment, TransactionCategory, AssetType, TaxSection } from "../types";

export default function AddData() {
    const navigate = useNavigate();
    const { email } = useUser();
    const [activeTab, setActiveTab] = useState<"SELECT" | "TRANSACTION" | "PORTFOLIO" | "TAX">("SELECT");

    // Form States
    const [transactionForm, setTransactionForm] = useState({
        amount: "",
        category: "Bills" as TransactionCategory,
        type: "Expense" as "Income" | "Expense",
        date: new Date().toISOString().split('T')[0],
        description: ""
    });

    const [portfolioForm, setPortfolioForm] = useState({
        name: "",
        type: "Stock" as AssetType,
        value: "",
        changePct: ""
    });

    const [taxForm, setTaxForm] = useState({
        description: "",
        section: "80C" as TaxSection,
        amount: "",
        date: new Date().toISOString().split('T')[0]
    });

    const handleSaveTransaction = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        const amount = parseFloat(transactionForm.amount);
        const finalAmount = transactionForm.type === "Expense" ? -Math.abs(amount) : Math.abs(amount);

        const newTransaction: Transaction = {
            id: Date.now().toString(),
            date: transactionForm.date,
            description: transactionForm.description || transactionForm.category,
            category: transactionForm.category,
            amount: finalAmount,
            paymentMethod: "UPI", // Default for now
        };

        DataService.addTransaction(email, newTransaction);
        navigate("/dashboard");
    };

    const handleSavePortfolio = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        const newAsset: Asset = {
            id: Date.now().toString(),
            name: portfolioForm.name,
            type: portfolioForm.type,
            value: parseFloat(portfolioForm.value),
            changePct: parseFloat(portfolioForm.changePct) || 0,
            lastUpdated: new Date().toISOString().split('T')[0]
        };

        DataService.addAsset(email, newAsset);
        navigate("/dashboard");
    };

    const handleSaveTax = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email) return;

        const newInvestment: TaxInvestment = {
            id: Date.now().toString(),
            description: taxForm.description || `${taxForm.section} Investment`,
            section: taxForm.section,
            amount: parseFloat(taxForm.amount),
            date: taxForm.date
        };

        DataService.addTaxInvestment(email, newInvestment);
        navigate("/dashboard");
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex items-center gap-4">
                <button
                    onClick={() => activeTab === "SELECT" ? navigate("/dashboard") : setActiveTab("SELECT")}
                    className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                    <ArrowLeft className="h-6 w-6 text-slate-600" />
                </button>
                <h1 className="text-2xl font-bold text-slate-900">Add Financial Data</h1>
            </div>

            {/* Selection View */}
            {activeTab === "SELECT" && (
                <div className="grid md:grid-cols-3 gap-6">
                    <button
                        onClick={() => setActiveTab("TRANSACTION")}
                        className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-500 transition-all group group-hover:scale-105"
                    >
                        <div className="h-16 w-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-indigo-100 transition-colors">
                            <CreditCard className="h-8 w-8 text-indigo-600" />
                        </div>
                        <h3 className="font-semibold text-slate-900 text-lg">Add Transaction</h3>
                        <p className="text-sm text-slate-500 mt-2 text-center">Record income or expenses</p>
                    </button>

                    <button
                        onClick={() => setActiveTab("PORTFOLIO")}
                        className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-500 transition-all group"
                    >
                        <div className="h-16 w-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-emerald-100 transition-colors">
                            <PieChart className="h-8 w-8 text-emerald-600" />
                        </div>
                        <h3 className="font-semibold text-slate-900 text-lg">Add Portfolio</h3>
                        <p className="text-sm text-slate-500 mt-2 text-center">Track stocks, mutual funds</p>
                    </button>

                    <button
                        onClick={() => setActiveTab("TAX")}
                        className="flex flex-col items-center justify-center p-8 bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-amber-500 transition-all group"
                    >
                        <div className="h-16 w-16 bg-amber-50 rounded-full flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-colors">
                            <PiggyBank className="h-8 w-8 text-amber-600" />
                        </div>
                        <h3 className="font-semibold text-slate-900 text-lg">Add Tax Saving</h3>
                        <p className="text-sm text-slate-500 mt-2 text-center">80C, 80D investments</p>
                    </button>
                </div>
            )}

            {/* Forms */}
            {activeTab !== "SELECT" && (
                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
                    {/* Transaction Form */}
                    {activeTab === "TRANSACTION" && (
                        <form onSubmit={handleSaveTransaction} className="space-y-6">
                            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">New Transaction</h2>

                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
                                    <div className="flex rounded-lg border border-slate-200 p-1">
                                        {(["Expense", "Income"] as const).map((type) => (
                                            <button
                                                type="button"
                                                key={type}
                                                onClick={() => setTransactionForm({ ...transactionForm, type })}
                                                className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${transactionForm.type === type
                                                    ? type === "Income" ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"
                                                    : "text-slate-500 hover:text-slate-700"
                                                    }`}
                                            >
                                                {type}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                                    <select
                                        className="w-full rounded-lg border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"
                                        value={transactionForm.category}
                                        onChange={(e) => setTransactionForm({ ...transactionForm, category: e.target.value as TransactionCategory })}
                                    >
                                        {["Salary", "Food", "Travel", "Bills", "Shopping", "Investment", "Health", "Other"].map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Amount</label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        className="w-full rounded-lg border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"
                                        placeholder="0.00"
                                        value={transactionForm.amount}
                                        onChange={(e) => setTransactionForm({ ...transactionForm, amount: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                                    <input
                                        type="date"
                                        required
                                        className="w-full rounded-lg border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"
                                        value={transactionForm.date}
                                        onChange={(e) => setTransactionForm({ ...transactionForm, date: e.target.value })}
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Description (Optional)</label>
                                    <input
                                        type="text"
                                        className="w-full rounded-lg border-slate-200 focus:border-indigo-500 focus:ring-indigo-500"
                                        placeholder="e.g. Grocery shopping"
                                        value={transactionForm.description}
                                        onChange={(e) => setTransactionForm({ ...transactionForm, description: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab("SELECT")}
                                    className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm"
                                >
                                    Save Transaction
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Portfolio Form */}
                    {activeTab === "PORTFOLIO" && (
                        <form onSubmit={handleSavePortfolio} className="space-y-6">
                            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">Add Portfolio Asset</h2>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Asset Name</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g. Reliance, Bitcoin"
                                        className="w-full rounded-lg border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
                                        value={portfolioForm.name}
                                        onChange={(e) => setPortfolioForm({ ...portfolioForm, name: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Type</label>
                                    <select
                                        className="w-full rounded-lg border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
                                        value={portfolioForm.type}
                                        onChange={(e) => setPortfolioForm({ ...portfolioForm, type: e.target.value as AssetType })}
                                    >
                                        {["Stock", "MutualFund", "Gold", "Crypto", "RealEstate", "Other"].map(t => (
                                            <option key={t} value={t}>{t}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Current Value</label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        className="w-full rounded-lg border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
                                        placeholder="0.00"
                                        value={portfolioForm.value}
                                        onChange={(e) => setPortfolioForm({ ...portfolioForm, value: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Change % (Approx)</label>
                                    <input
                                        type="number"
                                        className="w-full rounded-lg border-slate-200 focus:border-emerald-500 focus:ring-emerald-500"
                                        placeholder="0"
                                        value={portfolioForm.changePct}
                                        onChange={(e) => setPortfolioForm({ ...portfolioForm, changePct: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab("SELECT")}
                                    className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm"
                                >
                                    Save Asset
                                </button>
                            </div>
                        </form>
                    )}

                    {/* Tax Form */}
                    {activeTab === "TAX" && (
                        <form onSubmit={handleSaveTax} className="space-y-6">
                            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-4">Add Tax Investment</h2>
                            <div className="grid sm:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Section</label>
                                    <select
                                        className="w-full rounded-lg border-slate-200 focus:border-amber-500 focus:ring-amber-500"
                                        value={taxForm.section}
                                        onChange={(e) => setTaxForm({ ...taxForm, section: e.target.value as TaxSection })}
                                    >
                                        <option value="80C">80C (LIC, PPF, ELSS)</option>
                                        <option value="80D">80D (Health Insurance)</option>
                                        <option value="NPS">NPS (Tier 1)</option>
                                        <option value="HRA">HRA (Rent)</option>
                                        <option value="Other">Other</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Amount Invested</label>
                                    <input
                                        type="number"
                                        required
                                        min="0"
                                        className="w-full rounded-lg border-slate-200 focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="0.00"
                                        value={taxForm.amount}
                                        onChange={(e) => setTaxForm({ ...taxForm, amount: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
                                    <input
                                        type="date"
                                        required
                                        className="w-full rounded-lg border-slate-200 focus:border-amber-500 focus:ring-amber-500"
                                        value={taxForm.date}
                                        onChange={(e) => setTaxForm({ ...taxForm, date: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                                    <input
                                        type="text"
                                        className="w-full rounded-lg border-slate-200 focus:border-amber-500 focus:ring-amber-500"
                                        placeholder="e.g. LIC Premium"
                                        value={taxForm.description}
                                        onChange={(e) => setTaxForm({ ...taxForm, description: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab("SELECT")}
                                    className="px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 text-sm font-medium text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm"
                                >
                                    Save Investment
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            )}
        </div>
    );
}
