import type { ReactNode } from "react";
import clsx from "clsx";

export interface Column<T> {
    header: string;
    accessor: (item: T) => ReactNode;
    className?: string;
}

interface DataTableProps<T> {
    data: T[];
    columns: Column<T>[];
    onRowClick?: (item: T) => void;
}

export function DataTable<T extends { id: string }>({
    data,
    columns,
    onRowClick,
}: DataTableProps<T>) {
    if (data.length === 0) {
        return (
            <div className="flex h-32 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50">
                <p className="text-slate-500">No data available</p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200">
                    <thead className="bg-slate-50">
                        <tr>
                            {columns.map((col, idx) => (
                                <th
                                    key={idx}
                                    className={clsx(
                                        "px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500",
                                        col.className
                                    )}
                                >
                                    {col.header}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                        {data.map((item) => (
                            <tr
                                key={item.id}
                                onClick={() => onRowClick?.(item)}
                                className={clsx(
                                    "transition-colors",
                                    onRowClick ? "cursor-pointer hover:bg-slate-50" : ""
                                )}
                            >
                                {columns.map((col, idx) => (
                                    <td
                                        key={idx}
                                        className={clsx(
                                            "whitespace-nowrap px-6 py-4 text-sm text-slate-700",
                                            col.className
                                        )}
                                    >
                                        {col.accessor(item)}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
