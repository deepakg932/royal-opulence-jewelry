import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import ProductCard from "../components/common/ProductCard";
import {
  Search,
  Filter,
  Grid3x3,
  LayoutList,
  ChevronDown,
  Sparkles,
  X,
  SlidersHorizontal,
  ArrowRight,
  Gem,
} from "lucide-react";
import { apiService } from "../services/api";

const Shop = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");

  const [activeCategory, setActiveCategory] = useState("All");
  const [activeCategoryId, setActiveCategoryId] = useState(null);
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("featured");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingCategory, setLoadingCategory] = useState(false);
  const [categories, setCategories] = useState([]);

  const sortOptions = [
    { value: "featured", label: "Featured" },
    { value: "newest", label: "Newest First" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
    { value: "rating", label: "Highest Rated" },
  ];

  // Fetch all products
  const fetchAllProducts = async () => {
    try {
      const fetchedProducts = await apiService.getProducts();
      console.log("All products fetched:", fetchedProducts);
      setAllProducts(fetchedProducts);
      return fetchedProducts;
    } catch (error) {
      console.error("Error fetching products:", error);
      return [];
    }
  };

  // Fetch products by category
  const fetchProductsByCategory = async (categoryId, categoryName) => {
    setLoadingCategory(true);
    try {
      const result = await apiService.getProductsByCategory(categoryId);
      console.log(`Products for ${categoryName}:`, result);

      if (result.products && result.products.length > 0) {
        setAllProducts(result.products);
      } else {
        setAllProducts([]);
      }
    } catch (error) {
      console.error("Error fetching category products:", error);
      setAllProducts([]);
    } finally {
      setLoadingCategory(false);
    }
  };

  // Fetch categories and handle URL param
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        // Fetch categories from API
        const fetchedCategories = await apiService.getCategories();
        console.log("Fetched categories:", fetchedCategories);

        // Fetch all products first
        const fetchedProducts = await fetchAllProducts();

        // Build categories list from API response
        const categoryList = [
          {
            name: "All",
            count: fetchedProducts.length,
            slug: "all",
            id: "all",
          },
          ...fetchedCategories.map((category) => ({
            name: category.name,
            count: category.product_count || 0,
            slug:
              category.slug || category.name.toLowerCase().replace(/ /g, "-"),
            id: category.id,
            imageUrl: category.imageUrl,
          })),
        ];

        setCategories(categoryList);

        // Handle URL category parameter
        if (categoryParam && categoryParam !== "all") {
          const matchedCategory = categoryList.find(
            (cat) =>
              cat.slug === categoryParam ||
              cat.name?.toLowerCase() === categoryParam.toLowerCase(),
          );

          if (matchedCategory && matchedCategory.name !== "All") {
            console.log("Category from URL:", matchedCategory);
            setActiveCategory(matchedCategory.name);
            setActiveCategoryId(matchedCategory.id);
            await fetchProductsByCategory(
              matchedCategory.id,
              matchedCategory.name,
            );
          } else {
            setActiveCategory("All");
            setActiveCategoryId(null);
            await fetchAllProducts();
          }
        } else {
          setActiveCategory("All");
          setActiveCategoryId(null);
          await fetchAllProducts();
        }
      } catch (error) {
        console.error("Error fetching data:", error);
        setAllProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []); // Run only once on mount

  // Update URL when category changes
  const handleCategoryChange = async (category) => {
    setActiveCategory(category.name);

    if (category.name === "All") {
      setActiveCategoryId(null);
      await fetchAllProducts();
      setSearchParams({});
    } else {
      setActiveCategoryId(category.id);
      await fetchProductsByCategory(category.id, category.name);
      setSearchParams({ category: category.slug });
    }
  };

  // Filter and sort products
  useEffect(() => {
    let filtered = [...allProducts];

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (p.category_name &&
            p.category_name
              .toLowerCase()
              .includes(searchQuery.toLowerCase())) ||
          (p.sku && p.sku.toLowerCase().includes(searchQuery.toLowerCase())),
      );
    }

    // Sort products
    switch (sortBy) {
      case "price-low":
        filtered.sort((a, b) => (a.price || 0) - (b.price || 0));
        break;
      case "price-high":
        filtered.sort((a, b) => (b.price || 0) - (a.price || 0));
        break;
      case "newest":
        filtered.sort((a, b) => (b.id || 0) - (a.id || 0));
        break;
      case "rating":
        filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      default:
        // featured - maintain original order
        break;
    }

    setFilteredProducts(filtered);
  }, [searchQuery, sortBy, allProducts]);

  // Format price for display
  const formatPrice = (price) => {
    if (!price) return "₹0";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // Get image URL
  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `https://jewelerybillingsoftware.com/storage/${imagePath}`;
  };

  if (loading) {
    return (
      <section className="mt-14 container mx-auto px-4 py-8">
        <div className="relative rounded-2xl overflow-hidden mb-8">
          <div className="w-full h-48 md:h-56 bg-gray-200 animate-pulse"></div>
        </div>
        <div className="mb-6">
          <div className="h-12 bg-gray-200 rounded-xl animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-gray-100 rounded-xl overflow-hidden">
              <div className="h-64 bg-gray-200 animate-pulse"></div>
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-1/3 animate-pulse"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 animate-pulse"></div>
                <div className="h-4 bg-gray-200 rounded w-full animate-pulse"></div>
                <div className="h-8 bg-gray-200 rounded w-1/2 animate-pulse"></div>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="mt-14 container mx-auto px-4 py-8">
      {/* Loading Overlay for Category Change */}
      {loadingCategory && (
        <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
          <div className="bg-gray-900 rounded-2xl p-6 flex items-center gap-3 shadow-xl">
            <div className="w-6 h-6 border-2 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
            <span className="text-gray-400">Loading products...</span>
          </div>
        </div>
      )}

      {/* Hero Banner */}
      <div className="relative rounded-2xl overflow-hidden mb-8">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60"></div>
        <img
          src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop"
          alt="Collection Banner"
          className="w-full h-48 md:h-56 object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <h1 className="text-3xl md:text-4xl font-light mb-2 text-white">
            Our <span className="font-semibold text-amber-500">Collection</span>
          </h1>
          <p className="text-white/70 text-sm md:text-base">
            Discover timeless elegance crafted for royalty
          </p>
        </div>
      </div>

      {/* Category Navigation Strip */}
      {categories.length > 1 && (
        <div className="mb-6 overflow-x-auto">
          <div className="flex gap-2 pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-2 rounded-full border border-gray-600/50 text-sm whitespace-nowrap transition-all duration-300 ${
                  activeCategory === category.name
                    ? "bg-amber-600 text-white "
                    : "bg-gray-800/50 text-gray-200 hover:bg-gray-800"
                }`}
              >
                {category.name}
                <span className="ml-2 text-xs opacity-75">
                  ({category.count})
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4">
        <button
          onClick={() => setMobileFiltersOpen(true)}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 rounded-lg text-gray-700 font-medium hover:bg-gray-200 transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filter & Categories
        </button>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar - Categories (Desktop) */}
        <aside className="hidden lg:block w-72 flex-shrink-0">
          <div className="bg-gray-800/50 rounded-2xl border border-gray-600/50 shadow-sm overflow-hidden sticky top-24">
            <div className="p-5 border-b border-gray-600/50 ">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-200 text-lg">
                  Categories
                </h3>
                <Gem className="w-4 h-4 text-amber-500" />
              </div>
            </div>

            <div className="p-3">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategoryChange(category)}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg transition-all duration-300 mb-1 ${
                    activeCategory === category.name
                      ? "bg-gray-800 text-amber-500 font-medium border border-gray-600/50"
                      : "text-gray-300 hover:bg-gray-700/50 hover:text-gray-200"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {activeCategory === category.name && (
                      <div className="w-1.5 h-1.5 bg-amber-500 rounded-full"></div>
                    )}
                    {category.name}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      activeCategory === category.name
                        ? "bg-amber-100 text-amber-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {category.count}
                  </span>
                </button>
              ))}
            </div>

            <div className="p-5 border-t border-gray-600/50 bg-gray-800/50">
              <div className="flex items-center gap-2 text-xs text-gray-200">
                <Sparkles className="w-3 h-3 text-amber-500" />
                <span>Premium Quality Products</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Products Area */}
        <div className="flex-1">
          {/* Search and Controls Bar */}
          <div className="mb-6 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-200" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-800/50 border border-gray-600/50 rounded-xl focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none transition-all text-gray-200 placeholder:text-gray-200"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-200 hover:text-gray-400"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-gray-200">
                Showing{" "}
                <span className="font-semibold text-gray-200">
                  {filteredProducts.length}
                </span>{" "}
                products
                {activeCategory !== "All" && (
                  <span className="ml-2 text-amber-600">
                    {" "}
                    in {activeCategory}
                  </span>
                )}
              </p>

              <div className="flex items-center gap-3">
                {/* Sort Dropdown */}
                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="appearance-none bg-gray-800/50 border border-gray-600/50 rounded-lg px-4 py-2.5 pr-8 text-sm text-gray-200 cursor-pointer hover:border-gray-500 transition-colors focus:border-amber-500 focus:ring-2 focus:ring-amber-500/20 outline-none min-w-[140px]"
                  >
                    {sortOptions.map((option) => (
                      <option
                        key={option.value}
                        value={option.value}
                        className="bg-gray-800 text-gray-200 py-1"
                      >
                        {option.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>

                {/* View Toggle */}
                <div className="flex border border-gray-600/50 rounded-lg overflow-hidden bg-gray-800/50">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2.5 transition-all duration-200 ${
                      viewMode === "grid"
                        ? "bg-amber-500 text-white shadow-lg shadow-amber-500/25"
                        : "text-gray-400 hover:text-gray-200 hover:bg-gray-700/50"
                    }`}
                  >
                    <Grid3x3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2.5 transition-all duration-200 ${
                      viewMode === "list"
                        ? "bg-amber-500 text-white shadow-lg shadow-amber-500/25"
                        : "text-gray-400 hover:text-gray-200 hover:bg-gray-700/50"
                    }`}
                  >
                    <LayoutList className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Products Grid/List */}
          {filteredProducts.length > 0 ? (
            <div
              className={`grid gap-6 ${
                viewMode === "grid"
                  ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                  : "grid-cols-1"
              }`}
            >
              {filteredProducts.map((product, index) => (
                <div
                  key={product.id}
                  className="animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <ProductCard
                    product={{
                      ...product,
                      price: formatPrice(product.price),
                      originalPrice: product.originalPrice
                        ? formatPrice(product.originalPrice)
                        : null,
                      image: getImageUrl(product.imageUrl),
                    }}
                    viewMode={viewMode}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-gray-50 rounded-2xl border border-gray-200">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gray-100 mb-4">
                <Search className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                No products found
              </h3>
              <p className="text-gray-500">
                Try adjusting your search or filter criteria
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  if (activeCategory !== "All") {
                    handleCategoryChange(
                      categories.find((c) => c.name === "All"),
                    );
                  }
                  setSortBy("featured");
                }}
                className="mt-4 px-4 py-2 text-amber-600 border border-amber-300 rounded-lg hover:bg-amber-50 transition-all"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          ></div>
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-2xl animate-slide-in border-l border-gray-200">
            <div className="flex items-center justify-between p-5 border-b border-gray-200">
              <h3 className="font-semibold text-gray-800 text-lg">
                Categories
              </h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            <div className="p-4">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    handleCategoryChange(category);
                    setMobileFiltersOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3 py-3 rounded-lg transition-all duration-300 mb-1 ${
                    activeCategory === category.name
                      ? "bg-amber-50 text-amber-600 font-medium border border-amber-200"
                      : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                  }`}
                >
                  <span>{category.name}</span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      activeCategory === category.name
                        ? "bg-amber-100 text-amber-600"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {category.count}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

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

        @keyframes slideIn {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }

        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out forwards;
          opacity: 0;
        }

        .animate-slide-in {
          animation: slideIn 0.3s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Shop;
