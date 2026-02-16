import { useState } from "react";
import { CheckCircle, Upload, Download, FileText } from "lucide-react";
import clsx from "clsx";

interface ChecklistItem {
    id: number;
    label: string;
    description: string;
}

const CHECKLIST_ITEMS: ChecklistItem[] = [
    { id: 1, label: "Link PAN with Aadhaar", description: "Ensure your PAN and Aadhaar are linked on the income tax portal." },
    { id: 2, label: "Collect Form 16", description: "Get Form 16 from your employer (Part A & Part B)." },
    { id: 3, label: "Download AIS & TIS", description: "Check Annual Information Statement for high-value transactions." },
    { id: 4, label: "Gather Interest Certificates", description: "Get interest certificates from all savings accounts and FDs." },
    { id: 5, label: "Verify Form 26AS", description: "Match TDS deducted with your Form 16." },
    { id: 6, label: "Capital Gains Statement", description: "Download realized gain/loss statement from broker." },
    { id: 7, label: "Investment Proofs", description: "LIC receipts, PPF passbook, ELSS statements for 80C." },
    { id: 8, label: "Medical Insurance Receipts", description: "Premium receipts for self and parents (80D)." },
    { id: 9, label: "Home Loan Certificate", description: "Interest and Principal repayment certificate from bank." },
    { id: 10, label: "Select ITR Form", description: "Choose between ITR-1, ITR-2, etc., based on income sources." },
];

export default function Filing() {
    const [completedSteps, setCompletedSteps] = useState<number[]>([]);

    const toggleStep = (id: number) => {
        setCompletedSteps((prev) =>
            prev.includes(id) ? prev.filter((stepId) => stepId !== id) : [...prev, id]
        );
    };

    const progress = Math.round((completedSteps.length / CHECKLIST_ITEMS.length) * 100);

    const handleExport = () => {
        const text = CHECKLIST_ITEMS.map(
            (item) => `[${completedSteps.includes(item.id) ? "x" : " "}] ${item.label}`
        ).join("\n");

        const blob = new Blob([text], { type: "text/plain" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "tax-filing-checklist.txt";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900">ITR Filing Checklist</h2>
                    <p className="text-slate-500 mt-1">Track your tax filing process step-by-step</p>
                </div>
                <button
                    onClick={handleExport}
                    className="flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-indigo-600 transition-colors"
                >
                    <Download size={16} />
                    Export List
                </button>
            </div>

            {/* Progress Bar */}
            <div className="space-y-2">
                <div className="flex justify-between text-sm font-medium">
                    <span className="text-slate-700">Progress</span>
                    <span className="text-indigo-600">{progress}% Completed</span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                        className="h-full bg-indigo-600 transition-all duration-500 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Checklist */}
            <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
                <div className="divide-y divide-slate-100">
                    {CHECKLIST_ITEMS.map((item) => {
                        const isCompleted = completedSteps.includes(item.id);
                        return (
                            <div
                                key={item.id}
                                className={clsx(
                                    "group flex items-start gap-4 p-4 transition-colors hover:bg-slate-50/50",
                                    isCompleted ? "bg-indigo-50/30" : ""
                                )}
                            >
                                <button
                                    onClick={() => toggleStep(item.id)}
                                    className={clsx(
                                        "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
                                        isCompleted
                                            ? "border-indigo-600 bg-indigo-600 text-white"
                                            : "border-slate-300 text-slate-300 hover:border-indigo-400"
                                    )}
                                >
                                    {isCompleted ? <CheckCircle size={16} className="fill-indigo-600 text-white" /> : <div className="h-4 w-4 rounded-full border-2 border-slate-300" />}
                                </button>

                                <div className="flex-1">
                                    <div
                                        className={clsx(
                                            "font-medium text-slate-900 cursor-pointer",
                                            isCompleted && "line-through text-slate-500"
                                        )}
                                        onClick={() => toggleStep(item.id)}
                                    >
                                        {item.label}
                                    </div>
                                    <p className="text-sm text-slate-500 mt-0.5">{item.description}</p>
                                </div>

                                <button className="hidden sm:flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:border-indigo-300 hover:text-indigo-600 transition-colors">
                                    <Upload size={14} />
                                    Upload
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>

            {progress === 100 && (
                <div className="rounded-xl bg-emerald-50 border border-emerald-100 p-6 text-center animate-fade-in">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3">
                        <FileText size={24} />
                    </div>
                    <h3 className="text-lg font-bold text-emerald-800">Ready to File!</h3>
                    <p className="text-emerald-600 mt-1">You have collected all necessary documents. Proceed to the income tax portal.</p>
                    <a
                        href="https://www.incometax.gov.in/iec/foportal/"
                        target="_blank"
                        className="mt-4 inline-block rounded-lg bg-emerald-600 px-6 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                    >
                        Go to Portal
                    </a>
                </div>
            )}
        </div>
    );
}
