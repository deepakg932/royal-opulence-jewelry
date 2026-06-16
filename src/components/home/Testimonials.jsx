import React, { useState, useEffect, useRef } from "react";
import { Quote, Star, ChevronLeft, ChevronRight, Crown, Sparkles, User, Shield } from "lucide-react";

const testimonials = [
  {
    text: "The craftsmanship is unparalleled. My wife was speechless when she received the Maharaja Ruby Ring.",
    name: "Arjun Singh",
    title: "Delhi",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    purchase: "Maharaja Ruby Ring"
  },
  {
    text: "Royal Opulence brings the charm of ancient Indian royalty to modern jewelry. Absolutely stunning!",
    name: "Priya Mehta",
    title: "Mumbai",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    purchase: "Empress Diamond Necklace"
  },
  {
    text: "The gold quality and design are top-notch. Shipping was fast and packaging felt like a treasure.",
    name: "Vikram Rathore",
    title: "Jaipur",
    rating: 5,
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop",
    purchase: "Royal Gold Bracelet"
  },
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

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

  // Auto-slide carousel
  useEffect(() => {
    if (!isHovered && testimonials.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isHovered]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const RatingStars = ({ rating }) => (
    <div className="flex justify-center gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
          }`}
        />
      ))}
    </div>
  );

  return (
    <section ref={sectionRef} className="py-20  relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-500/5 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4 animate-scale-in">
            <Crown className="w-4 h-4" />
            <span>Royal Testimonials</span>
            <Sparkles className="w-4 h-4" />
          </div>
          
          <h2 className="text-4xl md:text-5xl font-heading mb-3">
            <span className="gold-text">What Our Royals Say</span>
          </h2>
          
          <p className="text-gray-500 max-w-md mx-auto">
            Trusted by royalty and connoisseurs worldwide
          </p>

          {/* Decorative Line */}
          <div className="flex justify-center gap-2 mt-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400"></div>
            <div className="w-2 h-2 rotate-45 bg-amber-500"></div>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400"></div>
          </div>
        </div>

        {/* Testimonials Carousel */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Navigation Buttons */}
          {testimonials.length > 1 && (
            <>
              <button
                onClick={prevSlide}
                className="absolute -left-4 md:-left-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full shadow-lg border border-gray-200 flex items-center justify-center hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all duration-300"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute -right-4 md:-right-12 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full  shadow-lg border border-gray-200 flex items-center justify-center hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all duration-300"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Testimonial Cards */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div 
                    className=" rounded-2xl shadow-xl p-8 md:p-10 gold-border hover:shadow-2xl transition-all duration-300"
                    style={{
                      animation: isVisible ? `fadeSlideUp 0.6s ease-out ${idx * 0.1}s forwards` : "none",
                      opacity: 0
                    }}
                  >
                    {/* Quote Icon */}
                    <div className="relative">
                      <div className="absolute -top-2 -left-2 w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                        <Quote className="text-amber-500" size={24} />
                      </div>
                    </div>

                    {/* Rating Stars */}
                    <RatingStars rating={t.rating} />

                    {/* Testimonial Text */}
                    <p className="text-gray-300 text-lg italic leading-relaxed mt-6">
                      "{t.text}"
                    </p>

                    {/* Divider */}
                    <div className="w-16 h-px bg-gradient-to-r from-amber-400 to-transparent mx-auto my-6"></div>

                    {/* Customer Info */}
                    <div className="flex items-center justify-center gap-4">
                      {/* Avatar */}
                      <div className="relative">
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-amber-500 shadow-md">
                          <img 
                            src={t.image} 
                            alt={t.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white"></div>
                      </div>
                      
                      <div className="text-left">
                        <h4 className="font-heading font-bold text-gray-400 text-lg">
                          {t.name}
                        </h4>
                        <p className="text-gray-400 text-sm">{t.title}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Shield className="w-3 h-3 text-amber-500" />
                          <p className="text-xs text-gray-400">Purchased: {t.purchase}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Dots Indicator */}
          {testimonials.length > 1 && (
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    currentIndex === idx
                      ? "w-8 bg-amber-500"
                      : "w-4 bg-gray-300 hover:bg-amber-300"
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Statistics Section */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "10,000+", label: "Happy Customers" },
              { value: "4.9/5", label: "Average Rating" },
              { value: "50+", label: "Royal Awards" },
              { value: "100%", label: "Authentic Gold" }
            ].map((stat, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-2xl md:text-3xl font-bold gold-text">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Badges */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm text-gray-600">Verified Reviews</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm text-gray-600">100% Authentic</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
              <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="text-sm text-gray-600">Satisfaction Guaranteed</span>
          </div>
        </div>
      </div>

      {/* Styles */}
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

        @keyframes scaleIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-scale-in {
          animation: scaleIn 0.5s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Testimonials;