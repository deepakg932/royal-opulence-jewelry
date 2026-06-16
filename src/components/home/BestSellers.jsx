import React, { useState, useEffect, useRef } from "react";
import ProductCard from "../common/ProductCard";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  TrendingUp,
  Award,
  Star,
} from "lucide-react";
import { apiService } from "../../services/api";

const BestSellers = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(4);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  // Fetch products from API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const fetchedProducts = await apiService.getProducts();
        console.log("Fetched products:", fetchedProducts);

        // Filter bestsellers (you can modify this logic based on your API)
        // For now, we'll show all products as bestsellers or add a condition
        const bestSellerProducts = fetchedProducts.filter(
          (product) =>
            product.bestseller === true ||
            product.is_bestseller === true ||
            product.rating > 4.5,
        );

        // If no products marked as bestseller, show all products
        const productsToShow =
          bestSellerProducts.length > 0 ? bestSellerProducts : fetchedProducts;
        setProducts(productsToShow);
      } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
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
      }, 5000);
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
      <section ref={sectionRef} className="py-20">
        <div className="container mx-auto px-4">
          {/* Section Header Skeleton */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-200 animate-pulse mb-4">
              <div className="w-20 h-4 bg-gray-300 rounded"></div>
            </div>
            <div className="h-12 w-64 bg-gray-200 rounded-lg mx-auto mb-3 animate-pulse"></div>
            <div className="h-5 w-48 bg-gray-200 rounded-lg mx-auto animate-pulse"></div>
          </div>

          {/* Products Grid Skeleton */}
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
                  <div className="h-4 bg-gray-800 rounded w-full animate-pulse"></div>
                  <div className="h-8 bg-gray-800 rounded w-1/2 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (products.length === 0) {
    return null;
  }

  return (
    <section ref={sectionRef} className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header with Premium Design */}
        <div className="text-center mb-12">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4">
            <Award className="w-4 h-4" />
            <span>Customer Favorites</span>
          </div>

          {/* Main Title */}
          <h2 className="text-4xl md:text-5xl font-heading mb-3">
            <span className="gold-text">Best Sellers</span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-500 max-w-md mx-auto">
            Most loved pieces by our customers
          </p>

          {/* Decorative Line */}
          <div className="flex justify-center gap-2 mt-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400"></div>
            <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400"></div>
          </div>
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
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-gray-900/90 shadow-lg border border-gray-400/50 flex items-center justify-center hover:bg-amber-600 hover:text-white hover:border-amber-500 transition-all duration-300"
                aria-label="Previous"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-gray-900/90 shadow-lg border border-gray-400/50 flex items-center justify-center hover:bg-amber-600 hover:text-white hover:border-amber-500 transition-all duration-300"
                aria-label="Next"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {visibleProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  animation: isVisible
                    ? `fadeSlideUp 0.6s ease-out ${index * 0.1}s forwards`
                    : "none",
                  opacity: 0,
                }}
              >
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
                      : "w-4 bg-gray-300 hover:bg-amber-300"
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </div>

        {/* View All Products CTA */}
        <div className="text-center mt-12">
          <a
            href="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 gold-outline-button hover:gap-3 transition-all duration-300 group"
          >
            <span>View All Products</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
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
        
        .gold-text {
          background: linear-gradient(135deg, #d4af37 0%, #f3e5ab 50%, #d4af37 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .gold-outline-button {
          border: 2px solid #d4af37;
          border-radius: 0.5rem;
          color: #d4af37;
          transition: all 0.3s ease;
        }
        
        .gold-outline-button:hover {
          background: linear-gradient(135deg, #d4af37 0%, #f3e5ab 100%);
          color: #000;
          border-color: transparent;
        }
      `}</style>
    </section>
  );
};

export default BestSellers;
