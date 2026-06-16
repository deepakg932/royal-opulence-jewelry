import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FileText, Shield, Scale, Clock, CreditCard, Truck, RotateCcw, AlertCircle } from 'lucide-react';
import { apiService } from '../services/api';

const TermsAndConditionsPage = () => {
  const [pageData, setPageData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTermsPage = async () => {
      try {
        setLoading(true);
        // Fetch page by slug "terms-and-consdition"
        const page = await apiService.getPageBySlug('term-and-condition');
        console.log("Terms page data:", page);
        
        if (page && page.success === false) {
          setPageData(null);
        } else {
          setPageData(page);
        }
      } catch (error) {
        console.error("Error fetching terms page:", error);
        setPageData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTermsPage();
  }, []);

  if (loading) {
    return (
      <div className="container mx-auto px-4 pt-24 pb-16">
        {/* Header Skeleton */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gray-800 rounded-full mx-auto mb-4 animate-pulse"></div>
          <div className="h-10 w-64 bg-gray-800 rounded-lg mx-auto mb-4 animate-pulse"></div>
          <div className="h-4 w-96 bg-gray-800 rounded-lg mx-auto animate-pulse"></div>
        </div>
        
        {/* Content Skeleton */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900/50 rounded-xl p-8">
            <div className="space-y-4">
              <div className="h-6 bg-gray-800 rounded w-3/4 animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded w-5/6 animate-pulse"></div>
              <div className="h-6 bg-gray-800 rounded w-2/3 animate-pulse mt-6"></div>
              <div className="h-4 bg-gray-800 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded w-full animate-pulse"></div>
              <div className="h-4 bg-gray-800 rounded w-4/5 animate-pulse"></div>
            </div>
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
            The terms and conditions page could not be loaded.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all"
          >
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 pt-24 pb-16">
      {/* Header Section */}
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-amber-500/20 to-yellow-500/20 rounded-full mb-4">
          <FileText className="w-8 h-8 text-amber-500" />
        </div>
        <h1 className="text-4xl md:text-5xl font-heading bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent mb-4">
          {pageData.title || "Terms and Conditions"}
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Please read these terms carefully before using our services
        </p>
        <div className="flex justify-center gap-2 mt-4">
          <div className="w-12 h-px bg-gradient-to-r from-transparent to-amber-400"></div>
          <div className="w-1 h-1 bg-amber-500 rounded-full"></div>
          <div className="w-12 h-px bg-gradient-to-l from-transparent to-amber-400"></div>
        </div>
      </div>

      {/* Last Updated */}
      <div className="text-center mb-8">
        <p className="text-sm text-gray-500 flex items-center justify-center gap-2">
          <Clock className="w-4 h-4" />
          Last Updated: {new Date(pageData.updated_at || pageData.created_at).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
          })}
        </p>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto">
        <div className="bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-800 overflow-hidden">
          {/* Content Section */}
          <div className="p-6 md:p-8">
            {pageData.content && (
              <div className="prose prose-invert prose-amber max-w-none">
                <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                  {pageData.content}
                </div>
              </div>
            )}

            {/* Additional Terms Sections - Static but can be made dynamic */}
            <div className="mt-8 space-y-6">
              <div className="border-t border-gray-800 pt-6">
                <h2 className="text-xl font-heading text-amber-400 mb-3 flex items-center gap-2">
                  <Shield className="w-5 h-5" />
                  Intellectual Property
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  All content on this website, including but not limited to text, graphics, logos, images, and software, 
                  is the property of Royal Opulence and is protected by international copyright laws.
                </p>
              </div>

              <div className="border-t border-gray-800 pt-6">
                <h2 className="text-xl font-heading text-amber-400 mb-3 flex items-center gap-2">
                  <Scale className="w-5 h-5" />
                  Limitation of Liability
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Royal Opulence shall not be liable for any indirect, incidental, special, consequential, or punitive damages, 
                  including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                </p>
              </div>

              <div className="border-t border-gray-800 pt-6">
                <h2 className="text-xl font-heading text-amber-400 mb-3 flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Payment Terms
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  All payments must be made in full at the time of purchase. We accept major credit cards, debit cards, 
                  and bank transfers. Prices are subject to change without notice.
                </p>
              </div>

              <div className="border-t border-gray-800 pt-6">
                <h2 className="text-xl font-heading text-amber-400 mb-3 flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  Shipping & Delivery
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Shipping timelines are estimates and may vary. We are not responsible for delays caused by customs, 
                  weather, or other unforeseen circumstances. Insurance is included on all shipments.
                </p>
              </div>

              <div className="border-t border-gray-800 pt-6">
                <h2 className="text-xl font-heading text-amber-400 mb-3 flex items-center gap-2">
                  <RotateCcw className="w-5 h-5" />
                  Returns & Refunds
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed">
                  Returns are accepted within 30 days of delivery. Items must be in original condition with all tags attached. 
                  Custom-made pieces are not eligible for return unless defective.
                </p>
              </div>
            </div>

            {/* Contact Information */}
            <div className="mt-8 p-4 bg-amber-500/10 rounded-lg border border-amber-500/20">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-amber-400 font-semibold mb-1">Questions About Terms?</h3>
                  <p className="text-gray-400 text-sm">
                    If you have any questions about these Terms and Conditions, please contact us at:
                    <br />
                    <a href="mailto:legal@royalopulence.com" className="text-amber-400 hover:underline">
                      legal@royalopulence.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Acceptance Banner */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            By using our website, you acknowledge that you have read and understood these Terms and Conditions.
          </p>
        </div>
      </div>

      <style>{`
        .prose {
          color: #d1d5db;
        }
        .prose p {
          margin-bottom: 1rem;
          line-height: 1.6;
        }
        .prose h2 {
          font-size: 1.5rem;
          margin-top: 1.5rem;
          margin-bottom: 1rem;
          color: #fbbf24;
        }
        .prose h3 {
          font-size: 1.25rem;
          margin-top: 1.25rem;
          margin-bottom: 0.75rem;
          color: #fcd34d;
        }
        .prose ul, .prose ol {
          margin-left: 1.5rem;
          margin-bottom: 1rem;
        }
        .prose li {
          margin-bottom: 0.25rem;
        }
        .prose a {
          color: #fbbf24;
          text-decoration: underline;
        }
        .prose a:hover {
          color: #f59e0b;
        }
      `}</style>
    </div>
  );
};

export default TermsAndConditionsPage;