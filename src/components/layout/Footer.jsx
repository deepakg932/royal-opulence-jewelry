import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Crown, Mail, Phone, MapPin } from "lucide-react";
import { apiService } from "../../services/api";
import {FaInstagram,FaTwitter, FaYoutube, FaLinkedin, FaPinterest, FaFacebook } from "react-icons/fa";
const Footer = () => {
  const [footerMenus, setFooterMenus] = useState([]);
  const [socialLinks, setSocialLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [companyInfo, setCompanyInfo] = useState({
    name: "Royal Opulence",
    email: "",
    phone: "",
    address: ""
  });

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        setLoading(true);
        
        // Fetch footer menus
        const menus = await apiService.getFooterMenus();
        console.log("Footer menus:", menus);
        
        // Format menus for footer
        const formattedMenus = menus.map(menu => ({
          name: menu.name,
          path: `/${menu.name.toLowerCase().replace(/\s+/g, '-')}`,
          id: menu.id
        }));
        
        setFooterMenus(formattedMenus);
        
        // Fetch social links
        const socials = await apiService.getActiveSocialLinks();
        console.log("Social links:", socials);
        
        // Map social links with icons
        const formattedSocials = socials.map(social => ({
          ...social,
          icon: getSocialIcon(social.platform?.toLowerCase() || social.name?.toLowerCase())
        }));
        
        setSocialLinks(formattedSocials);
        
        // You can fetch company info from an API endpoint if available
        // For now, we'll use default or you can add a new API endpoint
        // const companyData = await apiService.getCompanyInfo();
        // setCompanyInfo(companyData);
        
      } catch (error) {
        console.error("Error fetching footer data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFooterData();
  }, []);

  // Helper function to get icon based on platform name
  const getSocialIcon = (platform) => {
    switch (platform) {
      case 'facebook':
        return FaFacebook;
      case 'instagram':
        return FaInstagram;
      case 'twitter':
        return FaTwitter;
      case 'youtube':
        return FaYoutube;
      case 'linkedin':
        return FaLinkedin;
      case 'pinterest':
        return FaPinterest;
      default:
        return null;
    }
  };

  // Helper function to get menu path
  const getMenuPath = (menuName) => {
    const pathMap = {
      "Home": "/",
      "Shop": "/shop",
      "About Us": "/about",
      "Contact Us": "/contact",
      "Terms and conditions": "/terms",
      "Privacy Policy": "/privacy"
    };
    
    if (pathMap[menuName]) {
      return pathMap[menuName];
    }
    
    return `/${menuName.toLowerCase().replace(/\s+/g, '-')}`;
  };

  if (loading) {
    return (
      <footer className="bg-gray-900/50 border-t border-gray-800 mt-20">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="space-y-4">
                <div className="h-8 w-32 bg-gray-800 rounded animate-pulse"></div>
                <div className="h-4 w-full bg-gray-800 rounded animate-pulse"></div>
                <div className="h-4 w-3/4 bg-gray-800 rounded animate-pulse"></div>
                <div className="h-4 w-1/2 bg-gray-800 rounded animate-pulse"></div>
              </div>
            ))}
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="bg-gray-900/50 border-t border-gray-800 mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Crown className="text-amber-500" size={28} />
              <span className="text-2xl font-heading font-bold bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                {companyInfo.name}
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Exquisite jewelry for the modern connoisseur, crafted with heritage
              and timeless elegance.
            </p>
          </div>

          {/* Quick Links - Dynamic from API */}
          <div>
            <h3 className="text-xl font-heading bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-4">
              Quick Links
            </h3>
            {footerMenus.length > 0 ? (
              <ul className="space-y-2">
                {footerMenus.map((menu) => (
                  <li key={menu.id}>
                    <Link
                      to={getMenuPath(menu.name)}
                      className="text-gray-400 hover:text-amber-400 transition text-sm"
                    >
                      {menu.name}
                    </Link>
                  </li>
                ))}
                {/* Add Wishlist as additional link */}
                <li>
                  <Link
                    to="/wishlist"
                    className="text-gray-400 hover:text-amber-400 transition text-sm"
                  >
                    Wishlist
                  </Link>
                </li>
              </ul>
            ) : (
              <ul className="space-y-2">
                <li><Link to="/shop" className="text-gray-400 hover:text-amber-400 transition text-sm">Shop</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-amber-400 transition text-sm">About Us</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-amber-400 transition text-sm">Contact</Link></li>
                <li><Link to="/wishlist" className="text-gray-400 hover:text-amber-400 transition text-sm">Wishlist</Link></li>
              </ul>
            )}
          </div>

          {/* Contact Info - Dynamic from API or config */}
          <div>
            <h3 className="text-xl font-heading bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              {companyInfo.email && (
                <li className="flex items-center gap-2">
                  <Mail size={16} className="text-amber-500 flex-shrink-0" />
                  <span>{companyInfo.email}</span>
                </li>
              )}
              {companyInfo.phone && (
                <li className="flex items-center gap-2">
                  <Phone size={16} className="text-amber-500 flex-shrink-0" />
                  <span>{companyInfo.phone}</span>
                </li>
              )}
              {companyInfo.address && (
                <li className="flex items-center gap-2">
                  <MapPin size={16} className="text-amber-500 flex-shrink-0" />
                  <span>{companyInfo.address}</span>
                </li>
              )}
              {/* Default fallback contact info */}
              {!companyInfo.email && !companyInfo.phone && (
                <>
                  <li className="flex items-center gap-2">
                    <Mail size={16} className="text-amber-500" />
                    <span>info@royalopulence.com</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Phone size={16} className="text-amber-500" />
                    <span>+91 11 4000 8000</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin size={16} className="text-amber-500" />
                    <span>Jaipur, India</span>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Social Links - Dynamic from API */}
          <div>
            <h3 className="text-xl font-heading bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-4">
              Follow Us
            </h3>
            {socialLinks.length > 0 ? (
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return Icon ? (
                    <a
                      key={social.id}
                      href={social.url || social.link_url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-amber-400 transition-all duration-300 hover:scale-110"
                      aria-label={social.platform || social.name}
                    >
                      <Icon size={20} />
                    </a>
                  ) : (
                    <a
                      key={social.id}
                      href={social.url || social.link_url || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-amber-400 transition-all duration-300 hover:scale-110 text-sm"
                    >
                      {(social.platform || social.name)}
                    </a>
                  );
                })}
              </div>
            ) : (
              <div className="flex gap-4">
                <a href="#" className="text-gray-400 hover:text-amber-400 transition">Instagram</a>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-amber-400 transition">Pinterest</a>
              </div>
            )}
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-sm">
          © {new Date().getFullYear()} {companyInfo.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;