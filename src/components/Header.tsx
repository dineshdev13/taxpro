import { Search, Bell, Menu, LogOut, User, Plus } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { useState } from "react";

const pageTitles: Record<string, string> = {
    "/": "Dashboard",
    "/transactions": "Transactions",
    "/assistant": "AI Assistant",
    "/optimization": "Optimization",
    "/net-worth": "Net Worth",
    "/portfolio": "Portfolio",
    "/filing": "Filing",
};

export function Header({
    toggleSidebar,
}: {
    toggleSidebar: () => void;
}) {
    const location = useLocation();
    const navigate = useNavigate();
    const title = pageTitles[location.pathname] || "Dashboard";
    const { name, logout } = useUser();
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    // Get initials
    const getInitials = (name: string) => {
        if (!name) return "G";
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .toUpperCase()
            .slice(0, 2);
    };

    return (
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-6 shadow-sm">
            <div className="flex items-center gap-4">
                <button
                    onClick={toggleSidebar}
                    className="rounded-md p-1 hover:bg-slate-100 lg:hidden"
                >
                    <Menu className="h-6 w-6 text-slate-600" />
                </button>
                <h1 className="text-xl font-semibold text-slate-800">{title}</h1>
            </div>

            <div className="flex items-center gap-6">
                <div className="hidden md:flex relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search..."
                        className="h-10 w-64 rounded-full border border-slate-300 bg-slate-50 pl-10 pr-4 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                </div>

                <button
                    onClick={() => navigate("/add-data")}
                    className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-indigo-500 text-white px-4 py-2 rounded-full text-sm font-medium hover:from-indigo-700 hover:to-indigo-600 transition-all shadow-md shadow-indigo-200"
                >
                    <Plus size={16} />
                    Add Data
                </button>

                <button className="relative text-slate-500 hover:text-indigo-600">
                    <Bell className="h-6 w-6" />
                    <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                        3
                    </span>
                </button>

                <div className="relative">
                    <button
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="flex items-center gap-3 pl-4 border-l border-slate-200 hover:bg-slate-50 p-2 rounded-lg transition-colors cursor-pointer"
                    >
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-slate-700">{name || "Guest User"}</p>
                            <p className="text-xs text-slate-500">Pro Member</p>
                        </div>
                        <div className="h-10 w-10 overflow-hidden rounded-full bg-indigo-100 flex items-center justify-center border border-indigo-200 text-indigo-700 font-semibold">
                            {getInitials(name)}
                        </div>
                    </button>

                    {isProfileOpen && (
                        <div className="absolute right-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-20 transform origin-top-right transition-all">
                            <div className="py-1" role="menu" aria-orientation="vertical" aria-labelledby="options-menu">
                                <button
                                    onClick={() => {
                                        setIsProfileOpen(false);
                                        // Navigate to profile/settings if needed
                                    }}
                                    className="flex w-full items-center px-4 py-2 text-sm text-slate-700 hover:bg-slate-100 hover:text-indigo-600"
                                    role="menuitem"
                                >
                                    <User className="mr-3 h-4 w-4" />
                                    Profile
                                </button>
                                <button
                                    onClick={() => {
                                        setIsProfileOpen(false);
                                        logout();
                                        navigate("/login");
                                    }}
                                    className="flex w-full items-center px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                                    role="menuitem"
                                >
                                    <LogOut className="mr-3 h-4 w-4" />
                                    Log Out
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
