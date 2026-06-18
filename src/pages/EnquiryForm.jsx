import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Send,
  Crown,
  Sparkles,
  Mail,
  Phone,
  User,
  MessageCircle,
  Calendar,
  Gem,
  Clock,
  CheckCircle,
  Shield,
  Star,
  ArrowRight,
  Heart,
  ChevronRight,
  MapPin,
} from "lucide-react";
import toast from "react-hot-toast";
import { apiService } from "../services/api";

const PageTitle = ({ title, description }) => {
  React.useEffect(() => {
    document.title = title || "Royal Opulence - Luxury Jewelry";
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription && description) {
      metaDescription.setAttribute("content", description);
    }
  }, [title, description]);

  return null;
};

const EnquiryForm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [productId, setProductId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    message: "",
    product_id: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  // Get product ID from URL query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const id = params.get("productId");
    if (id) {
      setProductId(id);
      setFormData(prev => ({ ...prev, product_id: id }));
      // Fetch product details to show name
      fetchProductDetails(id);
    }
  }, [location]);

  const fetchProductDetails = async (id) => {
    try {
      // First try trending products
      const trendingData = await apiService.getTrendingProducts();
      let foundProduct = null;
      if (trendingData && trendingData.products) {
        foundProduct = trendingData.products.find(p => p.id === parseInt(id));
      }
      if (!foundProduct) {
        const allProducts = await apiService.getProducts();
        foundProduct = allProducts.find(p => p.id === parseInt(id));
      }
      if (foundProduct) {
        setProduct(foundProduct);
      }
    } catch (error) {
      console.error("Error fetching product:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      // Store in localStorage for demo
      const enquiries = JSON.parse(
        localStorage.getItem("royal_enquiries") || "[]"
      );
      const newEnquiry = {
        ...formData,
        id: "ENQ-" + Date.now(),
        date: new Date().toISOString(),
        status: "pending",
      };
      enquiries.push(newEnquiry);
      localStorage.setItem("royal_enquiries", JSON.stringify(enquiries));

      setIsSubmitting(false);
      setIsSubmitted(true);
      toast.success(
        "Enquiry submitted successfully! Our royal concierge will contact you soon.",
        {
          icon: "👑",
          duration: 5000,
          style: {
            background: "#1A1A1A",
            color: "#D4AF37",
            border: "1px solid #D4AF37",
          },
        }
      );

      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          name: "",
          email: "",
          mobile: "",
          address: "",
          message: "",
          product_id: productId || "",
        });
        // Optionally navigate away
        // navigate('/');
      }, 3000);
    }, 1500);
  };

  if (isSubmitted) {
    return (
      <>
        <PageTitle
          title="Enquiry Submitted | Royal Opulence"
          description="Your enquiry has been submitted successfully."
        />
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-900 to-black">
          <div className="container mx-auto px-4 py-32">
            <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
              <div className="bg-gray-900/20 backdrop-blur-sm rounded-2xl gold-border p-12 shadow-2xl">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-full blur-3xl"></div>
                  <div className="relative w-24 h-24 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-up">
                    <CheckCircle className="w-12 h-12 text-amber-500" />
                  </div>
                </div>
                <h1 className="font-heading text-3xl md:text-4xl font-bold mb-4">
                  Enquiry <span className="text-amber-500">Submitted!</span>
                </h1>
                <p className="font-body text-gray-400 mb-6 leading-relaxed">
                  Thank you for your interest in Royal Opulence. Our royal
                  concierge will review your enquiry and get back to you within
                  24 hours.
                </p>
                <div className="flex items-center justify-center gap-2 text-sm text-amber-500">
                  <Sparkles className="w-4 h-4" />
                  <span>A confirmation email has been sent to your inbox</span>
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <PageTitle
        title="Royal Enquiry | Custom Jewelry Consultation"
        description="Request a consultation for custom jewelry design, private appointments, or general enquiries."
      />

      <div className="mt-12 min-h-screen bg-gray-900/30 py-16">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          {/* Animated Background Elements */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
          </div>

          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-16 relative">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-6 animate-scale-in">
              <Crown className="w-4 h-4 text-amber-500" />
              <span className="text-amber-500 text-sm font-medium">
                Royal Consultation
              </span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>

            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-4 animate-fade-in-up">
              Royal{" "}
              <span className="bg-gradient-to-r from-amber-400 to-yellow-500 bg-clip-text text-transparent">
                Enquiry
              </span>
            </h1>

            <div className="w-24 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-6 animate-scale-up"></div>

            <p className="font-body text-gray-400 text-lg animate-fade-in-up animation-delay-200">
              Share your vision with us. Whether it's a custom masterpiece,
              private viewing, or general enquiry — our royal concierge is at
              your service.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form Section */}
            <div className="lg:col-span-2">
              <form
                onSubmit={handleSubmit}
                className="bg-gray-900/10 backdrop-blur-sm rounded-2xl gold-border p-6 md:p-8 shadow-2xl animate-fade-in-up animation-delay-400"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="group">
                    <label className="block font-cta text-sm text-amber-500 mb-2 transition-all group-hover:text-amber-400">
                      <User className="w-4 h-4 inline mr-1" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("name")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full bg-gray-800/50 border rounded-lg px-4 py-3 text-white transition-all outline-none ${
                        focusedField === "name"
                          ? "border-amber-500 ring-2 ring-amber-500/20"
                          : "border-gray-700 hover:border-amber-500/50"
                      }`}
                      placeholder="Maharaja Singh"
                    />
                  </div>

                  {/* Email */}
                  <div className="group">
                    <label className="block font-cta text-sm text-amber-500 mb-2 transition-all group-hover:text-amber-400">
                      <Mail className="w-4 h-4 inline mr-1" />
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("email")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full bg-gray-800/50 border rounded-lg px-4 py-3 text-white transition-all outline-none ${
                        focusedField === "email"
                          ? "border-amber-500 ring-2 ring-amber-500/20"
                          : "border-gray-700 hover:border-amber-500/50"
                      }`}
                      placeholder="royal@opulence.com"
                    />
                  </div>

                  {/* Mobile */}
                  <div className="group">
                    <label className="block font-cta text-sm text-amber-500 mb-2 transition-all group-hover:text-amber-400">
                      <Phone className="w-4 h-4 inline mr-1" />
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("mobile")}
                      onBlur={() => setFocusedField(null)}
                      required
                      className={`w-full bg-gray-800/50 border rounded-lg px-4 py-3 text-white transition-all outline-none ${
                        focusedField === "mobile"
                          ? "border-amber-500 ring-2 ring-amber-500/20"
                          : "border-gray-700 hover:border-amber-500/50"
                      }`}
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  {/* Address */}
                  <div className="group">
                    <label className="block font-cta text-sm text-amber-500 mb-2 transition-all group-hover:text-amber-400">
                      <MapPin className="w-4 h-4 inline mr-1" />
                      Address
                    </label>
                    <input
                      type="text"
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      onFocus={() => setFocusedField("address")}
                      onBlur={() => setFocusedField(null)}
                      className={`w-full bg-gray-800/50 border rounded-lg px-4 py-3 text-white transition-all outline-none ${
                        focusedField === "address"
                          ? "border-amber-500 ring-2 ring-amber-500/20"
                          : "border-gray-700 hover:border-amber-500/50"
                      }`}
                      placeholder="123, Park Street, Mumbai - 400001"
                    />
                  </div>

                  {/* Message */}
                  <div className="md:col-span-2">
                    <label className="block font-cta text-sm text-amber-500 mb-2">
                      <MessageCircle className="w-4 h-4 inline mr-1" />
                      Your Message / Requirements *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full bg-gray-800/50 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all resize-none hover:border-amber-500/50"
                      placeholder="Describe your vision, requirements, or any specific questions you have for our team..."
                    />
                  </div>

                  {/* Product ID - Hidden */}
                  <input type="hidden" name="product_id" value={formData.product_id} />

                  {/* Product Name Display (if product exists) */}
                  {product && (
                    <div className="md:col-span-2">
                      <div className="bg-gray-800/30 rounded-lg p-3 border border-amber-500/20 flex items-center gap-3">
                        <Gem className="w-5 h-5 text-amber-500" />
                        <div>
                          <p className="text-xs text-gray-500">Enquiring about:</p>
                          <p className="text-amber-400 font-medium">{product.name}</p>
                          {product.sku && <p className="text-xs text-gray-500">SKU: {product.sku}</p>}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Submit Button */}
                <div className="mt-8 flex justify-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-gray-900 font-cta font-semibold tracking-[2px] uppercase py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-amber-500/30 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-gray-900 border-t-transparent rounded-full animate-spin inline-block"></div>
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        <span>Submit Royal Enquiry</span>
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                    <span className="absolute inset-0 -translate-x-full transform bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-500 group-hover:translate-x-full"></span>
                  </button>
                </div>
              </form>
            </div>

            {/* Sidebar - Royal Concierge */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                {/* Concierge Card */}
                <div className="bg-gray-900/20 backdrop-blur-sm rounded-2xl gold-border p-6 shadow-2xl animate-fade-in-up animation-delay-600">
                  <div className="text-center">
                    <div className="inline-flex p-3 bg-amber-500/10 rounded-full mb-4">
                      <Crown className="w-8 h-8 text-amber-500" />
                    </div>
                    <h3 className="font-heading text-xl font-bold mb-2">
                      Royal <span className="text-amber-500">Concierge</span>
                    </h3>
                    <div className="w-12 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mb-6"></div>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-all group">
                      <Phone className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-cta text-xs text-gray-500">
                          CALL US
                        </p>
                        <p className="font-body text-amber-500 font-medium">
                          +91 98765 43210
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-all group">
                      <Mail className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-cta text-xs text-gray-500">
                          EMAIL US
                        </p>
                        <p className="font-body text-amber-500 font-medium">
                          concierge@royalopulence.com
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-800/50 transition-all group">
                      <Clock className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <div>
                        <p className="font-cta text-xs text-gray-500">
                          BUSINESS HOURS
                        </p>
                        <p className="font-body text-gray-300 text-sm">
                          Mon-Sat: 10 AM - 7 PM
                        </p>
                        <p className="font-body text-gray-400 text-sm">
                          Sunday: By Appointment
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Process Card */}
                <div className="bg-gray-900/20 backdrop-blur-sm rounded-2xl gold-border p-6 shadow-2xl">
                  <h4 className="font-heading text-md font-bold mb-4 text-center">
                    What Happens Next?
                  </h4>
                  <div className="space-y-4">
                    {[
                      {
                        step: 1,
                        text: "Our team reviews your enquiry",
                        icon: <Shield className="w-4 h-4" />,
                      },
                      {
                        step: 2,
                        text: "We contact you within 24 hours",
                        icon: <Phone className="w-4 h-4" />,
                      },
                      {
                        step: 3,
                        text: "Schedule private consultation",
                        icon: <Calendar className="w-4 h-4" />,
                      },
                      {
                        step: 4,
                        text: "Begin your royal journey",
                        icon: <Crown className="w-4 h-4" />,
                      },
                    ].map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 group cursor-pointer"
                      >
                        <div className="relative">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-amber-500/20 to-yellow-500/20 border border-amber-500/30 flex items-center justify-center text-sm text-amber-500 font-bold group-hover:scale-110 transition-transform">
                            {item.step}
                          </div>
                          {idx < 3 && (
                            <div className="absolute left-1/2 -translate-x-1/2 top-full w-px h-3 bg-gradient-to-b from-amber-500/50 to-transparent"></div>
                          )}
                        </div>
                        <div className="flex-1">
                          <p className="font-body text-sm text-gray-300 group-hover:text-amber-500 transition-colors">
                            {item.text}
                          </p>
                        </div>
                        <ChevronRight className="w-4 h-4 text-gray-600 group-hover:text-amber-500 group-hover:translate-x-1 transition-all" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Trust Badge */}
                <div className="bg-gray-900/20 backdrop-blur-sm rounded-2xl gold-border p-6 text-center shadow-2xl">
                  <div className="flex justify-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-amber-500 text-amber-500"
                      />
                    ))}
                  </div>
                  <p className="text-sm text-gray-400">
                    Trusted by 10,000+ customers
                  </p>
                  <Heart className="w-8 h-8 text-amber-500/30 mx-auto mt-3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animation Styles */}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.6;
            transform: scale(1.1);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
        }

        .animate-scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .animate-scale-up {
          animation: scaleIn 0.5s ease-out forwards;
        }

        .animate-pulse-slow {
          animation: pulseSlow 4s ease-in-out infinite;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-400 {
          animation-delay: 0.4s;
        }

        .animation-delay-600 {
          animation-delay: 0.6s;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </>
  );
};

export default EnquiryForm;