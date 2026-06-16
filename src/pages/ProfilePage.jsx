import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Package,
  Heart,
  Settings,
  LogOut,
  Edit2,
  Save,
  X,
  Camera,
  Clock,
  Truck,
  CheckCircle,
  AlertCircle,
  Shield,
  Gift,
  Bell,
  Lock,
} from "lucide-react";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import toast from "react-hot-toast";

const ProfilePage = () => {
  const navigate = useNavigate();
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  
  // User State
  const [user, setUser] = useState({
    id: 1,
    name: "Raj Malhotra",
    email: "raj.malhotra@example.com",
    phone: "+91 98765 43210",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop",
    joinDate: "January 2024",
    isVerified: true,
  });

  const [addresses, setAddresses] = useState([
    {
      id: 1,
      type: "Home",
      name: "Raj Malhotra",
      street: "42, Royal Enclave, Civil Lines",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302006",
      phone: "+91 98765 43210",
      isDefault: true,
    },
    {
      id: 2,
      type: "Office",
      name: "Raj Malhotra",
      street: "15th Floor, Opulence Tower, MI Road",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302001",
      phone: "+91 98765 43210",
      isDefault: false,
    },
  ]);

  const [orders, setOrders] = useState([
    {
      id: "RO-2024-001",
      date: "2024-03-15",
      total: 45500,
      status: "delivered",
      items: 2,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=100&h=100&fit=crop",
      tracking: "DEL123456789",
    },
    {
      id: "RO-2024-002",
      date: "2024-03-10",
      total: 128500,
      status: "shipped",
      items: 1,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=100&h=100&fit=crop",
      tracking: "DEL987654321",
    },
    {
      id: "RO-2024-003",
      date: "2024-03-05",
      total: 28750,
      status: "processing",
      items: 3,
      image: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?w=100&h=100&fit=crop",
      tracking: null,
    },
  ]);

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone,
  });
  const [activeTab, setActiveTab] = useState("overview");
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [newAddress, setNewAddress] = useState({
    type: "Home",
    name: "",
    street: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  const handleEditProfile = () => {
    if (isEditing) {
      setUser({ ...user, ...editForm });
      toast.success("Profile updated successfully!");
    }
    setIsEditing(!isEditing);
  };

  const handleCancelEdit = () => {
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
    });
    setIsEditing(false);
  };

  const handleAddAddress = () => {
    if (!newAddress.street || !newAddress.city || !newAddress.pincode) {
      toast.error("Please fill all required fields");
      return;
    }
    
    const address = {
      id: addresses.length + 1,
      ...newAddress,
      isDefault: addresses.length === 0,
    };
    
    setAddresses([...addresses, address]);
    setShowAddAddress(false);
    setNewAddress({
      type: "Home",
      name: "",
      street: "",
      city: "",
      state: "",
      pincode: "",
      phone: "",
    });
    toast.success("Address added successfully!");
  };

  const setDefaultAddress = (id) => {
    setAddresses(addresses.map(addr => ({
      ...addr,
      isDefault: addr.id === id
    })));
    toast.success("Default address updated!");
  };

  const deleteAddress = (id) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
    toast.success("Address removed!");
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'delivered':
        return <CheckCircle className="w-5 h-5 text-emerald-500" />;
      case 'shipped':
        return <Truck className="w-5 h-5 text-blue-500" />;
      case 'processing':
        return <Clock className="w-5 h-5 text-amber-500" />;
      default:
        return <AlertCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'shipped':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'processing':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      default:
        return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const handleLogout = () => {
    toast.success("Logged out successfully!");
    navigate("/");
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: User },
    { id: "orders", label: "Orders", icon: Package, count: orders.length },
    { id: "wishlist", label: "Wishlist", icon: Heart, count: wishlist.length },
    { id: "addresses", label: "Addresses", icon: MapPin, count: addresses.length },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-heading font-bold gold-text">
            My Account
          </h1>
          <p className="text-textLight/70 mt-2">
            Manage your profile, orders, and preferences
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 overflow-hidden sticky top-24">
              {/* Profile Summary */}
              <div className="p-6 text-center border-b border-secondary/30">
                <div className="relative inline-block">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-secondary shadow-lg"
                  />
                  <button className="absolute bottom-0 right-0 p-1.5 bg-secondary rounded-full text-background hover:bg-secondary/80 transition-colors">
                    <Camera className="w-3 h-3" />
                  </button>
                </div>
                <h2 className="text-xl font-semibold text-textLight mt-4">
                  {user.name}
                </h2>
                <p className="text-sm text-textLight/50 mt-1">
                  Member since {user.joinDate}
                </p>
                {user.isVerified && (
                  <div className="inline-flex items-center gap-1 mt-2 px-2 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30">
                    <Shield className="w-3 h-3 text-emerald-400" />
                    <span className="text-xs text-emerald-400">Verified Member</span>
                  </div>
                )}
              </div>

              {/* Navigation Tabs */}
              <nav className="p-4">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 mb-1 ${
                        activeTab === tab.id
                          ? "bg-secondary/20 text-secondary border border-secondary/30"
                          : "text-textLight/70 hover:bg-cardBg hover:text-textLight"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5" />
                        <span className="font-medium">{tab.label}</span>
                      </div>
                      {tab.count !== undefined && tab.count > 0 && (
                        <span className={`text-xs px-2 py-0.5 rounded-full ${
                          activeTab === tab.id
                            ? "bg-secondary text-background"
                            : "bg-secondary/20 text-secondary"
                        }`}>
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 transition-all duration-300 mt-4 border border-red-500/20"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Overview Tab */}
            {activeTab === "overview" && (
              <div className="space-y-6">
                {/* Profile Card */}
                <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6">
                  <div className="flex justify-between items-start mb-6">
                    <h3 className="text-xl font-semibold text-textLight">
                      Profile Information
                    </h3>
                    {!isEditing ? (
                      <button
                        onClick={() => setIsEditing(true)}
                        className="flex items-center gap-2 px-3 py-1.5 text-secondary hover:bg-secondary/10 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                        <span className="text-sm">Edit</span>
                      </button>
                    ) : (
                      <div className="flex gap-2">
                        <button
                          onClick={handleEditProfile}
                          className="flex items-center gap-2 px-3 py-1.5 bg-secondary text-background rounded-lg hover:bg-secondary/80 transition-colors"
                        >
                          <Save className="w-4 h-4" />
                          <span className="text-sm">Save</span>
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="flex items-center gap-2 px-3 py-1.5 text-textLight/70 hover:bg-cardBg rounded-lg transition-colors"
                        >
                          <X className="w-4 h-4" />
                          <span className="text-sm">Cancel</span>
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-background/50 rounded-xl border border-secondary/20">
                      <User className="w-5 h-5 text-secondary" />
                      <div className="flex-1">
                        <p className="text-sm text-textLight/50">Full Name</p>
                        {isEditing ? (
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            className="mt-1 w-full px-3 py-1.5 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight"
                          />
                        ) : (
                          <p className="text-textLight font-medium">{user.name}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-background/50 rounded-xl border border-secondary/20">
                      <Mail className="w-5 h-5 text-secondary" />
                      <div className="flex-1">
                        <p className="text-sm text-textLight/50">Email Address</p>
                        {isEditing ? (
                          <input
                            type="email"
                            value={editForm.email}
                            onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                            className="mt-1 w-full px-3 py-1.5 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight"
                          />
                        ) : (
                          <p className="text-textLight">{user.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 p-3 bg-background/50 rounded-xl border border-secondary/20">
                      <Phone className="w-5 h-5 text-secondary" />
                      <div className="flex-1">
                        <p className="text-sm text-textLight/50">Phone Number</p>
                        {isEditing ? (
                          <input
                            type="tel"
                            value={editForm.phone}
                            onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                            className="mt-1 w-full px-3 py-1.5 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight"
                          />
                        ) : (
                          <p className="text-textLight">{user.phone}</p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-gradient-to-r from-secondary/20 to-secondary/10 rounded-2xl p-6 border border-secondary/30">
                    <Package className="w-8 h-8 text-secondary mb-3" />
                    <p className="text-2xl font-bold text-textLight">{orders.length}</p>
                    <p className="text-sm text-textLight/70">Total Orders</p>
                  </div>
                  <div className="bg-gradient-to-r from-secondary/20 to-secondary/10 rounded-2xl p-6 border border-secondary/30">
                    <Heart className="w-8 h-8 text-secondary mb-3" />
                    <p className="text-2xl font-bold text-textLight">{wishlist.length}</p>
                    <p className="text-sm text-textLight/70">Wishlist Items</p>
                  </div>
                  <div className="bg-gradient-to-r from-secondary/20 to-secondary/10 rounded-2xl p-6 border border-secondary/30">
                    <Gift className="w-8 h-8 text-secondary mb-3" />
                    <p className="text-2xl font-bold text-textLight">5</p>
                    <p className="text-sm text-textLight/70">Reward Points</p>
                  </div>
                </div>
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === "orders" && (
              <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6">
                <h3 className="text-xl font-semibold text-textLight mb-6">
                  My Orders
                </h3>
                
                {orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-textLight/30 mx-auto mb-4" />
                    <p className="text-textLight/50">No orders yet</p>
                    <Link
                      to="/shop"
                      className="inline-block mt-4 px-6 py-2 bg-secondary text-background rounded-lg hover:bg-secondary/80 transition-colors"
                    >
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-secondary/30 rounded-xl p-4 hover:shadow-lg transition-shadow bg-background/30"
                      >
                        <div className="flex flex-wrap gap-4">
                          <img
                            src={order.image}
                            alt={order.id}
                            className="w-20 h-20 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <div className="flex flex-wrap justify-between items-start gap-2">
                              <div>
                                <p className="font-semibold text-textLight">
                                  Order #{order.id}
                                </p>
                                <p className="text-sm text-textLight/50">
                                  {new Date(order.date).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                  })}
                                </p>
                                <p className="text-sm mt-1 text-textLight/70">{order.items} items</p>
                              </div>
                              <div className="text-right">
                                <div className="flex items-center gap-2">
                                  {getStatusIcon(order.status)}
                                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(order.status)}`}>
                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                  </span>
                                </div>
                                <p className="text-xl font-bold text-secondary mt-2">
                                  ₹{order.total.toLocaleString()}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex flex-wrap gap-3 mt-4">
                              <button className="text-sm text-secondary hover:text-secondary/80 font-medium">
                                View Details
                              </button>
                              {order.tracking && (
                                <button className="text-sm text-textLight/50 hover:text-textLight">
                                  Track Order
                                </button>
                              )}
                              <button className="text-sm text-textLight/50 hover:text-textLight">
                                Download Invoice
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === "wishlist" && (
              <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6">
                <h3 className="text-xl font-semibold text-textLight mb-6">
                  My Wishlist
                </h3>
                
                {wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-textLight/30 mx-auto mb-4" />
                    <p className="text-textLight/50">Your wishlist is empty</p>
                    <Link
                      to="/shop"
                      className="inline-block mt-4 px-6 py-2 bg-secondary text-background rounded-lg hover:bg-secondary/80 transition-colors"
                    >
                      Explore Products
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {wishlist.map((item) => (
                      <div
                        key={item.id}
                        className="flex gap-4 border border-secondary/30 rounded-xl p-4 hover:shadow-lg transition-shadow bg-background/30"
                      >
                        <img
                          src={item.imageUrl || item.image}
                          alt={item.name}
                          className="w-20 h-20 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h4 className="font-semibold text-textLight">
                            {item.name}
                          </h4>
                          <p className="text-secondary font-bold mt-1">
                            ₹{item.price?.toLocaleString()}
                          </p>
                          <div className="flex gap-3 mt-3">
                            <button className="px-4 py-1.5 bg-secondary text-background rounded-lg text-sm hover:bg-secondary/80 transition-colors">
                              Add to Cart
                            </button>
                            <button className="px-4 py-1.5 border border-secondary/30 rounded-lg text-sm text-textLight/70 hover:border-secondary hover:text-secondary transition-colors">
                              Remove
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === "addresses" && (
              <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-semibold text-textLight">
                    Saved Addresses
                  </h3>
                  <button
                    onClick={() => setShowAddAddress(true)}
                    className="px-4 py-2 bg-secondary text-background rounded-lg hover:bg-secondary/80 transition-colors text-sm"
                  >
                    + Add New Address
                  </button>
                </div>

                <div className="grid gap-4">
                  {addresses.map((address) => (
                    <div
                      key={address.id}
                      className={`border rounded-xl p-4 ${
                        address.isDefault
                          ? "border-secondary bg-secondary/5"
                          : "border-secondary/30 bg-background/30"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold text-textLight">
                              {address.type}
                            </span>
                            {address.isDefault && (
                              <span className="text-xs px-2 py-0.5 bg-secondary/20 text-secondary rounded-full border border-secondary/30">
                                Default
                              </span>
                            )}
                          </div>
                          <p className="text-textLight/80">{address.name}</p>
                          <p className="text-textLight/60 text-sm mt-1">
                            {address.street}, {address.city}, {address.state} - {address.pincode}
                          </p>
                          <p className="text-textLight/60 text-sm mt-1">
                            Phone: {address.phone}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          {!address.isDefault && (
                            <button
                              onClick={() => setDefaultAddress(address.id)}
                              className="text-sm text-secondary hover:text-secondary/80"
                            >
                              Set Default
                            </button>
                          )}
                          <button
                            onClick={() => deleteAddress(address.id)}
                            className="text-sm text-red-400 hover:text-red-500"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add Address Modal */}
                {showAddAddress && (
                  <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-cardBg rounded-2xl border border-secondary/30 max-w-md w-full p-6">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-xl font-semibold text-textLight">
                          Add New Address
                        </h3>
                        <button
                          onClick={() => setShowAddAddress(false)}
                          className="text-textLight/50 hover:text-textLight"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>
                      
                      <div className="space-y-3">
                        <select
                          value={newAddress.type}
                          onChange={(e) => setNewAddress({ ...newAddress, type: e.target.value })}
                          className="w-full px-3 py-2 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight"
                        >
                          <option value="Home">Home</option>
                          <option value="Office">Office</option>
                          <option value="Other">Other</option>
                        </select>
                        
                        <input
                          type="text"
                          placeholder="Full Name"
                          value={newAddress.name}
                          onChange={(e) => setNewAddress({ ...newAddress, name: e.target.value })}
                          className="w-full px-3 py-2 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight placeholder:text-textLight/40"
                        />
                        
                        <input
                          type="text"
                          placeholder="Street Address"
                          value={newAddress.street}
                          onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })}
                          className="w-full px-3 py-2 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight placeholder:text-textLight/40"
                        />
                        
                        <input
                          type="text"
                          placeholder="City"
                          value={newAddress.city}
                          onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
                          className="w-full px-3 py-2 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight placeholder:text-textLight/40"
                        />
                        
                        <input
                          type="text"
                          placeholder="State"
                          value={newAddress.state}
                          onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })}
                          className="w-full px-3 py-2 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight placeholder:text-textLight/40"
                        />
                        
                        <input
                          type="text"
                          placeholder="Pincode"
                          value={newAddress.pincode}
                          onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })}
                          className="w-full px-3 py-2 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight placeholder:text-textLight/40"
                        />
                        
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={newAddress.phone}
                          onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })}
                          className="w-full px-3 py-2 bg-background border border-secondary/30 rounded-lg focus:outline-none focus:border-secondary text-textLight placeholder:text-textLight/40"
                        />
                      </div>
                      
                      <div className="flex gap-3 mt-6">
                        <button
                          onClick={handleAddAddress}
                          className="flex-1 px-4 py-2 bg-secondary text-background rounded-lg hover:bg-secondary/80 transition-colors"
                        >
                          Save Address
                        </button>
                        <button
                          onClick={() => setShowAddAddress(false)}
                          className="flex-1 px-4 py-2 border border-secondary/30 rounded-lg text-textLight/70 hover:bg-cardBg transition-colors"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="space-y-6">
                {/* Notification Preferences */}
                <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6">
                  <h3 className="text-xl font-semibold text-textLight mb-4">
                    Notification Preferences
                  </h3>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Bell className="w-5 h-5 text-secondary" />
                        <span className="text-textLight/80">Order Updates</span>
                      </div>
                      <div className="relative">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-background border border-secondary/30 rounded-full peer peer-checked:bg-secondary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-textLight after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                      </div>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-3">
                        <Gift className="w-5 h-5 text-secondary" />
                        <span className="text-textLight/80">Promotions & Offers</span>
                      </div>
                      <div className="relative">
                        <input type="checkbox" className="sr-only peer" defaultChecked />
                        <div className="w-11 h-6 bg-background border border-secondary/30 rounded-full peer peer-checked:bg-secondary peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-textLight after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Security Settings */}
                <div className="bg-cardBg/50 backdrop-blur-sm rounded-2xl border border-secondary/30 p-6">
                  <h3 className="text-xl font-semibold text-textLight mb-4">
                    Security
                  </h3>
                  <button className="flex items-center gap-3 px-4 py-2 border border-secondary/30 rounded-lg hover:border-secondary transition-colors bg-background/30">
                    <Lock className="w-4 h-4 text-secondary" />
                    <span className="text-textLight/80">Change Password</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;