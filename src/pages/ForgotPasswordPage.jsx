import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Mail, 
  Crown, 
  ArrowRight,
  Key,
  Lock,
  CheckCircle
} from "lucide-react";
import toast from "react-hot-toast";

const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: Email, 2: OTP, 3: New Password

  const handleSendEmail = async (e) => {
    e.preventDefault();
    
    if (!email) {
      toast.error("Please enter your email address");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      toast.success(`Reset OTP sent to ${email}`);
      setStep(2);
      setIsLoading(false);
    }, 1500);
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    
    if (!otp || otp.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      toast.success("OTP verified successfully!");
      setStep(3);
      setIsLoading(false);
    }, 1500);
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    
    if (!newPassword || !confirmPassword) {
      toast.error("Please fill in all fields");
      return;
    }

    if (newPassword.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      toast.success("Password reset successfully! Please login with your new password.");
      navigate("/login");
      setIsLoading(false);
    }, 1500);
  };

  const resendOTP = () => {
    toast.success(`New OTP sent to ${email}`);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center pt-24 pb-12">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          {/* Logo/Brand */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 border border-secondary/30 mb-4">
              <Crown className="w-8 h-8 text-secondary" />
            </div>
            <h1 className="text-3xl font-heading font-bold gold-text">
              {step === 1 && "Forgot Password"}
              {step === 2 && "Verify OTP"}
              {step === 3 && "Create New Password"}
            </h1>
            <p className="text-textLight/60 mt-2">
              {step === 1 && "Enter your email to reset password"}
              {step === 2 && `Enter the OTP sent to your email`}
              {step === 3 && "Create a strong new password"}
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6 md:p-8">
            {/* Step 1: Email Form */}
            {step === 1 && (
              <form onSubmit={handleSendEmail} className="space-y-5">
                <div>
                  <label className="block text-textLight/80 text-sm font-medium mb-2">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="raj@royalopulence.com"
                      className="w-full pl-10 pr-4 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
                    />
                  </div>
                  <p className="text-xs text-textLight/40 mt-2">
                    We'll send a verification code to this email address
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full gold-button py-3 rounded-xl font-semibold flex items-center justify-center gap-2 group"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Send Reset Code
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Step 2: OTP Verification Form */}
            {step === 2 && (
              <form onSubmit={handleVerifyOTP} className="space-y-5">
                <div>
                  <label className="block text-textLight/80 text-sm font-medium mb-2">
                    Enter OTP Code
                  </label>
                  <div className="relative">
                    <Key className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                    <input
                      type="text"
                      value={otp}
                      onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, '').slice(0, 6))}
                      required
                      maxLength={6}
                      placeholder="Enter 6-digit OTP"
                      className="w-full pl-10 pr-4 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30 text-center text-2xl tracking-widest"
                    />
                  </div>
                  <p className="text-xs text-textLight/40 mt-2 text-center">
                    We sent a 6-digit code to {email}
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full gold-button py-3 rounded-xl font-semibold flex items-center justify-center gap-2 group"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Verify OTP
                      <CheckCircle className="w-4 h-4" />
                    </>
                  )}
                </button>

                <div className="text-center">
                  <button
                    type="button"
                    onClick={resendOTP}
                    className="text-sm text-secondary hover:text-secondary/80 transition-colors"
                  >
                    Resend OTP
                  </button>
                </div>
              </form>
            )}

            {/* Step 3: New Password Form */}
            {step === 3 && (
              <form onSubmit={handleResetPassword} className="space-y-5">
                <div>
                  <label className="block text-textLight/80 text-sm font-medium mb-2">
                    New Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required
                      placeholder="Create a strong password"
                      className="w-full pl-10 pr-4 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
                    />
                  </div>
                  <div className="mt-2 text-xs text-textLight/40">
                    Password must be at least 8 characters
                  </div>
                </div>

                <div>
                  <label className="block text-textLight/80 text-sm font-medium mb-2">
                    Confirm New Password
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                      placeholder="Confirm your new password"
                      className="w-full pl-10 pr-4 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={showPassword}
                    onChange={() => setShowPassword(!showPassword)}
                    className="w-4 h-4 rounded border-secondary/30 bg-background text-secondary focus:ring-secondary"
                  />
                  <label className="text-sm text-textLight/60 cursor-pointer">
                    Show passwords
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full gold-button py-3 rounded-xl font-semibold flex items-center justify-center gap-2 group"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      Reset Password
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Back to Login Link */}
            <div className="text-center mt-6">
              <Link to="/login" className="text-sm text-textLight/60 hover:text-secondary transition-colors">
                ← Back to Sign In
              </Link>
            </div>

            {/* Help Section */}
            {(step === 1 || step === 2) && (
              <>
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-secondary/20"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-cardBg/50 text-textLight/50">Need help?</span>
                  </div>
                </div>

                <div className="text-center">
                  <Link to="/contact" className="text-sm text-secondary hover:text-secondary/80 transition-colors">
                    Contact Customer Support
                  </Link>
                </div>
              </>
            )}
          </div>

          {/* Trust Badge */}
          <div className="text-center mt-6">
            <p className="text-xs text-textLight/40 flex items-center justify-center gap-2">
              <span>🔒 Secure Process</span>
              <span>•</span>
              <span>💳 100% Safe</span>
              <span>•</span>
              <span>🛡️ Protected</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;