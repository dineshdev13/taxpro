import { useState, useMemo, useEffect } from "react";
import { Zap, ChevronRight, FileText, PlusCircle, Download } from "lucide-react";
import { Badge } from "../components/Badge";
import { Modal } from "../components/Modal";
import { useUser } from "../context/UserContext";
import { DataService } from "../services/data";
import { OptimizationService } from "../services/optimizationLogic";
import type { OptimizationTip, Priority, OptimizationTag } from "../types";
import { formatCurrency } from "../utils/format";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";

export default function Optimization() {
    const { email } = useUser();
    const navigate = useNavigate();
    const [optimizationTips, setOptimizationTips] = useState<OptimizationTip[]>([]);
    const [selectedTip, setSelectedTip] = useState<OptimizationTip | null>(null);
    const [hasData, setHasData] = useState(false);

    useEffect(() => {
        if (email) {
            const data = DataService.getData(email);
            const generatedTips = OptimizationService.generateTips(data);
            setOptimizationTips(generatedTips);

            setHasData(
                data.transactions.length > 0 ||
                data.assets.length > 0 ||
                data.taxInvestments.length > 0
            );
        }
    }, [email]);
    const [priorityFilter, setPriorityFilter] = useState<Priority | "All">("All");
    const [tagFilter, setTagFilter] = useState<OptimizationTag | "All">("All");

    const filteredTips = useMemo(() => {
        return optimizationTips.filter((tip) => {
            const matchesPriority = priorityFilter === "All" || tip.priority === priorityFilter;
            const matchesTag = tagFilter === "All" || tip.tag === tagFilter;
            return matchesPriority && matchesTag;
        });
    }, [priorityFilter, tagFilter]);

    const totalPotentialSavings = useMemo(() => {
        return filteredTips.reduce((acc, curr) => acc + curr.estimatedSavings, 0);
    }, [filteredTips]);

    const handleExport = () => {
        const headers = ["Title", "Description", "Estimated Savings", "Priority", "Tag"];
        const rows = filteredTips.map(tip => [
            `"${tip.title.replace(/"/g, '""')}"`,
            `"${tip.description.replace(/"/g, '""')}"`,
            tip.estimatedSavings,
            tip.priority,
            tip.tag
        ]);

        const csvContent = [
            headers.join(","),
            ...rows.map(row => row.join(","))
        ].join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "tax_optimization_plan.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    if (!hasData) {
        return (
            <div className="flex h-[80vh] items-center justify-center">
                <div className="text-center">
                    <div className="mx-auto mb-4 h-16 w-16 rounded-full bg-indigo-50 flex items-center justify-center">
                        <PlusCircle className="h-8 w-8 text-indigo-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-slate-900">Start Optimizing Your Taxes</h3>
                    <p className="mt-2 text-slate-500 max-w-sm mx-auto">
                        Add your financial data (transactions, investments) to get personalized tax-saving recommendations.
                    </p>
                    <button
                        onClick={() => navigate("/add-data")}
                        className="mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        <PlusCircle size={18} />
                        Add Data
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Summary Banner */}
            <div className="rounded-xl bg-indigo-600 p-6 text-white shadow-lg shadow-indigo-200">
                <div className="flex items-center gap-4">
                    <div className="rounded-full bg-white/20 p-3">
                        <Zap className="h-8 w-8 text-white" />
                    </div>
                    <div>
                        <p className="text-indigo-100 font-medium">Potential Tax Savings</p>
                        <h2 className="text-3xl font-bold">{formatCurrency(totalPotentialSavings)}</h2>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4 items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900">Recommended Actions</h2>
                <div className="flex gap-2">
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors mr-2"
                    >
                        <Download size={16} />
                        Export Plan
                    </button>
                    <select
                        value={priorityFilter}
                        onChange={(e) => setPriorityFilter(e.target.value as Priority | "All")}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    >
                        <option value="All">All Priorities</option>
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                    <select
                        value={tagFilter}
                        onChange={(e) => setTagFilter(e.target.value as OptimizationTag | "All")}
                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                    >
                        <option value="All">All Tags</option>
                        <option value="80C">80C</option>
                        <option value="80D">80D</option>
                        <option value="HRA">HRA</option>
                        <option value="NPS">NPS</option>
                        <option value="CapitalGains">Capital Gains</option>
                        <option value="Other">Other</option>
                    </select>
                </div>
            </div>

            {/* Grid of Cards */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredTips.map((tip) => (
                    <div
                        key={tip.id}
                        className="group relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:shadow-md hover:border-indigo-200 cursor-pointer"
                        onClick={() => setSelectedTip(tip)}
                    >
                        <div>
                            <div className="flex justify-between items-start mb-4">
                                <Badge>{tip.tag}</Badge>
                                <span className={clsx(
                                    "text-xs font-semibold px-2 py-1 rounded-full",
                                    tip.priority === "High" ? "bg-rose-100 text-rose-700" :
                                        tip.priority === "Medium" ? "bg-amber-100 text-amber-700" :
                                            "bg-blue-100 text-blue-700"
                                )}>
                                    {tip.priority} Priority
                                </span>
                            </div>
                            <h3 className="font-semibold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                                {tip.title}
                            </h3>
                            <p className="text-sm text-slate-500 mb-4 line-clamp-3">
                                {tip.description}
                            </p>
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                            <div>
                                <p className="text-xs text-slate-500">Estimated Savings</p>
                                <p className="font-bold text-emerald-600">{formatCurrency(tip.estimatedSavings)}</p>
                            </div>
                            <ChevronRight className="text-slate-300 group-hover:text-indigo-600" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Details Modal */}
            <Modal
                isOpen={!!selectedTip}
                onClose={() => setSelectedTip(null)}
                title={selectedTip?.title || ""}
            >
                {selectedTip && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-2 text-sm">
                            <Badge>{selectedTip.tag}</Badge>
                            <span className="text-slate-400">•</span>
                            <span className="font-semibold text-emerald-600">Save up to {formatCurrency(selectedTip.estimatedSavings)}</span>
                        </div>

                        <p className="text-slate-600">
                            {selectedTip.description}
                        </p>

                        <div className="space-y-3">
                            <h4 className="font-semibold text-slate-900 border-b border-slate-100 pb-2">Steps to Apply</h4>
                            <ul className="space-y-2 text-sm text-slate-600">
                                <li className="flex gap-2">
                                    <div className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">1</div>
                                    <span>Check your current utilized limit for this section.</span>
                                </li>
                                <li className="flex gap-2">
                                    <div className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">2</div>
                                    <span>Invest the remaining amount before March 31st.</span>
                                </li>
                                <li className="flex gap-2">
                                    <div className="mt-0.5 h-4 w-4 shrink-0 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-[10px] font-bold">3</div>
                                    <span>Collect proof of investment.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <h4 className="font-semibold text-slate-900 border-b border-slate-100 pb-2">Required Documents</h4>
                            <div className="flex flex-wrap gap-2">
                                {["Investment Receipt", "PAN Card", "Bank Statement"].map(doc => (
                                    <div key={doc} className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-600">
                                        <FileText size={14} />
                                        {doc}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={() => setSelectedTip(null)}
                            className="w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700"
                        >
                            Got it
                        </button>
                    </div>
                )}
            </Modal>
        </div>
    );
}
