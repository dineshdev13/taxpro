import { useMemo, useState, useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { TrendingUp } from "lucide-react";
import { ChartCard } from "../components/ChartCard";
import { useUser } from "../context/UserContext";
import { DataService } from "../services/data";
import type { Asset } from "../types";
import { formatCurrency } from "../utils/format";
import clsx from "clsx";

const COLORS = ["#6366f1", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899", "#ef4444", "#64748b"];

export default function Portfolio() {
    const { email } = useUser();
    const [assets, setAssets] = useState<Asset[]>([]);

    useEffect(() => {
        if (email) {
            const data = DataService.getData(email);
            setAssets(data.assets);
        }
    }, [email]);

    const portfolioAssets = useMemo(() =>
        assets.filter(a => ["Stock", "MutualFund", "Gold", "Crypto"].includes(a.type))
        , [assets]);

    const totalPortfolioValue = useMemo(() =>
        portfolioAssets.reduce((acc, curr) => acc + curr.value, 0)
        , [portfolioAssets]);

    const allocationData = useMemo(() => {
        const alloc: Record<string, number> = {};
        portfolioAssets.forEach(a => {
            alloc[a.type] = (alloc[a.type] || 0) + a.value;
        });
        return Object.entries(alloc).map(([name, value]) => ({ name, value }));
    }, [portfolioAssets]);

    const topPerformers = [...portfolioAssets].sort((a, b) => b.changePct - a.changePct).slice(0, 3);

    // Derived metrics (mocked logic for now, strictly 0 if no data)
    const hasData = portfolioAssets.length > 0;
    const totalInvested = hasData ? totalPortfolioValue * 0.88 : 0;
    const allTimeReturnPct = hasData ? 12.5 : 0;
    const daysGain = hasData ? 12500 : 0;
    const daysGainPct = hasData ? 0.8 : 0;
    const xirr = hasData ? 14.2 : 0;

    return (
        <div className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
                    <p className="text-sm font-medium text-slate-500">Total Portfolio Value</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">{formatCurrency(totalPortfolioValue)}</p>
                    <div className="mt-4 flex items-center text-sm text-emerald-600">
                        <TrendingUp size={16} className="mr-1" />
                        <span>+{allTimeReturnPct}% All Time</span>
                    </div>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
                    <p className="text-sm font-medium text-slate-500">Total Invested</p>
                    <p className="mt-2 text-3xl font-bold text-slate-900">{formatCurrency(totalInvested)}</p>
                    <div className="mt-4 flex items-center text-sm text-slate-500">
                        <span>Principal Amount</span>
                    </div>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
                    <p className="text-sm font-medium text-slate-500">Day's Gain</p>
                    <p className="mt-2 text-3xl font-bold text-emerald-600">+{formatCurrency(daysGain)}</p>
                    <div className="mt-4 flex items-center text-sm text-emerald-600">
                        <span>+{daysGainPct}% Today</span>
                    </div>
                </div>
                <div className="rounded-xl bg-white p-6 shadow-sm border border-slate-200">
                    <p className="text-sm font-medium text-slate-500">XIRR</p>
                    <p className="mt-2 text-3xl font-bold text-indigo-600">{xirr}%</p>
                    <div className="mt-4 flex items-center text-sm text-slate-500">
                        <span>Annualized Return</span>
                    </div>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    {/* Holdings */}
                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                        <div className="border-b border-slate-100 px-6 py-4">
                            <h3 className="font-semibold text-slate-900">Your Holdings</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-50 text-slate-500">
                                    <tr>
                                        <th className="px-6 py-3 font-medium">Asset</th>
                                        <th className="px-6 py-3 font-medium">Type</th>
                                        <th className="px-6 py-3 font-medium text-right">Current Value</th>
                                        <th className="px-6 py-3 font-medium text-right">Returns</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {portfolioAssets.map((asset) => (
                                        <tr key={asset.id} className="hover:bg-slate-50 transition-colors">
                                            <td className="px-6 py-4 font-medium text-slate-900">{asset.name}</td>
                                            <td className="px-6 py-4 text-slate-500">{asset.type}</td>
                                            <td className="px-6 py-4 text-right font-medium text-slate-900">{formatCurrency(asset.value)}</td>
                                            <td className={clsx("px-6 py-4 text-right font-medium", asset.changePct >= 0 ? "text-emerald-600" : "text-rose-600")}>
                                                {asset.changePct > 0 ? "+" : ""}{asset.changePct}%
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <ChartCard title="Asset Allocation">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={allocationData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {allocationData.map((_entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip formatter={(val: any) => formatCurrency(val as number)} />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </ChartCard>

                    <div className="rounded-xl border border-slate-200 bg-white shadow-sm p-6">
                        <h3 className="font-semibold text-slate-900 mb-4">Top Performers</h3>
                        <div className="space-y-4">
                            {topPerformers.map((asset, idx) => (
                                <div key={asset.id} className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-500">
                                            {idx + 1}
                                        </span>
                                        <span className="font-medium text-slate-700">{asset.name}</span>
                                    </div>
                                    <span className="font-bold text-emerald-600">+{asset.changePct}%</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
