import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Crown, 
  ArrowRight,
  Phone,
  CheckCircle,
  XCircle,
  Apple,
  Shield,
  Gift,
  Truck,
  Sparkles
} from "lucide-react";
import toast from "react-hot-toast";
import { FaFacebook, FaGoogle, FaRegGem } from "react-icons/fa";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  const [passwordStrength, setPasswordStrength] = useState({
    score: 0,
    hasLength: false,
    hasUpperCase: false,
    hasLowerCase: false,
    hasNumber: false,
    hasSpecial: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;
    
    setFormData({
      ...formData,
      [name]: newValue,
    });

    if (name === "password") {
      checkPasswordStrength(value);
    }
  };

  const checkPasswordStrength = (password) => {
    const strength = {
      hasLength: password.length >= 8,
      hasUpperCase: /[A-Z]/.test(password),
      hasLowerCase: /[a-z]/.test(password),
      hasNumber: /[0-9]/.test(password),
      hasSpecial: /[!@#$%^&*(),.?":{}|<>]/.test(password),
    };
    
    const score = Object.values(strength).filter(Boolean).length;
    
    setPasswordStrength({
      ...strength,
      score,
    });
  };

  const getPasswordStrengthText = () => {
    const { score } = passwordStrength;
    if (score === 0) return { text: "No password", color: "text-gray-500" };
    if (score <= 2) return { text: "Weak", color: "text-red-500" };
    if (score <= 3) return { text: "Fair", color: "text-orange-500" };
    if (score <= 4) return { text: "Good", color: "text-blue-500" };
    return { text: "Strong", color: "text-green-500" };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.password) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    if (passwordStrength.score < 3) {
      toast.error("Please use a stronger password");
      return;
    }

    if (!formData.acceptTerms) {
      toast.error("Please accept the Terms & Conditions");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      toast.success("Account created successfully! Please login.");
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("userEmail", formData.email);
      localStorage.setItem("userName", formData.fullName);
      navigate("/");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center pt-24 pb-12">
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-secondary/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Left Column - Branding & Benefits */}
          <div className="hidden md:flex flex-col justify-center">
            <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-2xl border border-secondary/30 p-8 backdrop-blur-sm">
              {/* Logo */}
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h2 className="text-2xl font-heading font-bold gold-text">Royal Opulence</h2>
                  <p className="text-textLight/50 text-sm">Luxury Jewelry Since 1952</p>
                </div>
              </div>

              {/* Welcome Message */}
              <div className="mb-8">
                <h3 className="text-3xl font-heading font-bold text-textLight mb-3">
                  Join the Royal Family
                </h3>
                <p className="text-textLight/60 leading-relaxed">
                  Create an account to unlock exclusive benefits, track your orders, 
                  and experience the pinnacle of luxury shopping.
                </p>
              </div>

              {/* Benefits List */}
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-background/50 border border-secondary/20">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Gift className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-textLight">Welcome Bonus</h4>
                    <p className="text-sm text-textLight/50">Get 500 bonus points on your first purchase</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-background/50 border border-secondary/20">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Truck className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-textLight">Free Shipping</h4>
                    <p className="text-sm text-textLight/50">On all orders above ₹50,000</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-background/50 border border-secondary/20">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-textLight">Lifetime Warranty</h4>
                    <p className="text-sm text-textLight/50">Complimentary servicing & polishing</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-background/50 border border-secondary/20">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-textLight">Exclusive Access</h4>
                    <p className="text-sm text-textLight/50">Early access to new collections & sales</p>
                  </div>
                </div>
              </div>

              {/* Trust Badges */}
              <div className="mt-8 pt-6 border-t border-secondary/20">
                <div className="flex justify-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-secondary">10K+</p>
                    <p className="text-xs text-textLight/50">Happy Customers</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-secondary">50+</p>
                    <p className="text-xs text-textLight/50">Years of Excellence</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-secondary">100%</p>
                    <p className="text-xs text-textLight/50">Authentic Products</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Registration Form */}
          <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6 md:p-8">
            {/* Mobile Logo */}
            <div className="text-center md:hidden mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 border border-secondary/30 mb-4">
                <Crown className="w-8 h-8 text-secondary" />
              </div>
              <h1 className="text-3xl font-heading font-bold gold-text">Create Account</h1>
              <p className="text-textLight/60 mt-2">Join Royal Opulence for an exclusive experience</p>
            </div>

            <div className="md:hidden text-center mb-6">
              <h3 className="text-textLight font-semibold mb-2">Why Join Us?</h3>
              <div className="flex justify-center gap-4 text-xs text-textLight/60">
                <span>✨ Welcome Bonus</span>
                <span>🚚 Free Shipping</span>
                <span>🛡️ Lifetime Warranty</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name & Email Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-textLight/80 text-sm font-medium mb-2">
                    Full Name *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      required
                      placeholder="Raj Malhotra"
                      className="w-full pl-10 pr-4 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-textLight/80 text-sm font-medium mb-2">
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="raj@royalopulence.com"
                      className="w-full pl-10 pr-4 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
                    />
                  </div>
                </div>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-textLight/80 text-sm font-medium mb-2">
                  Phone Number <span className="text-textLight/40">(Optional)</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full pl-10 pr-4 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
                  />
                </div>
              </div>

              {/* Password & Confirm Password Row */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-textLight/80 text-sm font-medium mb-2">
                    Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      required
                      placeholder="Create a strong password"
                      className="w-full pl-10 pr-12 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-textLight/40 hover:text-secondary transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-textLight/80 text-sm font-medium mb-2">
                    Confirm Password *
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      placeholder="Confirm your password"
                      className="w-full pl-10 pr-12 py-3 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-textLight/40 hover:text-secondary transition-colors"
                    >
                      {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Password Strength Indicator */}
              {formData.password && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1 flex-1 mr-3">
                      <div className={`h-1 flex-1 rounded-full transition-all ${
                        passwordStrength.hasLength ? "bg-green-500" : "bg-secondary/20"
                      }`}></div>
                      <div className={`h-1 flex-1 rounded-full transition-all ${
                        passwordStrength.hasUpperCase && passwordStrength.hasLowerCase ? "bg-green-500" : "bg-secondary/20"
                      }`}></div>
                      <div className={`h-1 flex-1 rounded-full transition-all ${
                        passwordStrength.hasNumber ? "bg-green-500" : "bg-secondary/20"
                      }`}></div>
                      <div className={`h-1 flex-1 rounded-full transition-all ${
                        passwordStrength.hasSpecial ? "bg-green-500" : "bg-secondary/20"
                      }`}></div>
                    </div>
                    <span className={`text-xs ${getPasswordStrengthText().color}`}>
                      {getPasswordStrengthText().text}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="flex items-center gap-1">
                      {passwordStrength.hasLength ? 
                        <CheckCircle className="w-3 h-3 text-green-500" /> : 
                        <XCircle className="w-3 h-3 text-textLight/30" />
                      }
                      <span className="text-textLight/50">Min 8 characters</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {passwordStrength.hasUpperCase && passwordStrength.hasLowerCase ? 
                        <CheckCircle className="w-3 h-3 text-green-500" /> : 
                        <XCircle className="w-3 h-3 text-textLight/30" />
                      }
                      <span className="text-textLight/50">Upper & Lowercase</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {passwordStrength.hasNumber ? 
                        <CheckCircle className="w-3 h-3 text-green-500" /> : 
                        <XCircle className="w-3 h-3 text-textLight/30" />
                      }
                      <span className="text-textLight/50">Contains number</span>
                    </div>
                    <div className="flex items-center gap-1">
                      {passwordStrength.hasSpecial ? 
                        <CheckCircle className="w-3 h-3 text-green-500" /> : 
                        <XCircle className="w-3 h-3 text-textLight/30" />
                      }
                      <span className="text-textLight/50">Special character</span>
                    </div>
                  </div>
                </div>
              )}

              {formData.confirmPassword && formData.password !== formData.confirmPassword && (
                <p className="text-xs text-red-500">Passwords do not match</p>
              )}

              {/* Terms & Conditions */}
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  checked={formData.acceptTerms}
                  onChange={handleChange}
                  className="mt-0.5 w-4 h-4 rounded border-secondary/30 bg-background text-secondary focus:ring-secondary focus:ring-offset-0"
                />
                <span className="text-sm text-textLight/60">
                  I agree to the{" "}
                  <Link to="/terms" className="text-secondary hover:text-secondary/80 transition-colors">
                    Terms & Conditions
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="text-secondary hover:text-secondary/80 transition-colors">
                    Privacy Policy
                  </Link>
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full gold-button py-3 rounded-xl font-semibold flex items-center justify-center gap-2 group mt-6"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Create Account
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-secondary/20"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-cardBg/50 text-textLight/50">Or sign up with</span>
              </div>
            </div>

            {/* Social Sign Up */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => toast.success("Google sign up coming soon!")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-secondary/30 rounded-xl hover:border-secondary transition-all group"
              >
                <FaGoogle className="w-5 h-5" />
              </button>
              <button
                onClick={() => toast.success("Facebook sign up coming soon!")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-secondary/30 rounded-xl hover:border-secondary transition-all group"
              >
                <FaFacebook className="w-5 h-5 text-[#1877F2]" />
              </button>
              <button
                onClick={() => toast.success("Apple sign up coming soon!")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-secondary/30 rounded-xl hover:border-secondary transition-all group"
              >
                <Apple className="w-5 h-5 text-textLight" />
              </button>
            </div>

            {/* Login Link */}
            <div className="text-center mt-6">
              <p className="text-textLight/60">
                Already have an account?{" "}
                <Link to="/login" className="text-secondary hover:text-secondary/80 font-medium transition-colors">
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;