import { useState, useMemo, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import { DataTable, type Column } from "../components/DataTable";
import { Badge } from "../components/Badge";
import { useUser } from "../context/UserContext";
import { DataService } from "../services/data";
import type { Transaction, TransactionCategory } from "../types";
import { formatCurrency } from "../utils/format";
import clsx from "clsx";

export default function Transactions() {
    const { email } = useUser();
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState<TransactionCategory | "All">("All");

    useEffect(() => {
        if (email) {
            const data = DataService.getData(email);
            setTransactions(data.transactions);
        }
    }, [email]);

    const categoryOptions: (TransactionCategory | "All")[] = [
        "All",
        "Salary",
        "Food",
        "Travel",
        "Bills",
        "Shopping",
        "Investment",
        "Health",
        "Other",
    ];

    const filteredData = useMemo(() => {
        return transactions.filter((t) => {
            const matchesSearch = t.description.toLowerCase().includes(search.toLowerCase());
            const matchesCategory = categoryFilter === "All" || t.category === categoryFilter;
            return matchesSearch && matchesCategory;
        });
    }, [search, categoryFilter, transactions]);

    const columns: Column<Transaction>[] = [
        {
            header: "Date",
            accessor: (t) => t.date,
            className: "text-slate-500",
        },
        {
            header: "Description",
            accessor: (t) => <span className="font-medium text-slate-900">{t.description}</span>,
        },
        {
            header: "Category",
            accessor: (t) => (
                <Badge variant="neutral" className="bg-slate-100 text-slate-700">
                    {t.category}
                </Badge>
            ),
        },
        {
            header: "Payment Method",
            accessor: (t) => t.paymentMethod,
        },
        {
            header: "Amount",
            accessor: (t) => (
                <span
                    className={clsx(
                        "font-semibold",
                        t.amount > 0 ? "text-emerald-600" : "text-slate-900"
                    )}
                >
                    {t.amount > 0 ? "+" : ""}
                    {formatCurrency(t.amount)}
                </span>
            ),
            className: "text-right",
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="text-2xl font-bold text-slate-900">Transactions</h2>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search transactions..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:w-64"
                        />
                    </div>
                    <div className="relative">
                        <Filter className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <select
                            value={categoryFilter}
                            onChange={(e) => setCategoryFilter(e.target.value as TransactionCategory | "All")}
                            className="h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-10 pr-8 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 sm:w-48"
                        >
                            {categoryOptions.map((opt) => (
                                <option key={opt} value={opt}>
                                    {opt}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            <DataTable data={filteredData} columns={columns} />
        </div>
    );
}
