import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { AuthService } from "../services/auth";

export default function Register() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: ""
    });

    // UI States
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [generalError, setGeneralError] = useState("");

    const validate = () => {
        const newErrors: Record<string, string> = {};

        // Email Validation
        const normalizedEmail = formData.email.trim().toLowerCase();
        if (!normalizedEmail.endsWith("@gmail.com") && !normalizedEmail.endsWith("@outlook.com")) {
            newErrors.email = "Only Gmail or Outlook email is allowed.";
        }

        // Password Validation
        if (formData.password.length < 8) {
            newErrors.password = "Password must be 8+ characters.";
        } else {
            const hasLetter = /[a-zA-Z]/.test(formData.password);
            const hasNumber = /[0-9]/.test(formData.password);
            const hasSymbol = /[^a-zA-Z0-9]/.test(formData.password);

            if (!hasLetter || !hasNumber || !hasSymbol) {
                newErrors.password = "Must contain letters, numbers, and symbols.";
            }
        }

        // Confirm Password
        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = "Passwords do not match.";
        }

        if (!formData.name.trim()) {
            newErrors.name = "Full name is required.";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setGeneralError("");

        if (!validate()) return;

        const success = AuthService.saveUser({
            name: formData.name,
            email: formData.email,
            password: formData.password
        });

        if (success) {
            // Redirect with state to show success message
            navigate("/login", { state: { message: "Registration successful. Please log in." } });
        } else {
            setGeneralError("An account with this email already exists.");
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        // Clear error when user types
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: "" });
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 px-4 sm:px-6 lg:px-8 font-sans text-slate-800">
            <div className="w-full max-w-sm space-y-8">
                {/* Header */}
                <div className="text-center">
                    <h1 className="font-['Pacifico'] text-5xl text-slate-800 mb-2">TAXSAVINGSPRO</h1>
                    <p className="text-slate-500 text-sm tracking-wide">Create Account</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {generalError && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg text-center">
                            {generalError}
                        </div>
                    )}

                    <div className="space-y-4">
                        {/* Name */}
                        <div>
                            <input
                                name="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                placeholder="Full Name"
                            />
                            {errors.name && <p className="mt-1 text-xs text-red-500 ml-2">{errors.name}</p>}
                        </div>

                        {/* Email */}
                        <div>
                            <input
                                name="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                placeholder="Email (@gmail.com or @outlook.com)"
                            />
                            {errors.email && <p className="mt-1 text-xs text-red-500 ml-2">{errors.email}</p>}
                        </div>

                        {/* Password */}
                        <div className="relative">
                            <input
                                name="password"
                                type={showPassword ? "text" : "password"}
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-12 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                placeholder="Password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1"
                            >
                                {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                            </button>
                            {errors.password && <p className="mt-1 text-xs text-red-500 ml-2">{errors.password}</p>}
                        </div>

                        {/* Confirm Password */}
                        <div className="relative">
                            <input
                                name="confirmPassword"
                                type={showConfirmPassword ? "text" : "password"}
                                required
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-12 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                placeholder="Confirm Password"
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1"
                            >
                                {showConfirmPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                            </button>
                            {errors.confirmPassword && <p className="mt-1 text-xs text-red-500 ml-2">{errors.confirmPassword}</p>}
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                        <Link to="/login" className="text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors">
                            Back to Login
                        </Link>

                        <button
                            type="submit"
                            className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:from-blue-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Register
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
