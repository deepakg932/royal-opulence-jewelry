import React, { useState, useEffect } from "react";
import { useParams, Link, useLocation, useNavigate } from "react-router-dom";
import { useWishlist } from "../context/WishlistContext";
import { formatPrice, scrollToTop } from "../utils/helpers";
import {
  Heart,
  ShoppingBag,
  Shield,
  Truck,
  RotateCcw,
  ArrowLeft,
  TrendingUp,
} from "lucide-react";
import toast from "react-hot-toast";
import { apiService } from "../services/api";
import imagePLS from "../assets/ChatGPT Image Jun 18, 2026, 11_13_51 AM.png";

const ProductDetailPage = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isFromTrending, setIsFromTrending] = useState(false);
  const [isFromLatest, setIsFromLatest] = useState(false);
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  // Helper to get product image URL with fallback
  const getProductImage = (product) => {
    if (!product) return imagePLS;
    const img = product.imageUrl || product.image || "";
    if (img && img !== "null" && img.trim() !== "") {
      // If it's already a full URL, return as is
      if (img.startsWith("http")) return img;
      return `https://jewelerybillingsoftware.com/storage/${img}`;
    }
    return imagePLS;
  };

  // Check if product is from trending page (from URL params or location state)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const source = params.get("source");
    setIsFromTrending(
      source === "trending" || location.state?.fromTrending === true,
    );
    setIsFromLatest(source === "latest" || location.state?.fromLatest === true);
  }, [location]);

  // Fetch product from API
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);

        // First try to get from trending products API
        const trendingData = await apiService.getTrendingProducts();
        let foundProduct = null;

        if (trendingData && trendingData.products) {
          foundProduct = trendingData.products.find(
            (p) => p.id === parseInt(id),
          );
        }

        // If not found in trending, fetch from regular products
        if (!foundProduct) {
          const allProducts = await apiService.getProducts();
          foundProduct = allProducts.find((p) => p.id === parseInt(id));
        }

        if (!foundProduct) {
          const latestData = await apiService.getLatestProducts(1, 100);
          if (latestData && latestData.products) {
            foundProduct = latestData.products.find(
              (p) => p.id === parseInt(id),
            );
          }
        }

        if (foundProduct) {
          setProduct(foundProduct);
          setIsWishlisted(isInWishlist(foundProduct.id));
        } else {
          setProduct(null);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id, isInWishlist]);

  const handleWishlist = () => {
    if (!product) return;

    if (isWishlisted) {
      removeFromWishlist(product.id);
      setIsWishlisted(false);
      toast.success("Removed from wishlist");
    } else {
      addToWishlist(product);
      setIsWishlisted(true);
      toast.success("Added to wishlist");
    }
  };

  const handleEnquire = () => {
    if (!product) return;
    navigate(`/enquiry?productId=${product.id}`);
    scrollToTop();
  };

  const handleBackNavigation = () => {
    if (isFromTrending) {
      navigate("/trending");
    } else if (isFromLatest) {
      navigate("/latest");
    } else {
      navigate("/shop");
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 pt-24 pb-16">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Image Skeleton */}
          <div className="md:w-1/2">
            <div className="w-full h-96 bg-gray-800 rounded-xl animate-pulse"></div>
          </div>

          {/* Content Skeleton */}
          <div className="md:w-1/2 space-y-4">
            <div className="h-10 bg-gray-800 rounded-lg w-3/4 animate-pulse"></div>
            <div className="h-20 bg-gray-800 rounded-lg w-full animate-pulse"></div>
            <div className="h-8 bg-gray-800 rounded-lg w-1/3 animate-pulse"></div>
            <div className="flex gap-4">
              <div className="h-12 bg-gray-800 rounded-full w-32 animate-pulse"></div>
              <div className="h-12 bg-gray-800 rounded-full flex-1 animate-pulse"></div>
              <div className="h-12 w-12 bg-gray-800 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-heading text-amber-400 mb-2">
            Product Not Found
          </h2>
          <p className="text-gray-400 mb-6">
            The product you're looking for doesn't exist or has been removed.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
          >
            Browse Collection
          </Link>
        </div>
      </div>
    );
  }

  // Check if product is trending (has rank or trending_badge)
  const isTrendingProduct =
    product.rank || product.trending_badge || product.total_orders > 0;

  // Get image URL for this product
  const imageSrc = getProductImage(product);

  return (
    <div className="container mx-auto px-4 pt-24 pb-16">
      {/* Back Button and Breadcrumb */}
      <div className="mb-6">
        <button
          onClick={handleBackNavigation}
          className="inline-flex items-center gap-2 text-gray-400 hover:text-amber-400 transition-colors mb-3 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>
            Back to{" "}
            {isFromLatest
              ? "Latest"
              : isFromTrending
              ? "Trending"
              : "Shop"}
          </span>
        </button>

        <div className="text-sm flex items-center gap-2 flex-wrap">
          <Link
            to="/"
            className="text-gray-400 hover:text-amber-400 transition"
          >
            Home
          </Link>
          <span className="text-gray-600">/</span>
          <Link
            to={
              isFromLatest ? "/latest" : isFromTrending ? "/trending" : "/shop"
            }
            className="text-gray-400 hover:text-amber-400 transition"
          >
            {isFromLatest ? "Latest" : isFromTrending ? "Trending" : "Shop"}
          </Link>
          <span className="text-gray-600">/</span>
          <span className="text-amber-400">{product.name}</span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Product Image Section */}
        <div className="lg:w-1/2">
          <div className="sticky top-24">
            <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-900 to-gray-800 border border-gray-700">
              {/* Trending Badge on Image */}
              {isTrendingProduct && (
                <div className="absolute top-4 left-4 z-10">
                  <div className="flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-amber-500 rounded-lg shadow-lg">
                    <TrendingUp className="w-3 h-3 text-white" />
                    <span className="text-xs font-bold text-white">
                      {product.trending_badge ||
                        (product.rank
                          ? `#${product.rank} Trending`
                          : "Trending")}
                    </span>
                  </div>
                </div>
              )}

              <img
                src={imageSrc}
                alt={product.name}
                className="w-full object-cover transition-transform duration-500 hover:scale-105"
                onError={(e) => {
                  e.target.src = imagePLS;
                }}
              />
            </div>
          </div>
        </div>

        {/* Product Info Section */}
        <div className="lg:w-1/2">
          {/* Title */}
          <h1 className="text-3xl md:text-4xl font-heading bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-3">
            {product.name}
          </h1>

          {/* SKU */}
          {product.sku && (
            <p className="text-sm text-gray-500 mb-3">SKU: {product.sku}</p>
          )}

          {/* Price */}
          <div className="mb-4">
            <div className="text-3xl md:text-4xl font-bold text-yellow-500">
              {formatPrice(product.price)}
            </div>
            {product.average_selling_price && (
              <p className="text-xs text-gray-500 mt-1">
                Avg. Selling Price: {formatPrice(product.average_selling_price)}
              </p>
            )}
          </div>

          {/* Trending Stats (if trending product) */}
          {isTrendingProduct &&
            (product.total_quantity_sold || product.total_orders) && (
              <div className="mb-6 p-4 bg-gradient-to-r from-orange-500/10 to-amber-500/10 rounded-xl border border-orange-500/30">
                <h3 className="font-heading text-orange-400 mb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Trending Stats
                </h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  {product.total_quantity_sold > 0 && (
                    <div>
                      <span className="text-gray-500">Units Sold:</span>
                      <span className="text-orange-400 ml-2 font-semibold">
                        {product.total_quantity_sold}
                      </span>
                    </div>
                  )}
                  {product.total_orders > 0 && (
                    <div>
                      <span className="text-gray-500">Total Orders:</span>
                      <span className="text-orange-400 ml-2 font-semibold">
                        {product.total_orders}
                      </span>
                    </div>
                  )}
                  {product.total_revenue > 0 && (
                    <div>
                      <span className="text-gray-500">Revenue:</span>
                      <span className="text-orange-400 ml-2 font-semibold">
                        ₹{Math.round(product.total_revenue).toLocaleString()}
                      </span>
                    </div>
                  )}
                  {product.rank && (
                    <div>
                      <span className="text-gray-500">Trending Rank:</span>
                      <span className="text-orange-400 ml-2 font-semibold">
                        #{product.rank}
                      </span>
                    </div>
                  )}
                  {product.current_stock_pieces !== undefined && (
                    <div>
                      <span className="text-gray-500">Stock:</span>
                      <span
                        className={`ml-2 font-semibold ${product.current_stock_pieces > 0 ? "text-emerald-500" : "text-red-500"}`}
                      >
                        {product.current_stock_pieces} pieces
                      </span>
                    </div>
                  )}
                </div>
              </div>
            )}

          {/* Description */}
          {product.description && (
            <p className="text-gray-400 mb-6 leading-relaxed">
              {product.description}
            </p>
          )}

          {/* Product Details */}
          {(product.metal_type ||
            product.purity ||
            product.net_weight ||
            product.design_code) && (
            <div className="mb-6 p-4 bg-gray-900/50 rounded-xl border border-gray-800">
              <h3 className="font-heading text-gray-200 mb-3">
                Product Specifications
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {product.metal_type && (
                  <div>
                    <span className="text-gray-500">Metal Type:</span>
                    <span className="text-gray-300 ml-2">
                      {product.metal_type}
                    </span>
                  </div>
                )}
                {product.purity && (
                  <div>
                    <span className="text-gray-500">Purity:</span>
                    <span className="text-gray-300 ml-2">{product.purity}</span>
                  </div>
                )}
                {product.net_weight && (
                  <div>
                    <span className="text-gray-500">Weight:</span>
                    <span className="text-gray-300 ml-2">
                      {product.net_weight} g
                    </span>
                  </div>
                )}
                {product.design_code && (
                  <div>
                    <span className="text-gray-500">Design Code:</span>
                    <span className="text-gray-300 ml-2">
                      {product.design_code}
                    </span>
                  </div>
                )}
                {product.barcode_no && (
                  <div>
                    <span className="text-gray-500">Barcode:</span>
                    <span className="text-gray-300 ml-2">
                      {product.barcode_no}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Actions - Enquire Now instead of Add to Cart */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            {/* Enquire Now Button */}
            <button
              onClick={handleEnquire}
              className="flex-1 bg-gradient-to-r from-amber-500 to-yellow-500 text-white flex items-center justify-center gap-2 px-6 py-3 rounded-lg hover:shadow-lg transition-all hover:scale-105"
            >
              <ShoppingBag size={18} /> Enquire Now
            </button>

            {/* Wishlist Button */}
            <button
              onClick={handleWishlist}
              className="p-3 border border-amber-500/50 text-amber-400 rounded-full hover:bg-amber-500/20 transition-all duration-300 hover:scale-105"
              aria-label="Add to wishlist"
            >
              <Heart
                size={20}
                className={isWishlisted ? "fill-amber-400" : ""}
              />
            </button>
          </div>

          {/* Stock Status */}
          {product.current_stock_pieces !== undefined && (
            <div className="mb-4">
              <p
                className={`text-sm ${product.current_stock_pieces > 0 ? "text-emerald-500" : "text-red-500"}`}
              >
                {product.current_stock_pieces > 0
                  ? `✓ In Stock (${product.current_stock_pieces} pieces available)`
                  : "✗ Out of Stock"}
              </p>
            </div>
          )}

          {/* Shipping & Returns Info */}
          <div className="border-t border-gray-800 pt-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 text-sm">
                <Truck className="w-5 h-5 text-amber-400" />
                <div>
                  <p className="text-gray-200 font-medium">Free Shipping</p>
                  <p className="text-gray-500 text-xs">
                    On orders over ₹50,000
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RotateCcw className="w-5 h-5 text-amber-400" />
                <div>
                  <p className="text-gray-200 font-medium">Easy Returns</p>
                  <p className="text-gray-500 text-xs">30 days return policy</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Shield className="w-5 h-5 text-amber-400" />
                <div>
                  <p className="text-gray-200 font-medium">Secure Checkout</p>
                  <p className="text-gray-500 text-xs">100% secure payments</p>
                </div>
              </div>
            </div>
          </div>

          {/* Authentication Message */}
          <div className="mt-6 pt-6 border-t border-gray-800">
            <p className="text-sm text-gray-500">
              Guaranteed authentic • Hallmarked • Certified
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailPage;