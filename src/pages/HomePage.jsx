import React from "react";
import Hero from "../components/home/Hero";
import CategoryShowcase from "../components/home/CategoryShowcase";
import BestSellers from "../components/home/BestSellers";
import TrendingSection from "../components/home/TrendingSection";
import NewArrivals from "../components/home/NewArrivals";
import Offer from "../components/home/Offer";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";
import TrustBadges from "../components/home/TrustBadges";

const HomePage = () => {
  return (
    <main>
      <Hero />
      <CategoryShowcase />
      <BestSellers />
      <TrendingSection /> {/* New Trending Section */}
      <NewArrivals />
      <Offer />
      <Testimonials />
      <Newsletter />
      <TrustBadges />
    </main>
  );
};

export default HomePage;