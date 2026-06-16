import React from 'react';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/common/ProductCard';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const WishlistPage = () => {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-16 text-center">
        <Heart className="text-secondary mx-auto mb-4" size={48} />
        <h1 className="text-3xl font-heading gold-text">Your Wishlist is Empty</h1>
        <p className="mt-2">Save your favorite pieces here.</p>
        <Link to="/shop" className="inline-block mt-6 gold-button">Explore Jewelry</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pt-24 pb-16">
      <h1 className="text-3xl font-heading gold-text mb-8">My Wishlist</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {wishlist.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;