import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/helpers";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const CheckoutPage = () => {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    pin: "",
    card: "",
  });
  const [placed, setPlaced] = useState(false);

  if (cart.length === 0) {
    navigate("/cart");
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setPlaced(true);
    toast.success("Order placed successfully!", { icon: "🎉" });
    clearCart();
    setTimeout(() => navigate("/"), 3000);
  };

  if (placed) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-16 text-center">
        <h1 className="text-3xl font-heading gold-text">Order Placed!</h1>
        <p className="mt-4">
          Thank you for shopping with Royal Opulence. A confirmation email has
          been sent.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pt-24 pb-16">
      <h1 className="text-3xl font-heading gold-text mb-8">Checkout</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full p-3 bg-cardBg border border-secondary/50 rounded-lg focus:outline-none focus:border-secondary"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            <input
              type="text"
              placeholder="Address"
              required
              className="w-full p-3 bg-cardBg border border-secondary/50 rounded-lg"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
            <input
              type="text"
              placeholder="City"
              required
              className="w-full p-3 bg-cardBg border border-secondary/50 rounded-lg"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
            />
            <input
              type="text"
              placeholder="Pin Code"
              required
              className="w-full p-3 bg-cardBg border border-secondary/50 rounded-lg"
              value={form.pin}
              onChange={(e) => setForm({ ...form, pin: e.target.value })}
            />
            <input
              type="text"
              placeholder="Card Number (demo)"
              required
              className="w-full p-3 bg-cardBg border border-secondary/50 rounded-lg"
              value={form.card}
              onChange={(e) => setForm({ ...form, card: e.target.value })}
            />
            <button type="submit" className="w-full gold-button">
              Place Order ({formatPrice(totalPrice)})
            </button>
          </form>
        </div>
        <div className="lg:w-1/3 bg-cardBg p-6 rounded-xl gold-border">
          <h2 className="font-heading gold-text">Your Order</h2>
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mt-2">
              <span>
                {item.name} x{item.quantity}
              </span>
              <span>{formatPrice(item.price * item.quantity)}</span>
            </div>
          ))}
          <div className="border-t border-secondary/30 mt-4 pt-4 font-bold">
            Total: {formatPrice(totalPrice)}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
