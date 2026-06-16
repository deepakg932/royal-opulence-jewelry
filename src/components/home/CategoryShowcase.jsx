import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Clock } from "lucide-react";
import { apiService } from "../../services/api";

const CategoryShowcase = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredCard, setHoveredCard] = useState(null);

  // Fetch categories from API
  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const categoriesData = await apiService.getCategories();
        console.log("Fetched categories:", categoriesData);

        // Filter only active main categories
        const activeCategories = categoriesData.filter(
          (cat) =>
            cat.isActive !== false &&
            (!cat.parent_id || cat.parent_id === null),
        );

        setCategories(activeCategories);
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategories([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  // Get icon based on category name
  const getCategoryIcon = (categoryName) => {
    const name = categoryName?.toLowerCase() || "";
    if (name.includes("diamond") || name.includes("daimond")) return "";
    if (name.includes("chain")) return "";
    if (name.includes("ring")) return "💍";
    if (name.includes("necklace")) return "📿";
    if (name.includes("earring")) return "👂";
    if (name.includes("bracelet")) return "⌚";
    return "✨";
  };

  // Generate gradient background based on category
  const getGradientBackground = (categoryId, index) => {
    const gradients = [
      "bg-gradient-to-br from-amber-500 to-amber-800",
      "bg-gradient-to-br from-rose-500 to-rose-800",
      "bg-gradient-to-br from-emerald-500 to-emerald-800",
      "bg-gray-900/60",
      "bg-gradient-to-br from-purple-300 to-purple-300",
      "bg-gray-900/60",
    ];
    return gradients[(categoryId + index) % gradients.length];
  };

  // Get items count display
  const getItemsCount = (count) => {
    if (!count || count === 0) return "0 items";
    return `${count} ${count === 1 ? "item" : "items"}`;
  };

  // Loading skeleton
  if (loading) {
    return (
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <div className="h-8 w-32 bg-gray-200 rounded-full mx-auto mb-4 animate-pulse"></div>
          <div className="h-10 w-64 bg-gray-200 rounded mx-auto mb-3 animate-pulse"></div>
          <div className="w-24 h-0.5 bg-gray-200 mx-auto animate-pulse"></div>
          <div className="h-4 w-48 bg-gray-200 rounded mx-auto mt-4 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="rounded-xl overflow-hidden">
              <div className="h-40 bg-gray-200 animate-pulse"></div>
              <div className="p-4 space-y-2">
                <div className="h-5 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  // Don't render if no categories
  if (categories.length === 0) {
    return null;
  }

  return (
    <section className="container mx-auto px-4 py-16">
      {/* Section Header */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 text-amber-600 text-sm font-medium mb-4">
          <Sparkles className="w-4 h-4" />
          <span>Categories</span>
        </div>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-light mb-3">
          Shop by{" "}
          <span className="font-semibold bg-gradient-to-r from-amber-600 to-amber-800 bg-clip-text text-transparent">
            Category
          </span>
        </h2>
        <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto"></div>
        <p className="text-gray-500 mt-4 max-w-md mx-auto">
          Browse our collection by category
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
        {categories.map((cat, index) => {
          const isHovered = hoveredCard === cat.id;
          const hasImage = cat.imageUrl && cat.imageUrl !== null;
          const productCount = cat.product_count || 0;

          return (
            <Link
              key={cat.id}
              to={`/shop?category=${cat.slug || cat.name?.toLowerCase().replace(/ /g, "-")}`}
              className="group relative block"
              onMouseEnter={() => setHoveredCard(cat.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-2 border border-gray-600/50 bg-gray-800/50">
                {/* Image Container */}
                <div className="relative h-40 overflow-hidden">
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 " />

                  {/* Content */}
                  <div className="absolute inset-x-0 bottom-0 p-5 z-10">
                    <h3 className="text-sm md:text-lg font-bold text-gray-200 mb-1 group-hover:translate-x-1 transition-transform">
                      {cat.name}
                    </h3>

                    {/* Items Count */}
                    <div className="text-white/80 ">
                      {getItemsCount(productCount)}
                    </div>

                    {/* Animated CTA - Appears on Hover */}
                    <div
                      className={`mt-3 overflow-hidden transition-all duration-500 ${
                        isHovered ? "max-h-5 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1 text-amber-400 font-semibold ">
                        Explore {cat.name}
                        <ArrowRight className="w-2 h-2 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="text-center mt-12">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-full hover:bg-amber-600 transition-all duration-300 group"
        >
          <span>View All Collections</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
        <p className="text-gray-500 text-sm mt-3 flex items-center justify-center gap-2">
          <Clock className="w-3 h-3" />
          <span>Free shipping on orders over ₹50,000</span>
        </p>
      </div>
    </section>
  );
};

export default CategoryShowcase;
