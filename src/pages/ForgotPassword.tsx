import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import { AuthService } from "../services/auth";

type Step = "EMAIL" | "OTP" | "PASSWORD";

export default function ForgotPassword() {
    const navigate = useNavigate();
    const [step, setStep] = useState<Step>("EMAIL");

    // Data
    const [email, setEmail] = useState("");
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    // UI
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Mock OTP fixed for demo
    const MOCK_OTP = "123456";

    const validatePassword = (pwd: string) => {
        if (pwd.length < 8) return false;
        const hasLetter = /[a-zA-Z]/.test(pwd);
        const hasNumber = /[0-9]/.test(pwd);
        const hasSymbol = /[^a-zA-Z0-9]/.test(pwd);
        return hasLetter && hasNumber && hasSymbol;
    };

    const handleSendCode = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        // Validate domain
        const normalized = email.trim().toLowerCase();
        if (!normalized.endsWith("@gmail.com") && !normalized.endsWith("@outlook.com")) {
            setError("Only Gmail or Outlook email is allowed.");
            return;
        }

        if (!AuthService.checkEmail(email)) {
            setError("Email not found. Please register first.");
            return;
        }

        // Success - move to OTP
        setStep("OTP");
    };

    const handleVerifyOtp = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (otp !== MOCK_OTP) {
            setError("Invalid code. Try 123456."); // Hint for demo
            return;
        }

        setStep("PASSWORD");
    };

    const handleUpdatePassword = (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        if (!validatePassword(newPassword)) {
            setError("Password must be 8+ characters with letters, numbers, and symbols.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        const success = AuthService.updatePassword(email, newPassword);
        if (success) {
            navigate("/login", { state: { message: "Password updated. Please log in." } });
        } else {
            setError("Failed to update password. Try again.");
        }
    };

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-slate-50 px-4 sm:px-6 lg:px-8 font-sans text-slate-800">
            <div className="w-full max-w-sm space-y-8">
                {/* Header */}
                <div className="text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-slate-900">
                        {step === "EMAIL" && "Reset Password"}
                        {step === "OTP" && "Verify Code"}
                        {step === "PASSWORD" && "Set New Password"}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                        {step === "EMAIL" && "Enter your registered email to receive a code"}
                        {step === "OTP" && "Enter the code sent to your email"}
                        {step === "PASSWORD" && "Create a secure new password"}
                    </p>
                </div>

                <div className="mt-8 space-y-6">
                    {error && (
                        <div className="p-3 text-sm text-red-500 bg-red-50 border border-red-100 rounded-lg text-center">
                            {error}
                        </div>
                    )}

                    {/* STEP 1: EMAIL */}
                    {step === "EMAIL" && (
                        <form onSubmit={handleSendCode} className="space-y-6">
                            <div>
                                <input
                                    type="email"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                    placeholder="Email"
                                />
                            </div>
                            <div className="flex items-center justify-between pt-2">
                                <Link to="/login" className="text-sm font-medium text-blue-500 hover:text-blue-600 transition-colors flex items-center">
                                    <ArrowLeft className="mr-2 h-4 w-4" /> Back to Login
                                </Link>
                                <button
                                    type="submit"
                                    className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:from-blue-600 hover:to-indigo-700"
                                >
                                    Send Code
                                </button>
                            </div>
                        </form>
                    )}

                    {/* STEP 2: OTP */}
                    {step === "OTP" && (
                        <form onSubmit={handleVerifyOtp} className="space-y-6">
                            <div>
                                <input
                                    type="text"
                                    required
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300 text-center tracking-widest text-2xl"
                                    placeholder="000000"
                                    maxLength={6}
                                />
                            </div>
                            <div className="flex items-center justify-end pt-2">
                                <button
                                    type="submit"
                                    className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40"
                                >
                                    Verify
                                </button>
                            </div>
                        </form>
                    )}

                    {/* STEP 3: PASSWORD */}
                    {step === "PASSWORD" && (
                        <form onSubmit={handleUpdatePassword} className="space-y-6">
                            <div className="space-y-4">
                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        required
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-12 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                        placeholder="New Password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1"
                                    >
                                        {showPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                                    </button>
                                </div>
                                <div className="relative">
                                    <input
                                        type={showConfirmPassword ? "text" : "password"}
                                        required
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="peer block w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 pr-12 text-slate-900 placeholder-slate-400 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400 sm:text-sm transition-all shadow-sm hover:border-slate-300"
                                        placeholder="Confirm New Password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none p-1"
                                    >
                                        {showConfirmPassword ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                                    </button>
                                </div>
                            </div>
                            <div className="flex items-center justify-end pt-2">
                                <button
                                    type="submit"
                                    className="rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40"
                                >
                                    Update Password
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
