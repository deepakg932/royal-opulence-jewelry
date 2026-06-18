import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  ChevronRight,
  Award,
} from "lucide-react";
import ProductCard from "../common/ProductCard";
import { apiService } from "../../services/api";

const TrendingSection = () => {
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    const fetchTrendingProducts = async () => {
      try {
        setLoading(true);
        const data = await apiService.getTrendingProducts();
        console.log("Trending products data:", data);

        if (data && data.products) {
          setTrendingProducts(data.products.slice(0, 8));
          setSummary(data.summary);
        }
      } catch (error) {
        console.error("Error fetching trending products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-200 animate-pulse mb-4">
              <div className="w-20 h-4 bg-gray-300 rounded"></div>
            </div>
            <div className="h-12 w-64 bg-gray-200 rounded-lg mx-auto mb-3 animate-pulse"></div>
            <div className="h-5 w-48 bg-gray-200 rounded-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-gray-900/20 rounded-xl overflow-hidden">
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

  if (trendingProducts.length === 0) {
    return null;
  }

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        {/* Section Header with Premium Design - Matching BestSellers */}
        <div className="text-center mb-12">
          {/* Top Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-100 text-amber-700 text-sm font-medium mb-4">
            <TrendingUp className=" w-4 h-4 top-2" />
            <span>Trending Now</span>
          </div>

          {/* Main Title */}
          <h2 className="text-4xl md:text-5xl font-heading mb-3">
            <span className="gold-text">Trending Now</span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-500 max-w-md mx-auto">
            Most sought-after pieces by our customers
          </p>

          {/* Decorative Line */}
          <div className="flex justify-center gap-2 mt-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400"></div>
            <TrendingUp className="w-3 h-3 text-amber-500" />
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400"></div>
          </div>
        </div>

        {/* Summary Stats */}
        {summary && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            <div className="text-center p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-2xl font-bold text-amber-600">
                {summary.total_unique_products || trendingProducts.length}
              </p>
              <p className="text-xs text-gray-500">Trending Products</p>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-2xl font-bold text-amber-600">
                ₹{Math.round(summary.total_revenue || 0).toLocaleString()}
              </p>
              <p className="text-xs text-gray-500">Total Revenue</p>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-2xl font-bold text-amber-600">
                {summary.total_orders || 0}
              </p>
              <p className="text-xs text-gray-500">Total Orders</p>
            </div>
            <div className="text-center p-4 bg-amber-50 rounded-xl border border-amber-200">
              <p className="text-2xl font-bold text-amber-600">
                {summary.total_quantity || 0}
              </p>
              <p className="text-xs text-gray-500">Units Sold</p>
            </div>
          </div>
        )}

        {/* Products Grid - Using ProductCard */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product, index) => (
            <div
              key={product.id}
              style={{
                animation: `fadeSlideUp 0.6s ease-out ${index * 0.1}s forwards`,
                opacity: 0,
              }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link
            to="/trending"
            className="inline-flex items-center gap-2 px-6 py-3 gold-outline-button hover:gap-3 transition-all duration-300 group"
          >
            <span>View All Trending Products</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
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

export default TrendingSection;