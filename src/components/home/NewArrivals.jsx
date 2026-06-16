import React, { useState, useEffect, useRef } from 'react';
import { products } from '../../data/products';
import ProductCard from '../common/ProductCard';
import { Sparkles, Clock, ArrowRight, Eye, Flame, Gift } from 'lucide-react';

const NewArrivals = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const newArrivals = products.filter(p => p.new);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  // Responsive visible items
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) setVisibleCount(1);
      else if (window.innerWidth < 1024) setVisibleCount(2);
      else setVisibleCount(4);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Countdown timer for "Limited Time" offer
  useEffect(() => {
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7); // 7 days from now

    const timer = setInterval(() => {
      const now = new Date();
      const difference = targetDate - now;

      if (difference <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (86400000)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (3600000)) / (1000 * 60)),
          seconds: Math.floor((difference % (60000)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Auto-slide carousel
  useEffect(() => {
    if (!isHovered && newArrivals.length > visibleCount) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => 
          prev + visibleCount >= newArrivals.length ? 0 : prev + 1
        );
      }, 6000);
      return () => clearInterval(interval);
    }
  }, [isHovered, newArrivals.length, visibleCount]);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + visibleCount >= newArrivals.length ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? Math.max(0, newArrivals.length - visibleCount) : prev - 1
    );
  };

  const visibleProducts = newArrivals.slice(currentIndex, currentIndex + visibleCount);

  return (
    <section ref={sectionRef} className="py-20 bg-velvet relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-amber-500/5 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header with Premium Design */}
        <div className="text-center mb-12">
          {/* New Arrivals Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 text-sm font-medium mb-4 animate-pulse-slow">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Just Dropped</span>
            <Sparkles className="w-4 h-4 text-amber-500" />
          </div>

          {/* Main Title */}
          <h2 className="text-4xl md:text-5xl font-heading mb-3">
            <span className="gold-text">New Arrivals</span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-400 max-w-md mx-auto">
            Be the first to experience our latest collection
          </p>

          {/* Countdown Timer */}
          <div className="flex justify-center gap-4 mt-6">
            <div className="text-center">
              <div className="bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
                <div className="text-2xl font-bold text-amber-500">{String(timeLeft.days).padStart(2, '0')}</div>
                <div className="text-xs text-gray-400">Days</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
                <div className="text-2xl font-bold text-amber-500">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-xs text-gray-400">Hours</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
                <div className="text-2xl font-bold text-amber-500">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-xs text-gray-400">Mins</div>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2 min-w-[60px]">
                <div className="text-2xl font-bold text-amber-500">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-xs text-gray-400">Secs</div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Container */}
        {newArrivals.length > 0 ? (
          <div 
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Navigation Buttons */}
            {newArrivals.length > visibleCount && (
              <>
                <button
                  onClick={prevSlide}
                  className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-amber-500/30 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all duration-300 text-amber-500"
                  aria-label="Previous"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  onClick={nextSlide}
                  className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 backdrop-blur-sm border border-amber-500/30 flex items-center justify-center hover:bg-amber-500 hover:text-white transition-all duration-300 text-amber-500"
                  aria-label="Next"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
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
                    animation: isVisible ? `fadeSlideUp 0.6s ease-out ${index * 0.1}s forwards` : "none",
                    opacity: 0
                  }}
                >
                  {/* "NEW" Tag Overlay */}
                  <div className="absolute -top-2 -left-2 z-10">
                    <div className="relative">
                      <div className="absolute inset-0 bg-amber-500 rounded-full blur-md"></div>
                      <div className="relative flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full shadow-lg">
                        <Flame className="w-3 h-3 text-white" />
                        <span className="text-white text-xs font-bold">NEW</span>
                      </div>
                    </div>
                  </div>
                  
                  <ProductCard product={product} />
                  
                  {/* Quick View Button (Appears on Hover) */}
                  <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 z-20">
                    <button className="bg-black/80 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 hover:bg-amber-500 transition-colors">
                      <Eye className="w-4 h-4" />
                      Quick View
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Dots Indicator */}
            {newArrivals.length > visibleCount && (
              <div className="flex justify-center gap-2 mt-8">
                {Array.from({ length: Math.ceil(newArrivals.length / visibleCount) }).map((_, idx) => (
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
        ) : (
          // Empty State
          <div className="text-center py-12">
            <p className="text-gray-400">No new arrivals available</p>
          </div>
        )}

        {/* Bottom CTA Section */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 gold-outline-button hover:gap-3 transition-all duration-300 group"
          >
            <span>View All New Arrivals</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a
            href="/collections"
            className="inline-flex items-center gap-2 px-6 py-3 bg-transparent border border-gray-600 text-gray-300 rounded-full hover:border-amber-500 hover:text-amber-500 transition-all duration-300"
          >
            <Gift className="w-4 h-4" />
            <span>Get Early Access</span>
          </a>
        </div>

        {/* Features Strip */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: Sparkles, label: "Fresh Collection", value: "Weekly Updates" },
              { icon: Clock, label: "Limited Edition", value: "While Stocks Last" },
              { icon: Eye, label: "Sneak Peek", value: "Members First" },
              { icon: Gift, label: "Free Gift", value: "On First Order" }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-center">
                    <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-amber-500" />
                    </div>
                  </div>
                  <div className="text-gray-200 text-sm font-medium">{item.value}</div>
                  <div className="text-gray-500 text-xs">{item.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animations */}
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