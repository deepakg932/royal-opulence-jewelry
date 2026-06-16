import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Crown, 
  ArrowRight,
  Apple,
  Shield,
  Truck,
  Clock,
  Star
} from "lucide-react";
import toast from "react-hot-toast";
import { FaFacebook, FaGoogle } from "react-icons/fa";

const LoginPage = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      if (formData.email && formData.password) {
        toast.success("Welcome back! Login successful!");
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", formData.email);
        navigate("/");
      } else {
        toast.error("Please enter valid credentials");
      }
      setIsLoading(false);
    }, 1500);
  };

  const handleSocialLogin = (provider) => {
    toast.success(`Connecting with ${provider}...`);
  };

  // Testimonials data
  const testimonials = [
    {
      name: "Priya Sharma",
      role: "Verified Buyer",
      text: "Royal Opulence's collection is absolutely stunning! The quality and craftsmanship are unmatched.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop"
    },
    {
      name: "Amit Mehta",
      role: "Loyal Customer",
      text: "Best luxury jewelry experience I've ever had. The team is incredibly helpful and professional.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop"
    }
  ];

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
                  Welcome Back to Royal Opulence
                </h3>
                <p className="text-textLight/60 leading-relaxed">
                  Sign in to access your royal experience, track orders, 
                  and discover exclusive collections crafted just for you.
                </p>
              </div>

              {/* Features List */}
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3 p-3 rounded-xl bg-background/50 border border-secondary/20">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-textLight">100% Authentic</h4>
                    <p className="text-sm text-textLight/50">Hallmarked & Certified jewelry</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-background/50 border border-secondary/20">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Truck className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-textLight">Free Insured Shipping</h4>
                    <p className="text-sm text-textLight/50">On all orders across India</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-background/50 border border-secondary/20">
                  <div className="w-10 h-10 rounded-full bg-secondary/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-textLight">24/7 Customer Support</h4>
                    <p className="text-sm text-textLight/50">Dedicated team for royal treatment</p>
                  </div>
                </div>
              </div>

              {/* Testimonials */}
              <div className="space-y-3">
                <p className="text-sm text-textLight/50 flex items-center gap-2">
                  <Star className="w-4 h-4 text-secondary fill-secondary" />
                  Trusted by 10,000+ happy customers
                </p>
                
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="flex items-start gap-3 p-3 rounded-xl bg-background/30">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                        ))}
                      </div>
                      <p className="text-sm text-textLight/70 italic">"{testimonial.text}"</p>
                      <p className="text-xs text-textLight/50 mt-1">- {testimonial.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Login Form */}
          <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6 md:p-8">
            {/* Mobile Logo */}
            <div className="text-center md:hidden mb-6">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 border border-secondary/30 mb-4">
                <Crown className="w-8 h-8 text-secondary" />
              </div>
              <h1 className="text-3xl font-heading font-bold gold-text">Welcome Back</h1>
              <p className="text-textLight/60 mt-2">Sign in to continue your luxury experience</p>
            </div>

            <div className="mb-6 hidden md:block">
              <h3 className="text-2xl font-heading font-bold gold-text mb-2">Sign In</h3>
              <p className="text-textLight/60">Access your royal account</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div>
                <label className="block text-textLight/80 text-sm font-medium mb-2">
                  Email Address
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

              {/* Password Field */}
              <div>
                <label className="block text-textLight/80 text-sm font-medium mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-textLight/40" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter your password"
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

              {/* Remember Me & Forgot Password */}
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                    className="w-4 h-4 rounded border-secondary/30 bg-background text-secondary focus:ring-secondary focus:ring-offset-0"
                  />
                  <span className="text-sm text-textLight/60">Remember me</span>
                </label>
                <Link
                  to="/forgot-password"
                  className="text-sm text-secondary hover:text-secondary/80 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full gold-button py-3 rounded-xl font-semibold flex items-center justify-center gap-2 group"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Sign In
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
                <span className="px-4 bg-cardBg/50 text-textLight/50">Or continue with</span>
              </div>
            </div>

            {/* Social Login */}
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => handleSocialLogin("Google")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-secondary/30 rounded-xl hover:border-secondary transition-all group"
              >
                <FaGoogle className="w-5 h-5" />
                <span className="text-sm text-textLight/70 hidden sm:inline">Google</span>
              </button>

              <button
                onClick={() => handleSocialLogin("Facebook")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-secondary/30 rounded-xl hover:border-secondary transition-all group"
              >
                <FaFacebook className="w-5 h-5 text-[#1877F2]" />
                <span className="text-sm text-textLight/70 hidden sm:inline">Facebook</span>
              </button>

              <button
                onClick={() => handleSocialLogin("Apple")}
                className="flex items-center justify-center gap-2 px-4 py-2.5 bg-background border border-secondary/30 rounded-xl hover:border-secondary transition-all group"
              >
                <Apple className="w-5 h-5 text-textLight" />
                <span className="text-sm text-textLight/70 hidden sm:inline">Apple</span>
              </button>
            </div>

            {/* Sign Up Link */}
            <div className="text-center mt-6">
              <p className="text-textLight/60">
                Don't have an account?{" "}
                <Link to="/register" className="text-secondary hover:text-secondary/80 font-medium transition-colors">
                  Create Account
                </Link>
              </p>
            </div>

            {/* Quick Help */}
            <div className="mt-6 pt-4 border-t border-secondary/20">
              <p className="text-center text-xs text-textLight/40">
                Need help?{" "}
                <a href="#" className="text-secondary hover:text-secondary/80">Contact Support</a>
              </p>
            </div>
          </div>
        </div>

        {/* Trust Badge - Mobile */}
        <div className="text-center mt-6 md:hidden">
          <p className="text-xs text-textLight/40 flex items-center justify-center gap-2">
            <span>🔒 Secure Login</span>
            <span>•</span>
            <span>💳 100% Safe Payments</span>
            <span>•</span>
            <span>🛡️ Privacy Protected</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;