import React from "react";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/helpers";
import { X, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import CartItem from "./CartItem";

const CartDrawer = () => {
  const { cart, totalPrice, isDrawerOpen, setIsDrawerOpen } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50"
      onClick={() => setIsDrawerOpen(false)}
    >
      <div
        className="absolute right-0 top-0 h-full w-full max-w-md bg-cardBg shadow-xl border-l border-secondary/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center p-4 border-b border-secondary/30">
          <h2 className="text-xl font-heading gold-text flex items-center gap-2">
            <ShoppingBag size={20} /> Cart
          </h2>
          <button onClick={() => setIsDrawerOpen(false)}>
            <X className="text-textLight" />
          </button>
        </div>
        <div
          className="flex-1 overflow-y-auto p-4 space-y-4"
          style={{ maxHeight: "calc(100vh - 160px)" }}
        >
          {cart.length === 0 ? (
            <p className="text-center text-textLight/70">Your cart is empty.</p>
          ) : (
            cart.map((item) => <CartItem key={item.id} item={item} />)
          )}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-secondary/30 p-4">
            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span className="text-secondary">{formatPrice(totalPrice)}</span>
            </div>
            <Link
              to="/cart"
              onClick={() => setIsDrawerOpen(false)}
              className="block text-center mt-4 gold-button"
            >
              View Cart
            </Link>
            <Link
              to="/enquiry"
              onClick={() => setIsDrawerOpen(false)}
              className="block text-center mt-2 gold-outline-button"
            >
              Enqury Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
