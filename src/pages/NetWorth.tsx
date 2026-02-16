import { useMemo, useState, useEffect } from "react";
import {
    Wallet,
    ArrowUpRight,
    ArrowDownRight,
    TrendingUp,
    Landmark,
} from "lucide-react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
} from "recharts";
import { ChartCard } from "../components/ChartCard";
import { useUser } from "../context/UserContext";
import { DataService } from "../services/data";
import type { Asset, Liability } from "../types";
import { formatCurrency } from "../utils/format";
import clsx from "clsx";

const mockTrendData = [
    { month: "Start", assets: 0, liabilities: 0 },
    { month: "Now", assets: 0, liabilities: 0 }
];

export default function NetWorth() {
    const { email } = useUser();
    const [assets, setAssets] = useState<Asset[]>([]);
    const [liabilities, setLiabilities] = useState<Liability[]>([]);

    useEffect(() => {
        if (email) {
            const data = DataService.getData(email);
            setAssets(data.assets);
            setLiabilities(data.liabilities);
        }
    }, [email]);

    const totalAssets = useMemo(
        () => assets.reduce((acc, curr) => acc + curr.value, 0),
        [assets]
    );
    const totalLiabilities = useMemo(
        () => liabilities.reduce((acc, curr) => acc + curr.balance, 0),
        [liabilities]
    );
    const netWorth = totalAssets - totalLiabilities;

    return (
        <div className="space-y-6">
            {/* Top Header */}
            <div className="flex flex-col gap-4 rounded-xl bg-slate-900 p-6 text-white shadow-lg md:flex-row md:items-center md:justify-between">
                <div>
                    <p className="text-slate-400">Total Net Worth</p>
                    <div className="flex items-baseline gap-4 mt-1">
                        <h1 className="text-4xl font-bold tracking-tight">{formatCurrency(netWorth)}</h1>
                        {(assets.length > 0 || liabilities.length > 0) && (
                            <span className="flex items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-sm font-medium text-emerald-400">
                                <ArrowUpRight size={16} />
                                +4.2%
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex gap-8">
                    <div>
                        <p className="text-sm text-slate-400 mb-1">Total Assets</p>
                        <p className="text-xl font-semibold text-emerald-400">{formatCurrency(totalAssets)}</p>
                    </div>
                    <div>
                        <p className="text-sm text-slate-400 mb-1">Total Liabilities</p>
                        <p className="text-xl font-semibold text-rose-400">{formatCurrency(totalLiabilities)}</p>
                    </div>
                </div>
            </div>

            {/* Charts */}
            <div className="grid gap-6 lg:grid-cols-2">
                <ChartCard title="Net Worth Trend">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={mockTrendData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(val: any) => `${(val as number) / 100000}L`} />
                            <Tooltip
                                formatter={(val: any) => formatCurrency(val as number)}
                                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                            />
                            <Line type="monotone" dataKey="assets" stroke="#10b981" strokeWidth={2} dot={false} name="Assets" />
                            <Line type="monotone" dataKey="liabilities" stroke="#ef4444" strokeWidth={2} dot={false} name="Liabilities" />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>

                <ChartCard title="Assets vs Liabilities Composition">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={[
                            { name: 'Assets', value: totalAssets },
                            { name: 'Liabilities', value: totalLiabilities }
                        ]}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} />
                            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748b' }} tickFormatter={(val: any) => `${(val as number) / 100000}L`} />
                            <Tooltip
                                formatter={(val: any) => formatCurrency(val as number)}
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: "8px", border: "none", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)" }}
                            />
                            <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]}>
                                {
                                    [{ name: 'Assets', value: totalAssets }, { name: 'Liabilities', value: totalLiabilities }].map((_item, index) => (
                                        <path key={`cell-${index}`} fill={index === 0 ? '#10b981' : '#ef4444'} />
                                    ))
                                }
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* Lists */}
            <div className="grid gap-6 lg:grid-cols-2">
                {/* Assets List */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900">Your Assets</h3>
                    <div className="grid gap-4">
                        {assets.map((asset) => (
                            <div key={asset.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-transform hover:scale-[1.01]">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                        {asset.type === 'Cash' && <Wallet size={20} />}
                                        {asset.type === 'Stock' && <TrendingUp size={20} />}
                                        {asset.type === 'MutualFund' && <Landmark size={20} />}
                                        {asset.type === 'Gold' && <div className="font-bold text-xs">Au</div>}
                                        {asset.type === 'Crypto' && <div className="font-bold text-xs">₿</div>}
                                        {asset.type === 'Other' && <div className="font-bold text-xs">...</div>}
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900">{asset.name}</p>
                                        <p className="text-xs text-slate-500">{asset.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-slate-900">{formatCurrency(asset.value)}</p>
                                    <p className={clsx("text-xs", asset.changePct >= 0 ? "text-emerald-600" : "text-rose-600")}>
                                        {asset.changePct >= 0 ? "+" : ""}{asset.changePct}%
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Liabilities List */}
                <div className="space-y-4">
                    <h3 className="font-semibold text-slate-900">Your Liabilities</h3>
                    <div className="grid gap-4">
                        {liabilities.map((liability) => (
                            <div key={liability.id} className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-transform hover:scale-[1.01]">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-rose-600">
                                        <ArrowDownRight size={20} />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900">{liability.name}</p>
                                        <p className="text-xs text-slate-500">{liability.type}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold text-slate-900">{formatCurrency(liability.balance)}</p>
                                    {liability.interestRate && (
                                        <p className="text-xs text-slate-500">{liability.interestRate}% Interest</p>
                                    )}
                                </div>
                            </div>
                        ))}
                        {liabilities.length === 0 && (
                            <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center text-slate-500">
                                No liabilities found. Great job!
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
