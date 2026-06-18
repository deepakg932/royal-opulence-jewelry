import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/common/ProductCard";
import {
  Sparkles,
  Clock,
  ArrowRight,
  Search,
  Filter,
  Flame,
} from "lucide-react";
import { apiService } from "../services/api";

const LatestProductsPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [perPage] = useState(12); // items per page
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchLatest = async () => {
      setLoading(true);
      try {
        const data = await apiService.getLatestProducts(currentPage, perPage);
        if (data && data.products) {
          setProducts(data.products);
          setPagination(data.pagination);
        } else {
          setProducts([]);
        }
      } catch (error) {
        console.error("Error fetching latest products:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchLatest();
  }, [currentPage, perPage]);

  // Filter products by search (client-side)
  const filteredProducts = products.filter(
    (product) =>
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.sku &&
        product.sku.toLowerCase().includes(searchQuery.toLowerCase())),
  );

  const totalPages = pagination?.total_pages || 1;

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      {/* Hero Banner */}
      <div className="relative bg-gradient-to-r from-secondary/20 via-secondary/10 to-transparent py-12 mb-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 bg-secondary/20 rounded-full px-4 py-1.5 mb-4">
              <Sparkles className="w-4 h-4 text-secondary" />
              <span className="text-xs font-medium text-secondary uppercase tracking-wider">
                New & Fresh
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold gold-text mb-3">
              Latest Arrivals
            </h1>
            <p className="text-textLight/60 max-w-2xl mx-auto">
              Discover our newest collection — fresh designs, crafted with
              excellence.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-8">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-textLight/40" />
          <input
            type="text"
            placeholder="Search latest products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-background border border-secondary/30 rounded-xl focus:outline-none focus:border-secondary transition-colors text-textLight placeholder:text-textLight/30"
          />
        </div>

        {/* Loading State */}
        {loading ? (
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
        ) : (
          <>
            {/* Products Grid */}
            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 bg-cardBg/50 rounded-2xl border border-secondary/30">
                <Clock className="w-16 h-16 text-textLight/30 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-textLight mb-2">
                  No latest products found
                </h3>
                <p className="text-textLight/60">
                  Try adjusting your search or check back later.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="relative"
                    // style={{
                    //   animation: isVisible
                    //     ? `fadeSlideUp 0.6s ease-out ${index * 0.1}s forwards`
                    //     : "none",
                    //   opacity: 0,
                    // }}
                  >
                    {/* "NEW" Tag Overlay */}
                    <div className="absolute -top-2 -left-2 z-10">
                      <div className="relative">
                        <div className="absolute inset-0 bg-amber-500 rounded-full blur-md"></div>
                        <div className="absolute top-3 left-[6.55rem] flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full shadow-lg">
                          <Flame className="w-3 h-3 text-white" />
                          <span className="text-white text-xs font-bold">
                            NEW
                          </span>
                        </div>
                      </div>
                    </div>

                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            )}

            {/* Pagination */}
            {pagination && totalPages > 1 && (
              <div className="flex justify-center gap-2 mt-8">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 bg-background border border-secondary/30 rounded-lg hover:border-secondary transition-colors disabled:opacity-50"
                >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`px-4 py-2 rounded-lg transition-colors ${
                        page === currentPage
                          ? "bg-secondary text-background"
                          : "bg-background border border-secondary/30 hover:border-secondary"
                      }`}
                    >
                      {page}
                    </button>
                  ),
                )}
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 bg-background border border-secondary/30 rounded-lg hover:border-secondary transition-colors disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default LatestProductsPage;
