import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ShoppingBag, Heart, Menu, X, Search, User } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { useWishlist } from "../../context/WishlistContext";
import CartDrawer from "../cart/CartDrawer";
import { apiService } from "../../services/api";

const Header = () => {
  const { totalItems, setIsDrawerOpen } = useCart();
  const { wishlist } = useWishlist();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [navLinks, setNavLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const loggedIn = localStorage.getItem("isLoggedIn") === "true";
    setIsLoggedIn(loggedIn);
  }, []);

  useEffect(() => {
    const fetchMenus = async () => {
      try {
        setLoading(true);
        const headerMenus = await apiService.getHeaderMenus();

        // Transform API menu data to match your component's structure
        const formattedMenus = headerMenus.map((menu) => ({
          name: menu.name,
          path: `/${menu.name.toLowerCase().replace(/\s+/g, "-")}`, // Convert "About Us" to "/about-us"
          id: menu.id,
          originalName: menu.name,
        }));

        setNavLinks(formattedMenus);
      } catch (error) {
        console.error("Error fetching header menus:", error);
        // Fallback to default menus if API fails
        setNavLinks([
          { name: "Home", path: "/" },
          { name: "Shop", path: "/shop" },
          { name: "About", path: "/about" },
          { name: "Contact", path: "/contact" },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  // Function to generate dynamic path based on menu name
  const getMenuPath = (menuName) => {
    const pathMap = {
      Home: "/",
      Shop: "/shop",
      "About Us": "/about",
      "Contact Us": "/contact",
    };

    // Check if there's a specific mapping, otherwise generate slug
    if (pathMap[menuName]) {
      return pathMap[menuName];
    }

    // Generate slug from menu name
    return `/${menuName.toLowerCase().replace(/\s+/g, "-")}`;
  };

  if (loading) {
    return (
      <>
        <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-secondary/30">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="text-2xl md:text-3xl font-heading font-bold gold-text tracking-wide">
              Royal<span className="text-textLight">Opulence</span>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-5 h-5 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-5 h-5 bg-gray-200 rounded animate-pulse"></div>
              <div className="w-5 h-5 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
        </header>
        <CartDrawer />
      </>
    );
  }

  return (
    <>
      <header className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-md border-b border-secondary/30">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link
            to="/"
            className="text-2xl md:text-3xl font-heading font-bold gold-text tracking-wide"
          >
            Royal<span className="text-textLight">Opulence</span>
          </Link>

          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.id || link.path}
                to={getMenuPath(link.name)}
                className="font-body text-lg hover:text-secondary transition duration-300"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button className="text-textLight hover:text-secondary transition">
              <Search size={20} />
            </button>
            <Link
              to="/wishlist"
              className="relative text-textLight hover:text-secondary transition"
            >
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-background text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {isLoggedIn ? (
              <Link
                to="/profile"
                className="relative text-textLight hover:text-secondary transition"
              >
                <User size={20} />
              </Link>
            ) : (
              <Link
                to="/login"
                className="relative text-textLight hover:text-secondary transition"
              >
                <User size={20} />
              </Link>
            )}
            {/* <button
              onClick={() => setIsDrawerOpen(true)}
              className="relative text-textLight hover:text-secondary transition"
            >
              <ShoppingBag size={20} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-secondary text-background text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button> */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-textLight"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-cardBg border-t border-secondary/30 py-4 px-4 flex flex-col space-y-3">
            {navLinks.map((link) => (
              <Link
                key={link.id || link.path}
                to={getMenuPath(link.name)}
                onClick={() => setMobileMenuOpen(false)}
                className="font-body text-lg hover:text-secondary"
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </header>
      <CartDrawer />
    </>
  );
};

export default Header;
