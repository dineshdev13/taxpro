import type { ReactNode } from "react";

interface ChartCardProps {
    title: string;
    children: ReactNode;
    action?: ReactNode;
}

export function ChartCard({ title, children, action }: ChartCardProps) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
                {action}
            </div>
            <div className="h-64">{children}</div>
        </div>
    );
}
