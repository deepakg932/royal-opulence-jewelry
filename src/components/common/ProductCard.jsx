import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Heart,
  ShoppingBag,
  Eye,
  Star,
  TrendingUp,
  Clock,
  Shield,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";

const ProductCard = ({ product, viewMode = "grid" }) => {
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const isWishlisted = isInWishlist(product.id);

  const handleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    addToCart({ ...product, quantity });
  };

  // Check if product is trending
  const isTrendingProduct = product.rank || product.trending_badge || product.total_orders > 0;

  // Get product detail link with source parameter
  const getProductLink = () => {
    if (isTrendingProduct) {
      return `/product/${product.id}?source=trending`;
    }
    return `/product/${product.id}`;
  };

  // List View - Dark Theme
  if (viewMode === "list") {
    return (
      <div
        className="group bg-gray-900/80 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-800"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="flex flex-col sm:flex-row">
          {/* Image Section */}
          <div className="relative sm:w-48 md:w-64 overflow-hidden bg-gray-800">
            {!imageLoaded && (
              <div className="absolute inset-0 bg-gray-700 animate-pulse"></div>
            )}
            <img
              src={`https://jewelerybillingsoftware.com/storage/${product.imageUrl}`}
              alt={product.name}
              className={`w-full h-48 sm:h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                imageLoaded ? "opacity-100" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
            />
            {/* Trending Badge */}
            {isTrendingProduct && (
              <div className="absolute top-2 left-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg flex items-center gap-1">
                <TrendingUp className="w-3 h-3" />
                {product.trending_badge || `#${product.rank} Trending`}
              </div>
            )}
            {product.bestseller && !isTrendingProduct && (
              <div className="absolute top-2 left-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
                BESTSELLER
              </div>
            )}
            {product.new && !isTrendingProduct && (
              <div className="absolute top-2 left-2 bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
                NEW
              </div>
            )}
          </div>

          {/* Content Section */}
          <div className="flex-1 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-xs text-amber-400 font-medium mb-1 uppercase tracking-wide flex items-center gap-1">
                    <Shield className="w-3 h-3" />
                    {product.category || product.metal_type || "Jewelry"}
                  </p>
                  <h3 className="font-heading font-semibold text-gray-200 text-xl mb-1 group-hover:text-amber-400 transition-colors">
                    {product.name}
                  </h3>
                </div>
                <button
                  onClick={handleWishlist}
                  className="p-2 rounded-full hover:bg-gray-800 transition-colors"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isWishlisted
                        ? "fill-red-500 text-red-500"
                        : "text-gray-500"
                    }`}
                  />
                </button>
              </div>

              <p className="text-gray-400 text-sm mb-3 line-clamp-2">
                {product.description ||
                  "Exquisite craftsmanship meets timeless elegance in this stunning piece."}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-3 h-3 fill-amber-500 text-amber-500"
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-500">(128 reviews)</span>
                <span className="text-xs text-emerald-500 flex items-center gap-1 ml-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>
                  In Stock
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-800">
              <div className="text-2xl font-bold gold-text">
                ₹{product.price.toLocaleString()}
              </div>
              <button
                onClick={() => addToCart(product)}
                className="flex items-center gap-2 px-5 py-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-lg hover:shadow-lg transition-all hover:scale-105"
              >
                <ShoppingBag className="w-4 h-4" />
                <span className="text-sm font-medium">Add to Cart</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid View - Dark Theme
  return (
    <div
      className="group bg-gray-900/20 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-800"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-800">
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gray-700 animate-pulse"></div>
        )}
        <img
          src={`https://jewelerybillingsoftware.com/storage/${product.imageUrl}`}
          alt={product.name}
          className={`w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110 ${
            imageLoaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setImageLoaded(true)}
        />

        {/* Badges - Top Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {isTrendingProduct && (
            <span className="bg-gradient-to-r from-orange-500 to-amber-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              {product.trending_badge || `#${product.rank} Trending`}
            </span>
          )}
          {product.bestseller && !isTrendingProduct && (
            <span className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              BESTSELLER
            </span>
          )}
          {product.new && !isTrendingProduct && (
            <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-1 rounded shadow-lg flex items-center gap-1">
              <Clock className="w-3 h-3" />
              NEW
            </span>
          )}
        </div>

        {/* Discount Badge - Top Right */}
        <div className="absolute top-3 right-3">
          <div className="bg-red-500/90 backdrop-blur-sm text-white text-xs font-bold px-2 py-1 rounded shadow-lg">
            -15% OFF
          </div>
        </div>

        {/* Wishlist Button - Bottom Right */}
        <button
          onClick={handleWishlist}
          className="absolute top-3 left-3 p-2 bg-black/50 backdrop-blur-sm rounded-full shadow-md hover:bg-red-500/80 transition-all duration-300 hover:scale-110 z-10"
        >
          <Heart
            className={`w-4 h-4 ${
              isWishlisted ? "fill-red-500 text-red-500" : "text-white"
            }`}
          />
        </button>

        {/* Quick Actions - Bottom Slide */}
        <div
          className={`absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/90 to-transparent transform transition-all duration-300 ${
            isHovered ? "translate-y-0" : "translate-y-full"
          }`}
        >
          <div className="flex gap-2">
            <button
              onClick={handleAddToCart}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white py-2 rounded-lg hover:shadow-lg transition-all hover:scale-105"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-sm font-medium">Quick Add</span>
            </button>
            <Link
              to={`/enquiry`}
              className="flex-1 flex items-center justify-center gap-2 bg-gray-700/80 backdrop-blur-sm text-white py-2 rounded-lg hover:bg-gray-700 transition-all hover:scale-105"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-sm font-medium">Enquire</span>
            </Link>
          </div>
        </div>

        {/* Quantity Selector - Top Center (on hover) */}
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transform transition-all duration-300 ${
            isHovered ? "opacity-100 visible" : "opacity-0 invisible"
          }`}
        >
          <div className="flex items-center gap-2 bg-black/80 backdrop-blur-sm rounded-full px-3 py-1.5 border border-amber-500/30">
            <button
              onClick={(e) => {
                e.stopPropagation();
                setQuantity(Math.max(1, quantity - 1));
              }}
              className="w-6 h-6 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-amber-500 transition-colors"
            >
              -
            </button>
            <span className="text-white text-sm font-medium min-w-[30px] text-center">
              {quantity}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setQuantity(quantity + 1);
              }}
              className="w-6 h-6 rounded-full bg-gray-800 text-white flex items-center justify-center hover:bg-amber-500 transition-colors"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-amber-400 font-medium mb-1 uppercase tracking-wide flex items-center gap-1">
          <Shield className="w-3 h-3" />
          {product.category || product.metal_type || "Jewelry"}
        </p>
        <h3 className="font-heading font-semibold text-gray-200 text-lg mb-2 group-hover:text-amber-400 transition-colors line-clamp-1">
          {product.name}
        </h3>

        {/* Rating Row */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-amber-500 text-amber-500" />
            ))}
          </div>
          <span className="text-xs text-gray-500">(128)</span>
          <span className="text-xs text-emerald-500 flex items-center gap-1">
            <div className="w-1 h-1 bg-emerald-500 rounded-full"></div>
            In Stock
          </span>
        </div>

        {/* Price and Link */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xl font-bold gold-text">
              ₹{product.price.toLocaleString()}
            </div>
            <div className="text-xs text-gray-500 line-through">
              ₹{Math.floor(product.price * 1.15).toLocaleString()}
            </div>
          </div>
          <Link
            to={getProductLink()}
            className="text-amber-400 text-sm font-medium hover:underline flex items-center gap-1"
          >
            View Details
            <span className="group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
        </div>

        {/* Trending Rank - Small indicator */}
        {isTrendingProduct && product.rank && (
          <div className="mt-2 pt-2 border-t border-gray-800 text-xs text-orange-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            <span>#{product.rank} Trending</span>
            {product.total_quantity_sold > 0 && (
              <span className="text-gray-500 ml-2">
                • {product.total_quantity_sold} sold
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;