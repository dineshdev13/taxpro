import clsx from "clsx";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
    label: string;
    value: string;
    icon: LucideIcon;
    trend?: {
        value: number;
        label: string;
    };
    color?: "indigo" | "emerald" | "amber" | "rose" | "blue";
}

const colorStyles = {
    indigo: "bg-indigo-50 text-indigo-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-600",
    rose: "bg-rose-50 text-rose-600",
    blue: "bg-blue-50 text-blue-600",
};

export function StatCard({ label, value, icon: Icon, trend, color = "indigo" }: StatCardProps) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">{label}</p>
                    <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
                </div>
                <div className={clsx("rounded-lg p-3", colorStyles[color])}>
                    <Icon size={24} />
                </div>
            </div>
            {trend && (
                <div className="mt-4 flex items-center">
                    <span
                        className={clsx(
                            "text-sm font-medium",
                            trend.value >= 0 ? "text-emerald-600" : "text-rose-600"
                        )}
                    >
                        {trend.value > 0 ? "+" : ""}
                        {trend.value}%
                    </span>
                    <span className="ml-2 text-sm text-slate-500">{trend.label}</span>
                </div>
            )}
        </div>
    );
}
