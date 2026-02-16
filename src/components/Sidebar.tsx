import {
    LayoutDashboard,
    ReceiptIndianRupee,
    Bot,
    Zap,
    Wallet,
    PieChart,
    FileText,
    X,
    LogOut,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import clsx from "clsx";
import { useUser } from "../context/UserContext";

const navItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Transactions", path: "/transactions", icon: ReceiptIndianRupee },
    { name: "AI Assistant", path: "/assistant", icon: Bot },
    { name: "Optimization", path: "/optimization", icon: Zap },
    { name: "Net Worth", path: "/net-worth", icon: Wallet },
    { name: "Portfolio", path: "/portfolio", icon: PieChart },
    { name: "Filing", path: "/filing", icon: FileText },
];

export function Sidebar({
    isOpen,
    setIsOpen,
}: {
    isOpen: boolean;
    setIsOpen: (v: boolean) => void;
}) {
    const { logout } = useUser();
    const navigate = useNavigate();
    return (
        <>
            {/* Mobile overlay */}
            <div
                className={clsx(
                    "fixed inset-0 z-20 bg-black/50 transition-opacity lg:hidden",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setIsOpen(false)}
            />

            {/* Sidebar */}
            <div
                className={clsx(
                    "fixed inset-y-0 left-0 z-30 w-64 transform bg-slate-900 text-white transition-transform duration-200 ease-in-out lg:static lg:translate-x-0",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex h-16 items-center justify-between px-6 bg-slate-950">
                    <span className="text-xl font-bold tracking-tight text-white">
                        TaxSavings Pro
                    </span>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden text-gray-400 hover:text-white"
                    >
                        <X size={24} />
                    </button>
                </div>

                <nav className="mt-6 px-3 space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setIsOpen(false)}
                            className={({ isActive }) =>
                                clsx(
                                    "flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors",
                                    isActive
                                        ? "bg-indigo-600 text-white"
                                        : "text-slate-300 hover:bg-slate-800 hover:text-white"
                                )
                            }
                        >
                            <item.icon className="mr-3 h-5 w-5" />
                            {item.name}
                        </NavLink>
                    ))}

                    <button
                        onClick={() => {
                            setIsOpen(false);
                            logout();
                            navigate("/login");
                        }}
                        className="flex w-full items-center px-4 py-3 text-sm font-medium rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors mt-4 text-left"
                    >
                        <LogOut className="mr-3 h-5 w-5" />
                        Log Out
                    </button>
                </nav>
            </div>
        </>
    );
}
