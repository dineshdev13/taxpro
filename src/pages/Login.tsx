import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { Eye, EyeOff } from "lucide-react";
import { AuthService } from "../services/auth";

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const { setUser } = useUser();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");
    const [successMessage, setSuccessMessage] = useState("");

    useEffect(() => {
        if (location.state?.message) {
            setSuccessMessage(location.state.message);
            // Clear state so it doesn't persist on refresh
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setSuccessMessage("");

        // Check if user exists
        const user = AuthService.login(email, password);

        if (!user) {
            // Check if email exists to give specific error
            if (AuthService.checkEmail(email)) {
                setError("Incorrect password.");
            } else {
                setError("Account not found. Please register first.");
            }
            return;
        }

        // Login successful
        setUser({ name: user.name, email: user.email });
        navigate("/");
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gray-50 px-4 sm:px-6 lg:px-8 font-sans text-slate-800">
            <div className="w-full max-w-sm space-y-10">
                {/* Logo Section */}
                <div className="text-center">
                    <h1 className="font-['Pacifico'] text-5xl text-slate-800 mb-2">TAXSAVINGSPRO</h1>
                    <p className="text-slate-500 text-sm tracking-wide">Secure Access</p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-6">
                    {successMessage && (
                        <div className="p-3 text-sm text-green-600 bg-green-50 border border-green-100 rounded-lg text-center font-medium">
                            {successMessage}
                        </div>
                    )}
                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg text-center">
                            {error}
                        </div>
                    )}
                    <div className="space-y-5">
                        <div className="relative">
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                placeholder="Email"
                            />
                        </div>

                        <div className="relative">
                            <input
                                id="password"
                                name="password"
                                type={showPassword ? "text" : "password"}
                                autoComplete="current-password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-12 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                placeholder="Password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1"
                            >
                                {showPassword ? (
                                    <Eye className="h-5 w-5" />
                                ) : (
                                    <EyeOff className="h-5 w-5" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center justify-start">
                        <div className="text-sm">
                            <Link to="/forgot-password" className="font-medium text-slate-500 hover:text-slate-800 transition-colors">
                                Forgot Password?
                            </Link>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        <Link to="/register" className="text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors">
                            Register
                        </Link>

                        <button
                            type="submit"
                            className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Log In
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
