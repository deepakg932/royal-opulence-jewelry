import React, { useEffect } from "react";
import { X, ShoppingBag, Heart } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import { formatPrice } from "../../utils/helpers";
import { Link } from "react-router-dom";

const QuickViewModal = ({ product, isOpen, onClose }) => {
  const { addToCart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  useEffect(() => {
    if (isOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-cardBg rounded-xl gold-border max-w-3xl w-full mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end p-2">
          <button
            onClick={onClose}
            className="text-textLight hover:text-secondary"
          >
            <X size={24} />
          </button>
        </div>
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 p-4">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-80 object-cover rounded-lg"
            />
          </div>
          <div className="md:w-1/2 p-4">
            <h2 className="text-2xl font-heading gold-text">{product.name}</h2>
            <p className="text-textLight/70 mt-2">{product.description}</p>
            <div className="mt-4 text-2xl font-bold text-secondary">
              {formatPrice(product.price)}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => {
                  addToCart(product);
                  onClose();
                }}
                className="flex-1 bg-secondary text-background py-2 rounded-full hover:bg-secondary/80 transition flex items-center justify-center gap-2"
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>
              <button
                onClick={() => {
                  addToWishlist(product);
                  onClose();
                }}
                className="border border-secondary text-secondary px-4 py-2 rounded-full hover:bg-secondary/20 transition"
              >
                <Heart size={18} />
              </button>
            </div>
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="block text-center mt-4 text-secondary/80 hover:text-secondary underline"
            >
              View Full Details →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
