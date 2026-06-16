import React, { useState, useEffect } from 'react';
import { Crown } from 'lucide-react';
import { apiService } from '../services/api';

const AboutPage = () => {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutPage = async () => {
      try {
        setLoading(true);
        // Fetch page by slug "about-us"
        const page = await apiService.getPageBySlug('about-us');
        console.log("About page data:", page);
        
        if (page && page.success === false) {
          setPageData(null);
        } else {
          setPageData(page);
        }
      } catch (error) {
        console.error("Error fetching about page:", error);
        setPageData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutPage();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 pt-24 pb-16">
        {/* Header Skeleton */}
        <div className="text-center">
          <div className="w-12 h-12 bg-gray-800 rounded-full mx-auto mb-4 animate-pulse"></div>
          <div className="h-10 w-48 bg-gray-800 rounded-lg mx-auto mb-4 animate-pulse"></div>
          <div className="h-20 max-w-2xl mx-auto bg-gray-800 rounded-lg animate-pulse"></div>
        </div>
        
        {/* Grid Skeleton */}
        <div className="grid md:grid-cols-2 gap-12 mt-16">
          <div className="bg-gray-900/50 p-6 rounded-xl">
            <div className="h-8 w-40 bg-gray-800 rounded mb-4 animate-pulse"></div>
            <div className="h-24 w-full bg-gray-800 rounded animate-pulse"></div>
          </div>
          <div className="bg-gray-900/50 p-6 rounded-xl">
            <div className="h-8 w-40 bg-gray-800 rounded mb-4 animate-pulse"></div>
            <div className="h-24 w-full bg-gray-800 rounded animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!pageData) {
    return (
      <div className="container mx-auto px-4 pt-32 pb-16 text-center">
        <div className="max-w-md mx-auto">
          <div className="text-6xl mb-4">📄</div>
          <h2 className="text-2xl font-heading text-amber-400 mb-2">Page Not Found</h2>
          <p className="text-gray-400 mb-6">
            The about page content could not be loaded.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pt-24 pb-16">
      {/* Hero Section */}
      <div className="text-center">
        <Crown className="text-amber-500 mx-auto mb-4" size={48} />
        <h1 className="text-4xl md:text-5xl font-heading bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
          {pageData.title || "About Us"}
        </h1>
        
        {/* Description/Content */}
        {pageData.content && (
          <div className="max-w-3xl mx-auto mt-6">
            <p className="text-gray-300 text-lg leading-relaxed">
              {pageData.content}
            </p>
          </div>
        )}
      </div>

      {/* Additional Info Sections - You can customize these or make them dynamic from API */}
      <div className="grid md:grid-cols-2 gap-8 mt-16">
        {/* Craftsmanship Section */}
        <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-amber-500/30 transition-all duration-300">
          <h2 className="text-2xl font-heading bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-3">
            Our Craftsmanship
          </h2>
          <p className="text-gray-400 leading-relaxed">
            Every jewel is handcrafted by master artisans using age-old techniques passed down through generations. 
            We source only the finest materials to create timeless pieces that celebrate your unique story.
          </p>
        </div>

        {/* Sustainable Luxury Section */}
        <div className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl border border-gray-800 hover:border-amber-500/30 transition-all duration-300">
          <h2 className="text-2xl font-heading bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-3">
            Sustainable Luxury
          </h2>
          <p className="text-gray-400 leading-relaxed">
            We are committed to ethical sourcing and sustainable practices, ensuring that your luxury comes 
            with a clear conscience. Every piece is crafted with respect for both people and planet.
          </p>
        </div>
      </div>

      {/* Optional: Add stats or additional content from API if available */}
      {pageData.meta_title && (
        <div className="mt-8 text-center text-sm text-gray-500">
          <meta name="description" content={pageData.meta_description} />
        </div>
      )}
    </div>
  );
};

export default AboutPage;