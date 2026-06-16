import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/helpers';
import { Trash2, ArrowLeft } from 'lucide-react';
import CartItem from '../components/cart/CartItem';

const CartPage = () => {
  const { cart, totalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-16 text-center">
        <h1 className="text-3xl font-heading gold-text">Your Cart is Empty</h1>
        <p className="text-textLight/70 mt-2">Add some royal pieces to your collection.</p>
        <Link to="/shop" className="inline-block mt-6 gold-button">Continue Shopping</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pt-24 pb-16">
      <h1 className="text-3xl font-heading gold-text mb-8">Shopping Cart</h1>
      <div className="flex flex-col lg:flex-row gap-8">
        <div className="lg:w-2/3 space-y-4">
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
          <button onClick={clearCart} className="text-red-400 flex items-center gap-1 text-sm mt-4">Clear Cart <Trash2 size={14} /></button>
        </div>
        <div className="lg:w-1/3 bg-cardBg p-6 rounded-xl gold-border h-fit">
          <h2 className="text-xl font-heading gold-text">Order Summary</h2>
          <div className="flex justify-between mt-4"><span>Subtotal</span><span>{formatPrice(totalPrice)}</span></div>
          <div className="flex justify-between mt-2"><span>Shipping</span><span>Free</span></div>
          <div className="border-t border-secondary/30 mt-4 pt-4 flex justify-between font-bold text-lg"><span>Total</span><span className="text-secondary">{formatPrice(totalPrice)}</span></div>
          <Link to="/enquiry" className="block text-center mt-6 gold-button">  Enquiry </Link>
          <Link to="/shop" className="block text-center mt-3 text-secondary/80 hover:text-secondary flex items-center justify-center gap-1"><ArrowLeft size={14} /> Continue Shopping</Link>
        </div>
      </div>
    </div>
  );
};

export default CartPage;