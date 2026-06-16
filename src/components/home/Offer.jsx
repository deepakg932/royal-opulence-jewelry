import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Gift,
  Clock,
  Tag,
  Percent,
  Sparkles,
  ChevronRight,
  Calendar,
  Zap,
  Gem,
  Crown,
  Heart,
} from "lucide-react";
import { apiService } from "../../services/api";
import toast from "react-hot-toast";

const Offer = () => {
  const [offers, setOffers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Fetch offers from API
  useEffect(() => {
    const fetchOffers = async () => {
      setLoading(true);
      try {
        const offersData = await apiService.getOffers();
        console.log("Fetched offers data:", offersData);

        if (offersData && offersData.length > 0) {
          // Map API offers to component format (same as OfferSection)
          const mappedOffers = offersData.map((offer, index) => {
            // Determine icon based on offer title
            let icon = <Tag className="w-6 h-6" />;
            const title = offer.title?.toLowerCase() || "";

            if (title.includes("shipping") || title.includes("free")) {
              icon = <Zap className="w-6 h-6" />;
            } else if (
              title.includes("gift") ||
              title.includes("welcome") ||
              title.includes("first")
            ) {
              icon = <Gift className="w-6 h-6" />;
            } else if (title.includes("diamond")) {
              icon = <Gem className="w-6 h-6" />;
            } else if (title.includes("gold")) {
              icon = <Crown className="w-6 h-6" />;
            }

            // Calculate valid till date from API
            let validUntilText = "Limited period";
            if (offer.valid_to) {
              const validToDate = new Date(offer.valid_to);
              const options = {
                year: "numeric",
                month: "short",
                day: "numeric",
              };
              validUntilText = validToDate.toLocaleDateString("en-US", options);
            }

            // Process image URL
            let imageUrl = null;
            if (offer.imageUrl) {
              let cleanUrl = offer.imageUrl.replace(/\\\//g, "/");
              if (
                cleanUrl.startsWith("http://") ||
                cleanUrl.startsWith("https://")
              ) {
                imageUrl = cleanUrl;
              } else {
                imageUrl = `https://jewelerybillingsoftware.com/storage/${cleanUrl.replace(/^\/+/, "")}`;
              }
            }

            // Determine gradient color
            const gradients = [
              "from-amber-400 to-amber-600",
              "from-rose-400 to-rose-600",
              "from-emerald-400 to-emerald-600",
              "from-purple-400 to-purple-600",
              "from-blue-400 to-blue-600",
              "from-indigo-400 to-indigo-600",
            ];
            const gradientIndex = (offer.id || index) % gradients.length;

            return {
              id: offer.id,
              title: offer.discount_percentage
                ? `FLAT ${offer.discount_percentage}% OFF`
                : offer.title || "Special Offer",
              subtitle: offer.title || "Limited Time Deal",
              discount: offer.discount_percentage
                ? `${offer.discount_percentage}% OFF`
                : "Special Deal",
              code: offer.code || "",
              image: imageUrl,
              bgGradient: gradients[gradientIndex],
              validUntil: validUntilText,
              icon: icon,
              description: offer.description,
              buttonText: offer.button_text || "Shop Now",
              linkUrl: offer.custom_url || offer.link_url || "/shop",
              linkType: offer.link_type || "custom",
            };
          });

          setOffers(mappedOffers);
        } else {
          setOffers([]);
        }
      } catch (error) {
        console.error("Error fetching offers:", error);
        toast.error("Failed to load offers", { duration: 3000 });
        setOffers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  // Countdown timer (7 days from now)
  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    targetDate.setHours(23, 59, 59, 999);

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const copyToClipboard = (code) => {
    if (!code) {
      toast.error("No coupon code available", {
        icon: "⚠️",
        duration: 2000,
      });
      return;
    }

    navigator.clipboard.writeText(code);
    toast.success(`${code} copied to clipboard!`, {
      icon: "📋",
      duration: 2000,
      style: {
        background: "#FFFFFF",
        color: "#b76e79",
        border: "1px solid #b76e79",
        borderRadius: "12px",
      },
    });
  };

  // Don't render if no offers and not loading
  if (!loading && offers.length === 0) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-16">
      {/* Section Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-amber-100 rounded-full px-4 py-2 mb-4">
          <Tag className="w-4 h-4 text-amber-600" />
          <span className="text-sm font-medium text-amber-600">
            Limited Time Offers
          </span>
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-gray-200 mb-3">
          Exclusive Deals & Promotions
        </h2>
        <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto">
          Don't miss out on our special offers. Save big on your favorite
          jewelry pieces!
        </p>
      </div>

      {/* Countdown Timer Banner */}
      {offers.length > 0 && (
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-4 mb-8 text-white text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Clock className="w-4 h-4" />
            <span className="font-semibold text-sm">
              Hurry Up! Offers Ending Soon
            </span>
          </div>
          <div className="flex justify-center gap-3">
            <div className="text-center">
              <div className="text-xl font-bold bg-white/20 rounded-lg px-2 py-1 min-w-[50px]">
                {String(timeLeft.days).padStart(2, "0")}
              </div>
              <div className="text-xs mt-1">Days</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold bg-white/20 rounded-lg px-2 py-1 min-w-[50px]">
                {String(timeLeft.hours).padStart(2, "0")}
              </div>
              <div className="text-xs mt-1">Hours</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold bg-white/20 rounded-lg px-2 py-1 min-w-[50px]">
                {String(timeLeft.minutes).padStart(2, "0")}
              </div>
              <div className="text-xs mt-1">Mins</div>
            </div>
            <div className="text-center">
              <div className="text-xl font-bold bg-white/20 rounded-lg px-2 py-1 min-w-[50px]">
                {String(timeLeft.seconds).padStart(2, "0")}
              </div>
              <div className="text-xs mt-1">Secs</div>
            </div>
          </div>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-md animate-pulse"
            >
              <div className="h-32 bg-gray-200"></div>
              <div className="p-4 space-y-3">
                <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto"></div>
                <div className="flex gap-2">
                  <div className="flex-1 h-10 bg-gray-200 rounded"></div>
                  <div className="w-16 h-10 bg-gray-200 rounded"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Offers Grid */}
      {!loading && offers.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="group bg-gray-800/50 border border-gray-600/50 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Section - Top */}
              <div className="relative h-40 overflow-hidden bg-gray-100">
                {offer.image ? (
                  <img
                    src={offer.image}
                    alt={offer.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.target.style.display = "none";
                      const parent = e.target.parentElement;
                      if (parent) {
                        parent.innerHTML = `<div class="w-full h-full flex items-center justify-center bg-gradient-to-r ${offer.bgGradient}">
                          <div class="text-white">${offer.icon.type.name === "Gem" ? "💎" : "🎁"}</div>
                        </div>`;
                      }
                    }}
                  />
                ) : (
                  <div
                    className={`w-full h-full flex items-center justify-center bg-gradient-to-r ${offer.bgGradient}`}
                  >
                    <div className="text-white p-3 rounded-full bg-white/20">
                      {offer.icon}
                    </div>
                  </div>
                )}
              </div>

              {/* Content Section - Bottom */}
              <div className="p-4">
                {/* Title and Subtitle */}
                <div className="text-center mb-3">
                  <h3 className="font-serif text-lg font-bold text-gray-200 mb-1">
                    {offer.title}
                  </h3>
                  <p className="text-xs text-gray-300">{offer.subtitle}</p>
                </div>

                {/* Discount */}
                <div className="text-center mb-2">
                  <div className="text-2xl font-bold text-amber-500">
                    {offer.discount}
                  </div>
                  <div className="flex items-center justify-center gap-1 text-xs text-gray-300 mt-1">
                    <Calendar className="w-3 h-3" />
                    <span>Valid until: {offer.validUntil}</span>
                  </div>
                </div>

                {/* Offer Code */}
                {offer.code && (
                  <div className="flex gap-2 mb-3">
                    <div className="flex-1 bg-gray-700 rounded-lg px-2 py-1.5 text-center border border-gray-600">
                      <p className="text-[10px] text-gray-300">Promo Code</p>
                      <p className="font-mono font-bold text-amber-500 text-xs tracking-wider">
                        {offer.code}
                      </p>
                    </div>
                    <button
                      onClick={() => copyToClipboard(offer.code)}
                      className="bg-gray-800 text-white px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-gray-700 transition"
                    >
                      Copy
                    </button>
                  </div>
                )}

                {/* Shop Now Link */}
                <Link
                  to={offer.linkUrl}
                  target={
                    offer.linkUrl?.startsWith("http") ? "_blank" : "_self"
                  }
                  className="inline-flex items-center justify-center gap-1 text-amber-500 hover:text-amber-400 transition font-medium text-sm w-full"
                >
                  {offer.buttonText} <ChevronRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* View All Offers Link */}
      {!loading && offers.length > 0 && (
        <div className="text-center mt-8">
          <Link
            to="/offers"
            className="inline-flex items-center gap-2 text-gray-300 hover:text-amber-500 transition font-medium"
          >
            View All Offers <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
};

export default Offer;
