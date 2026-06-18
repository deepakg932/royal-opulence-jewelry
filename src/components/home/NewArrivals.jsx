import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../common/ProductCard";
import { Sparkles, Clock, ArrowRight, Eye, Flame, Gift } from "lucide-react";
import { apiService } from "../../services/api";

const NewArrivals = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Fetch latest products from API
  useEffect(() => {
    const fetchLatestProducts = async () => {
      try {
        setLoading(true);
        const data = await apiService.getLatestProducts(1, 8); // get first 8
        if (data && data.products) {
          setProducts(data.products);
        }
      } catch (error) {
        console.error("Error fetching latest products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLatestProducts();
  }, []);

  // Responsive visible items
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(4);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }
    return () => observer.disconnect();
  }, []);

  // Auto-slide carousel
  useEffect(() => {
    if (!isHovered && products.length > visibleCount && !loading) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) =>
          prev + visibleCount >= products.length ? 0 : prev + 1,
        );
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [isHovered, products.length, visibleCount, loading]);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + visibleCount >= products.length ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, products.length - visibleCount) : prev - 1,
    );
  };

  const visibleProducts = products.slice(
    currentIndex,
    currentIndex + visibleCount,
  );

  if (loading) {
    return (
      <section
        ref={sectionRef}
        className="py-20 bg-velvet relative overflow-hidden"
      >
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 mb-4 animate-pulse">
              <div className="w-4 h-4 bg-amber-500/20 rounded-full"></div>
              <div className="w-20 h-4 bg-amber-500/20 rounded"></div>
            </div>
            <div className="h-12 w-64 bg-amber-500/10 rounded-lg mx-auto mb-3 animate-pulse"></div>
            <div className="h-5 w-48 bg-amber-500/10 rounded-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-gray-900/20 rounded-xl overflow-hidden"
              >
                <div className="h-64 bg-gray-800 animate-pulse"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 bg-gray-800 rounded w-1/3 animate-pulse"></div>
                  <div className="h-6 bg-gray-800 rounded w-3/4 animate-pulse"></div>
                  <div className="h-8 bg-gray-800 rounded w-1/2 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      className="py-20 bg-velvet relative overflow-hidden"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 text-sm font-medium mb-4 animate-pulse-slow">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Just Dropped</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>

          <h2 className="text-4xl md:text-5xl font-heading mb-3">
            <span className="gold-text">New Arrivals</span>
          </h2>
          <p className="text-gray-400 max-w-md mx-auto">
            Be the first to experience our latest collection
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Buttons */}
          {products.length > visibleCount && (
            <>
              <button
                onClick={prevSlide}
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-amber-500/30 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all duration-300 text-amber-500"
                aria-label="Previous"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-amber-500/30 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all duration-300 text-amber-500"
                aria-label="Next"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product, index) => (
              <div
                key={product.id}
                className="relative"
                style={{
                  animation: isVisible
                    ? `fadeSlideUp 0.6s ease-out ${index * 0.1}s forwards`
                    : "none",
                  opacity: 0,
                }}
              >
                {/* "NEW" Tag Overlay */}
                <div className="absolute -top-2 -left-2 z-10">
                  <div className="relative">
                    <div className="absolute inset-0 bg-amber-500 rounded-full blur-md"></div>
                    <div className="absolute top-3 left-[6.55rem] flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full shadow-lg">
                      <Flame className="w-3 h-3 text-white" />
                      <span className="text-white text-xs font-bold">NEW</span>
                    </div>
                  </div>
                </div>

                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Dots Indicator */}
          {products.length > visibleCount && (
            <div className="flex justify-center gap-2 mt-8">
              {Array.from({
                length: Math.ceil(products.length / visibleCount),
              }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx * visibleCount)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    Math.floor(currentIndex / visibleCount) === idx
                      ? "w-8 bg-amber-500"
                      : "w-4 bg-gray-600 hover:bg-amber-500/50"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/latest"
            className="inline-flex items-center gap-2 px-6 py-3 gold-outline-button hover:gap-3 transition-all duration-300 group"
          >
            <span>View All New Arrivals</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Features Strip */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              {
                icon: Sparkles,
                label: "Fresh Collection",
                value: "Weekly Updates",
              },
              {
                icon: Clock,
                label: "Limited Edition",
                value: "While Stocks Last",
              },
              { icon: Eye, label: "Sneak Peek", value: "Members First" },
              { icon: Gift, label: "Free Gift", value: "On First Order" },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-center">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-amber-500" />
                    </div>
                  </div>
                  <div className="text-gray-200 text-sm font-medium">
                    {item.value}
                  </div>
                  <div className="text-gray-500 text-xs">{item.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes pulseSlow {
          0%, 100% {
            opacity: 0.3;
          }
          50% {
            opacity: 0.6;
          }
        }

        .animate-pulse-slow {
          animation: pulseSlow 4s ease-in-out infinite;
        }

        .delay-1000 {
          animation-delay: 1s;
        }
      `}</style>
    </section>
  );
};

export default NewArrivals;
