'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Head from 'next/head';
import Link from 'next/link';
import Header from '../../../components/Header';
import CartDrawer from '../../../components/CartDrawer';
import Breadcrumbs from '../../../components/Breadcrumbs';
import ProductGallery from '../../../components/ProductGallery';
import ProductDetails from '../../../components/ProductDetails';
import ReviewList from '../../../components/ReviewList';
import RecommendedProducts from '../../../components/RecommendedProducts';
import { getAllProducts, getProductBySlug } from '../../../data/products';
import { mockReviews } from '../../../data/mockProduct';

export default function ProductPage() {
  const params = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentImages, setCurrentImages] = useState([]);

  useEffect(() => {
    if (params.slug) {
      const foundProduct = getProductBySlug(params.slug);
      setProduct(foundProduct);
      if (foundProduct) {
        setCurrentImages(foundProduct.images);
      }
      setLoading(false);
    }
  }, [params.slug]);

  const handleImageChange = (newImages) => {
    setCurrentImages(newImages.map(imgPath => ({
      id: imgPath,
      url: imgPath,
      alt: `${product.name} - Variant Image`,
      type: 'image'
    })));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <div className="loading-spinner"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white">
        <Header />
        <div className="pt-20 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
            <p className="text-gray-600 mb-8">The product you&apos;re looking for doesn&apos;t exist.</p>
            <Link href="/" className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    { label: product.category.charAt(0).toUpperCase() + product.category.slice(1), href: `/shop/${product.category}` },
    { label: product.name }
  ];

  // Generate structured data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.name,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": product.brand
    },
    "offers": {
      "@type": "Offer",
      "price": product.salePrice || product.originalPrice,
      "priceCurrency": product.currency,
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "JordanOnly"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviewCount
    },
    "image": product.images.map(img => img.url)
  };

  const relatedProducts = getAllProducts().filter(p => 
    p.id !== product.id && (p.category === product.category || p.brand === product.brand)
  ).slice(0, 4);

  return (
    <>
      <Head>
        <title>{product.name} - {product.subtitle} | JordanOnly</title>
        <meta name="description" content={product.description} />
        <meta property="og:title" content={`${product.name} - ${product.subtitle}`} />
        <meta property="og:description" content={product.description} />
        <meta property="og:image" content={product.images[0]?.url} />
        <meta property="og:type" content="product" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </Head>

      <div className="min-h-screen bg-white">
        <Header />
        <CartDrawer />
        
        <main className="pt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumbs */}
            <Breadcrumbs items={breadcrumbItems} />
            
            {/* Product Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
              {/* Product Gallery */}
              <div className="space-y-6">
                <ProductGallery 
                  images={currentImages.length > 0 ? currentImages : product.images} 
                  productName={product.name}
                />
              </div>
              
              {/* Product Details */}
              <div className="space-y-8">
                <ProductDetails product={product} onImageChange={handleImageChange} />
              </div>
            </div>
            
            {/* Product Information Tabs */}
            <div className="border-t border-gray-200 pt-16 mb-16">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="md:col-span-2">
                  <ReviewList 
                    reviews={mockReviews}
                    productRating={product.rating}
                    reviewCount={product.reviewCount}
                  />
                </div>
                
                <div className="space-y-8">
                  {/* Specifications */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Specifications</h3>
                    <dl className="space-y-2">
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Brand</dt>
                        <dd className="font-medium">{product.brand}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Category</dt>
                        <dd className="font-medium capitalize">{product.category}</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Material</dt>
                        <dd className="font-medium">Premium Leather</dd>
                      </div>
                      <div className="flex justify-between">
                        <dt className="text-gray-600">Origin</dt>
                        <dd className="font-medium">Vietnam</dd>
                      </div>
                    </dl>
                  </div>
                  
                  {/* Care Instructions */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-1900 mb-4">Care Instructions</h3>
                    <ul className="space-y-1 text-sm text-gray-600">
                      <li>• Clean with damp cloth</li>
                      <li>• Air dry at room temperature</li>
                      <li>• Store in dust bag when not in use</li>
                      <li>• Avoid direct sunlight</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Recommended Products */}
            <div className="border-t border-gray-200 pt-16">
              <RecommendedProducts 
                currentProduct={product}
                relatedProducts={relatedProducts}
              />
            </div>
          </div>
        </main>
        
        {/* Footer */}
        <footer className="bg-gray-900 text-white py-16 mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-600 to-red-700 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-xl">J</span>
                  </div>
                  <span className="text-2xl font-bold">JordanOnly</span>
                </div>
                <p className="text-gray-400">
                  Your premier destination for authentic Jordan products.
                </p>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Shop</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Shoes</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Caps</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">T-Shirts</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Support</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><a href="#" className="hover:text-white transition-colors">Size Guide</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Returns</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-4">Connect</h3>
                <div className="flex space-x-4">
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <span className="sr-only">Twitter</span>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </a>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    <span className="sr-only">Instagram</span>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.746-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" clipRule="evenodd" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
              <p>&copy; 2024 JordanOnly. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
