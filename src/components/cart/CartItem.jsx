import React from "react";
import { useCart } from "../../context/CartContext";
import { formatPrice } from "../../utils/helpers";
import { Trash2, Plus, Minus } from "lucide-react";

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex gap-4 bg-cardBg p-4 rounded-xl gold-border">
      <img
        src={item.image}
        alt={item.name}
        className="w-20 h-20 object-cover rounded"
      />
      <div className="flex-1">
        <h3 className="font-heading gold-text">{item.name}</h3>
        <p className="text-textLight/70 text-sm">{formatPrice(item.price)}</p>
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="border border-secondary/50 p-1 rounded"
          >
            <Minus size={12} />
          </button>
          <span className="text-textLight w-8 text-center">
            {item.quantity}
          </span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="border border-secondary/50 p-1 rounded"
          >
            <Plus size={12} />
          </button>
          <button
            onClick={() => removeFromCart(item.id)}
            className="ml-4 text-red-400"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      <div className="text-right">
        <span className="text-secondary font-bold">
          {formatPrice(item.price * item.quantity)}
        </span>
      </div>
    </div>
  );
};

export default CartItem;
