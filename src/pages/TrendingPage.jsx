import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  TrendingUp,
  Search,
  X,
  Filter,
  ChevronDown,
  Award,
  DollarSign,
  ShoppingCart,
  Package,
} from "lucide-react";
import ProductCard from "../components/common/ProductCard";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { apiService } from "../services/api";
import toast from "react-hot-toast";

const TrendingPage = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [summary, setSummary] = useState(null);
  const [filters, setFilters] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMetal, setSelectedMetal] = useState("all");
  const [selectedPurity, setSelectedPurity] = useState("all");
  const [sortBy, setSortBy] = useState("rank");
  const [showFilters, setShowFilters] = useState(false);

  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    const fetchTrendingData = async () => {
      try {
        setLoading(true);
        const data = await apiService.getTrendingProducts();
        console.log("Trending page data:", data);

        if (data && data.products) {
          setAllProducts(data.products);
          setFilteredProducts(data.products);
          setSummary(data.summary);
          setFilters(data.filters);
        }
      } catch (error) {
        console.error("Error fetching trending products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingData();
  }, []);

  // Filter and sort products
  useEffect(() => {
    let filtered = [...allProducts];

    // Apply search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (product) =>
          product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (product.sku &&
            product.sku.toLowerCase().includes(searchQuery.toLowerCase())),
      );
    }

    // Apply metal type filter
    if (selectedMetal !== "all") {
      filtered = filtered.filter(
        (product) =>
          product.metal_type?.toLowerCase() === selectedMetal.toLowerCase(),
      );
    }

    // Apply purity filter
    if (selectedPurity !== "all") {
      filtered = filtered.filter(
        (product) =>
          product.purity?.toLowerCase() === selectedPurity.toLowerCase(),
      );
    }

    // Apply sorting
    switch (sortBy) {
      case "rank":
        filtered.sort((a, b) => (a.rank || 999) - (b.rank || 999));
        break;
      case "price-low":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "sales":
        filtered.sort(
          (a, b) => (b.total_quantity_sold || 0) - (a.total_quantity_sold || 0),
        );
        break;
      case "revenue":
        filtered.sort(
          (a, b) => (b.total_revenue || 0) - (a.total_revenue || 0),
        );
        break;
      default:
        break;
    }

    setFilteredProducts(filtered);
  }, [searchQuery, selectedMetal, selectedPurity, sortBy, allProducts]);

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedMetal("all");
    setSelectedPurity("all");
    setSortBy("rank");
  };

  const activeFiltersCount = [
    searchQuery !== "",
    selectedMetal !== "all",
    selectedPurity !== "all",
  ].filter(Boolean).length;

  const sortOptions = [
    { value: "rank", label: "Trending Rank" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "sales", label: "Most Sold" },
    { value: "revenue", label: "Highest Revenue" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-8 w-32 bg-secondary/20 rounded-full mx-auto mb-4 animate-pulse"></div>
            <div className="h-12 w-80 bg-secondary/20 rounded-lg mx-auto mb-4 animate-pulse"></div>
            <div className="h-6 w-96 bg-secondary/20 rounded-lg mx-auto animate-pulse"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="bg-cardBg/50 rounded-2xl overflow-hidden">
                <div className="h-64 bg-secondary/10 animate-pulse"></div>
                <div className="p-4 space-y-3">
                  <div className="h-4 w-24 bg-secondary/10 rounded animate-pulse"></div>
                  <div className="h-5 w-32 bg-secondary/10 rounded animate-pulse"></div>
                  <div className="h-8 w-20 bg-secondary/10 rounded animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-secondary/20 via-secondary/10 to-transparent py-12 mb-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-secondary/20 rounded-full px-4 py-1.5 mb-4">
              <TrendingUp className="w-4 h-4 text-secondary" />
              <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                What's Hot Right Now
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold gold-text mb-3">
              Trending Collection
            </h1>
            <p className="text-textLight/60 max-w-2xl mx-auto">
              Discover the most sought-after pieces that everyone is talking
              about
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Summary Stats */}
        {summary && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="text-center p-4 bg-secondary/5 rounded-xl border border-secondary/20">
              <Award className="w-6 h-6 text-secondary mx-auto mb-2" />
              <p className="text-2xl font-bold text-secondary">
                {summary.total_unique_products || allProducts.length}
              </p>
              <p className="text-xs text-textLight/50">Trending Products</p>
            </div>
            <div className="text-center p-4 bg-secondary/5 rounded-xl border border-secondary/20">
              <DollarSign className="w-6 h-6 text-secondary mx-auto mb-2" />
              <p className="text-2xl font-bold text-secondary">
                ₹{Math.round(summary.total_revenue || 0).toLocaleString()}
              </p>
              <p className="text-xs text-textLight/50">Total Revenue</p>
            </div>
            <div className="text-center p-4 bg-secondary/5 rounded-xl border border-secondary/20">
              <ShoppingCart className="w-6 h-6 text-secondary mx-auto mb-2" />
              <p className="text-2xl font-bold text-secondary">
                {summary.total_orders || 0}
              </p>
              <p className="text-xs text-textLight/50">Total Orders</p>
            </div>
            <div className="text-center p-4 bg-secondary/5 rounded-xl border border-secondary/20">
              <Package className="w-6 h-6 text-secondary mx-auto mb-2" />
              <p className="text-2xl font-bold text-secondary">
                {summary.total_quantity || 0}
              </p>
              <p className="text-xs text-textLight/50">Units Sold</p>
            </div>
            <div className="text-center p-4 bg-secondary/5 rounded-xl border border-secondary/20">
              <TrendingUp className="w-6 h-6 text-secondary mx-auto mb-2" />
              <p className="text-2xl font-bold text-secondary">
                {summary.total_revenue_per_product?.toFixed(0) || 0}
              </p>
              <p className="text-xs text-textLight/50">Avg Revenue/Product</p>
            </div>
          </div>
        )}

        {/* Search and Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
          {/* Search Bar */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textLight/40" />
            <input
              type="text"
              placeholder="Search trending products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              >
                <X className="w-4 h-4 text-textLight/40 hover:text-textLight" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Filter Toggle Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-4 py-2 bg-background border border-secondary/30 rounded-xl hover:border-secondary transition-colors"
            >
              <Filter className="w-4 h-4 text-secondary" />
              <span className="text-sm text-textLight">Filters</span>
              {activeFiltersCount > 0 && (
                <span className="bg-secondary text-background text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
              <ChevronDown
                className={`w-4 h-4 transition-transform ${showFilters ? "rotate-180" : ""}`}
              />
            </button>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary text-textLight cursor-pointer"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filters Panel */}
        {showFilters && filters && (
          <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Metal Type Filter */}
              {filters.metal_types && filters.metal_types.length > 0 && (
                <div>
                  <h4 className="font-semibold text-textLight mb-3">
                    Metal Type
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedMetal("all")}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                        selectedMetal === "all"
                          ? "bg-secondary text-background"
                          : "bg-background border border-secondary/30 text-textLight/70 hover:border-secondary"
                      }`}
                    >
                      All
                    </button>
                    {filters.metal_types.map((metal) => (
                      <button
                        key={metal}
                        onClick={() => setSelectedMetal(metal)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                          selectedMetal === metal
                            ? "bg-secondary text-background"
                            : "bg-background border border-secondary/30 text-textLight/70 hover:border-secondary"
                        }`}
                      >
                        {metal}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Purity Filter */}
              {filters.purities && filters.purities.length > 0 && (
                <div>
                  <h4 className="font-semibold text-textLight mb-3">Purity</h4>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setSelectedPurity("all")}
                      className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                        selectedPurity === "all"
                          ? "bg-secondary text-background"
                          : "bg-background border border-secondary/30 text-textLight/70 hover:border-secondary"
                      }`}
                    >
                      All
                    </button>
                    {filters.purities.map((purity) => (
                      <button
                        key={purity}
                        onClick={() => setSelectedPurity(purity)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-all ${
                          selectedPurity === purity
                            ? "bg-secondary text-background"
                            : "bg-background border border-secondary/30 text-textLight/70 hover:border-secondary"
                        }`}
                      >
                        {purity}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Clear Filters */}
              {activeFiltersCount > 0 && (
                <div className="flex items-end">
                  <button
                    onClick={clearFilters}
                    className="text-sm text-secondary hover:text-secondary/80 transition-colors"
                  >
                    Clear all filters
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-sm text-textLight/60">
            Showing{" "}
            <span className="font-semibold text-secondary">
              {filteredProducts.length}
            </span>{" "}
            trending products
          </p>
        </div>

        {/* Products Grid - Using ProductCard */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-cardBg/50 rounded-2xl border border-secondary/30">
            <TrendingUp className="w-16 h-16 text-textLight/30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-textLight mb-2">
              No trending products found
            </h3>
            <p className="text-textLight/60">
              Try adjusting your filters or search criteria
            </p>
            <button
              onClick={clearFilters}
              className="mt-4 px-6 py-2 bg-secondary text-background rounded-lg hover:bg-secondary/80 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product, index) => (
              <div
                key={product.id}
                style={{
                  animation: `fadeInUp 0.5s ease-out ${index * 0.05}s forwards`,
                  opacity: 0,
                }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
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
      `}</style>
    </div>
  );
};

export default TrendingPage;