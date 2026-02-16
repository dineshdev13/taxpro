import {
    Wallet,
    TrendingUp,
    CreditCard,
    PiggyBank,
    ArrowRight,
    ChevronRight,
    PlusCircle,
} from "lucide-react";
import {
    PieChart,
    Pie,
    Cell,
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
} from "recharts";
import { Link, useNavigate } from "react-router-dom";
import { StatCard } from "../components/StatCard";
import { ChartCard } from "../components/ChartCard";
import { Badge } from "../components/Badge";
import { useUser } from "../context/UserContext";
import { DataService } from "../services/data";
import { useState, useEffect, useMemo } from "react";
import { formatCurrency } from "../utils/format";
import clsx from "clsx";
import type { Transaction, Asset, Liability, OptimizationTip, TaxInvestment } from "../types";
// ... (existing imports)

// ...

// ...

export default function Dashboard() {
    const { email } = useUser();
    const navigate = useNavigate();
    const [data, setData] = useState<{
        transactions: Transaction[];
        assets: Asset[];
        liabilities: Liability[];
        tips: OptimizationTip[];
        taxInvestments: TaxInvestment[];
    }>({
        transactions: [],
        assets: [],
        liabilities: [],
        tips: [],
        taxInvestments: []
    });

    useEffect(() => {
        if (email) {
            const userData = DataService.getData(email);
            setData(userData);
        }
    }, [email]);

    // Calculations
    const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6"];
    const totalAssets = useMemo(
        () => data.assets.reduce((acc, curr) => acc + curr.value, 0),
        [data.assets]
    );
    const totalLiabilities = useMemo(
        () => data.liabilities.reduce((acc, curr) => acc + curr.balance, 0),
        [data.liabilities]
    );
    const netWorth = totalAssets - totalLiabilities;

    // Calculate Tax Savings (Approx 30% of invested amount in tax saving sections)
    const totalSavingsRef = useMemo(
        () => data.taxInvestments.reduce((acc, curr) => acc + curr.amount, 0) * 0.3,
        [data.taxInvestments]
    );

    const monthlySpending = useMemo(() => {
        // Just sum all negative transactions for now
        return Math.abs(
            data.transactions
                .filter((t) => t.amount < 0)
                .reduce((acc, curr) => acc + curr.amount, 0)
        );
    }, [data.transactions]);

    const portfolioValue = useMemo(
        () =>
            data.assets
                .filter((a) =>
                    ["Stock", "MutualFund", "Gold", "Crypto"].includes(a.type)
                )
                .reduce((acc, curr) => acc + curr.value, 0),
        [data.assets]
    );

    const spendingByCategory = useMemo(() => {
        const categories: Record<string, number> = {};
        data.transactions
            .filter((t) => t.amount < 0)
            .forEach((t) => {
                const amount = Math.abs(t.amount);
                categories[t.category] = (categories[t.category] || 0) + amount;
            });
        return Object.entries(categories)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
            .slice(0, 5);
    }, [data.transactions]);

    const recentTransactions = data.transactions.slice(0, 6);
    const topTips = data.tips.slice(0, 3);

    // Trend Data Logic - For now return empty or 0 flat line if no data
    // In future, this would come from historical snapshots
    const netWorthTrend = useMemo(() => {
        if (data.assets.length === 0 && data.liabilities.length === 0) return [];
        // Return a flat line of current net worth for demo if we only have current state
        return [
            { month: 'Start', value: 0 },
            { month: 'Now', value: netWorth }
        ];
    }, [netWorth, data.assets, data.liabilities]);

    const hasAssets = data.assets.length > 0;
    const hasTransactions = data.transactions.length > 0;
    const hasTax = data.taxInvestments.length > 0;
    const hasAnyData = hasAssets || hasTransactions || hasTax;

    return (
        <div className="space-y-6">
            {/* KPI Cards */}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    label="Total Net Worth"
                    value={formatCurrency(netWorth)}
                    icon={Wallet}
                    trend={hasAssets ? { value: 5.2, label: "vs last month" } : undefined}
                    color="indigo"
                />
                <StatCard
                    label="Est. Tax Savings"
                    value={formatCurrency(totalSavingsRef)}
                    icon={PiggyBank}
                    color="emerald"
                />
                <StatCard
                    label="Monthly Spending"
                    value={formatCurrency(monthlySpending)}
                    icon={CreditCard}
                    trend={hasTransactions ? { value: -2.1, label: "vs last month" } : undefined}
                    color="rose"
                />
                <StatCard
                    label="Portfolio Value"
                    value={formatCurrency(portfolioValue)}
                    icon={TrendingUp}
                    trend={hasAssets ? { value: 8.4, label: "vs last month" } : undefined}
                    color="amber"
                />
            </div>

            {/* Empty State or Charts */}
            {!hasAnyData ? (
                <div className="rounded-xl border border-slate-200 bg-white p-12 text-center shadow-sm">
                    <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-indigo-50 flex items-center justify-center">
                        <PlusCircle className="h-8 w-8 text-indigo-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">Your dashboard is empty</h3>
                    <p className="mt-2 text-slate-500 max-w-sm mx-auto">
                        Add your first transaction, asset, or tax investment to see your financial insights and trends.
                    </p>
                    <button
                        onClick={() => navigate("/add-data")}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        <PlusCircle size={18} />
                        Add Your First Data
                    </button>
                </div>
            ) : (
                <div className="grid gap-6 lg:grid-cols-2">
                    <ChartCard title="Spending by Category">
                        {/* ... existing chart code ... */}
                        <div className="h-full w-full relative">
                            {spendingByCategory.length > 0 ? (
                                <>
                                    <ResponsiveContainer width="100%" height="100%">
                                        <PieChart>
                                            <Pie
                                                data={spendingByCategory}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {spendingByCategory.map((_entry, index) => (
                                                    <Cell
                                                        key={`cell-${index}`}
                                                        fill={COLORS[index % COLORS.length]}
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                formatter={(value: any) => formatCurrency(value as number)}
                                                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="mt-4 flex flex-wrap justify-center gap-4">
                                        {spendingByCategory.map((entry, index) => (
                                            <div key={entry.name} className="flex items-center text-xs">
                                                <span
                                                    className="mr-2 h-2 w-2 rounded-full"
                                                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                                                />
                                                <span className="text-slate-600">{entry.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                                    <p className="text-sm">No spending data</p>
                                    <p className="text-xs mt-1">Add transactions to see breakdown</p>
                                </div>
                            )}
                        </div>
                    </ChartCard>

                    <ChartCard title="Net Worth Trend">
                        <div className="h-full w-full relative">
                            {netWorth === 0 && data.assets.length === 0 ? (
                                <div className="flex flex-col items-center justify-center h-full text-slate-400">
                                    <p className="text-sm">No net worth data</p>
                                    <p className="text-xs mt-1">Add assets to view trend</p>
                                </div>
                            ) : (
                                <ResponsiveContainer width="100%" height="100%">
                                    <LineChart data={netWorthTrend}>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} />
                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{ fill: "#64748b", fontSize: 12 }}
                                            tickFormatter={(value: any) => `${(value as number) / 100000}L`}
                                        />
                                        <Tooltip
                                            formatter={(value: any) => formatCurrency(value as number)}
                                            contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                                        />
                                        <Line
                                            type="monotone"
                                            dataKey="value"
                                            stroke="#6366f1"
                                            strokeWidth={3}
                                            dot={{ r: 4, fill: "#6366f1", strokeWidth: 2, stroke: "#fff" }}
                                            activeDot={{ r: 6 }}
                                        />
                                    </LineChart>
                                </ResponsiveContainer>
                            )}
                        </div>
                    </ChartCard>
                </div>
            )}

            {/* Lists */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Recent Transactions */}
                <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                        <h3 className="font-semibold text-slate-900">Recent Transactions</h3>
                        <Link
                            to="/transactions"
                            className="group flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
                        >
                            View all
                            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {recentTransactions.length > 0 ? (
                            recentTransactions.map((t) => (
                                <div
                                    key={t.id}
                                    className="flex items-center justify-between px-6 py-4 transition-colors hover:bg-slate-50"
                                >
                                    <div className="flex items-center gap-4">
                                        <div
                                            className={clsx(
                                                "flex h-10 w-10 items-center justify-center rounded-full border",
                                                t.amount > 0
                                                    ? "bg-emerald-50 border-emerald-100 text-emerald-600"
                                                    : "bg-slate-50 border-slate-200 text-slate-600"
                                            )}
                                        >
                                            {t.amount > 0 ? (
                                                <TrendingUp size={18} />
                                            ) : (
                                                <CreditCard size={18} />
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-medium text-slate-900">{t.description}</p>
                                            <p className="text-xs text-slate-500">{t.date}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p
                                            className={clsx(
                                                "font-semibold",
                                                t.amount > 0 ? "text-emerald-600" : "text-slate-900"
                                            )}
                                        >
                                            {t.amount > 0 ? "+" : ""}
                                            {formatCurrency(t.amount)}
                                        </p>
                                        <p className="text-xs text-slate-500">{t.category}</p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="px-6 py-8 text-center text-slate-500">
                                <p>No transactions yet.</p>
                                <p className="text-sm mt-1">Add your first transaction to see insights.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Top Optimization Tips */}
                <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
                    <div className="flex items-center justify-between border-b border-slate-100 px-6 py-4">
                        <h3 className="font-semibold text-slate-900">Tax Saving Tips</h3>
                        <Link
                            to="/optimization"
                            className="group flex items-center text-sm font-medium text-indigo-600 hover:text-indigo-700"
                        >
                            View all
                            <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                        </Link>
                    </div>
                    <div className="divide-y divide-slate-100">
                        {topTips.length > 0 ? (
                            topTips.map((tip) => (
                                <div
                                    key={tip.id}
                                    className="flex cursor-pointer items-start justify-between px-6 py-4 transition-colors hover:bg-slate-50"
                                >
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                            <h4 className="font-medium text-slate-900">{tip.title}</h4>
                                            <Badge variant="warning">{tip.tag}</Badge>
                                        </div>
                                        <p className="line-clamp-1 text-sm text-slate-500">
                                            {tip.description}
                                        </p>
                                        <p className="text-xs font-semibold text-emerald-600">
                                            Save up to {formatCurrency(tip.estimatedSavings)}
                                        </p>
                                    </div>
                                    <ChevronRight className="h-5 w-5 text-slate-400" />
                                </div>
                            ))
                        ) : (
                            <div className="px-6 py-8 text-center text-slate-500">
                                <p>No recommendations yet.</p>
                                <p className="text-sm mt-1">Complete your profile/transactions to get tips.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
