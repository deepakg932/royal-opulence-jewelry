import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Sparkles, ArrowRight, Play } from "lucide-react";
import { apiService } from "../../services/api";

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [slides, setSlides] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        setLoading(true);
        const banners = await apiService.getBanners();
        
        console.log("Fetched banners in Hero:", banners); // Debug log
        
        // Transform API banner data to match component structure
        const formattedSlides = banners.map((banner, index) => ({
          id: banner.id,
          image: banner.image_url || banner.imageUrl,
          title: banner.title,
          subtitle: banner.subtitle,
          description: banner.description,
          cta: banner.button_text || banner.ctaText, // Use button_text from API
          badge: "", // Will be populated or left empty
          link_url: banner.link_url,
          custom_url: banner.custom_url,
          final_url: banner.final_url,
          order: banner.order
        }));
        
        console.log("Formatted slides:", formattedSlides); // Debug log
        
        // Sort by order if available
        const sortedSlides = formattedSlides.sort((a, b) => (a.order || 0) - (b.order || 0));
        setSlides(sortedSlides);
      } catch (error) {
        console.error("Error fetching banners:", error);
        setSlides([]);
      } finally {
        setLoading(false);
      }
    };

    fetchBanners();
  }, []);

  // Auto-slide functionality
  useEffect(() => {
    if (slides.length === 0) return;
    
    const interval = setInterval(() => {
      if (!isHovered) {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isHovered, slides.length]);

  // Get CTA link URL
  const getCTALink = (slide) => {
    if (slide.custom_url) return slide.custom_url;
    if (slide.final_url) return slide.final_url;
    if (slide.link_url) return slide.link_url;
    return "#";
  };

  if (loading) {
    return (
      <section className="relative h-screen flex items-center justify-center overflow-hidden mt-16">
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-gray-800 animate-pulse" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl">
            <div className="h-8 w-32 bg-gray-700 rounded-full mb-6 animate-pulse" />
            <div className="h-20 w-full bg-gray-700 rounded-lg mb-4 animate-pulse" />
            <div className="h-10 w-3/4 bg-gray-700 rounded-lg mb-4 animate-pulse" />
            <div className="h-6 w-1/2 bg-gray-700 rounded-lg mb-8 animate-pulse" />
            <div className="flex gap-4">
              <div className="h-12 w-40 bg-gray-700 rounded-lg animate-pulse" />
              <div className="h-12 w-32 bg-gray-700 rounded-lg animate-pulse" />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (slides.length === 0) {
    return null;
  }

  const currentSlideData = slides[currentSlide];

  return (
    <section 
      className="relative h-screen flex items-center justify-center overflow-hidden mt-16"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
            index === currentSlide 
              ? "opacity-100 scale-100" 
              : "opacity-0 scale-110"
          }`}
        >
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-1000"
            style={{ 
              backgroundImage: `url('${slide.image}')`,
              transform: index === currentSlide ? "scale(1)" : "scale(1.1)"
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          {/* Badge - Only show if badge text exists */}
          {currentSlideData.badge && (
            <div className="animate-fade-in-up">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 text-yellow-400" />
                {currentSlideData.badge}
              </span>
            </div>
          )}

          {/* Title */}
          {currentSlideData.title && (
            <h1 className="animate-fade-in-up animation-delay-200">
              <span className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                {currentSlideData.title}
              </span>
            </h1>
          )}

          {/* Subtitle */}
          {currentSlideData.subtitle && (
            <p className="animate-fade-in-up animation-delay-400 text-xl sm:text-2xl md:text-3xl mt-4 text-white/90 font-light">
              {currentSlideData.subtitle}
            </p>
          )}

          {/* Description */}
          {currentSlideData.description && (
            <p className="animate-fade-in-up animation-delay-600 text-base sm:text-lg text-white/70 mt-4 max-w-xl">
              {currentSlideData.description}
            </p>
          )}

          {/* CTA Button - Only show if CTA text exists */}
          {currentSlideData.cta && (
            <div className="animate-fade-in-up animation-delay-800 flex flex-col sm:flex-row gap-4 mt-8">
              <Link
                to={getCTALink(currentSlideData)}
                className="group relative inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 to-yellow-600 text-white font-semibold rounded-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 active:scale-95"
              >
                <span className="relative z-10">{currentSlideData.cta}</span>
                <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-yellow-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Slide Indicators - Only show if multiple slides */}
      {slides.length > 1 && (
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`transition-all duration-300 ${
                index === currentSlide
                  ? "w-12 h-1 bg-amber-500"
                  : "w-6 h-1 bg-white/50 hover:bg-white/70"
              } rounded-full`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 right-8 z-10 hidden md:block animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-scroll" />
        </div>
      </div>

      {/* Navigation Arrows - Only show if multiple slides */}
      {slides.length > 1 && (
        <>
          <button
            onClick={() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition-all duration-300 hover:scale-110"
            aria-label="Previous slide"
          >
            <ChevronRight className="w-6 h-6 rotate-180" />
          </button>
          
          <button
            onClick={() => setCurrentSlide((prev) => (prev + 1) % slides.length)}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-black/30 backdrop-blur-sm text-white hover:bg-black/50 transition-all duration-300 hover:scale-110"
            aria-label="Next slide"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      {/* Global styles */}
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

        .animate-fade-in-up {
          animation: fadeInUp 0.6s ease-out forwards;
          opacity: 0;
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

        .animation-delay-800 {
          animation-delay: 0.8s;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        @keyframes scroll {
          0% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(10px);
          }
        }

        .animate-scroll {
          animation: scroll 1.5s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-bounce {
          animation: bounce 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;