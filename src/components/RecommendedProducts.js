'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { formatPrice } from '../utils/price';
import { useCart } from '../context/CartContext';
import RatingStars from './RatingStars';

export default function RecommendedProducts({ currentProduct, relatedProducts }) {
  const { dispatch } = useCart();
  const [addingToCart, setAddingToCart] = useState({});

  // Simple recommendation algorithm
  const getRecommendedProducts = () => {
    return relatedProducts
      .filter(product => product.id !== currentProduct.id)
      .slice(0, 4);
  };

  const getCompleteTheLook = () => {
    // Get complementary items (different categories)
    return relatedProducts
      .filter(product => 
        product.id !== currentProduct.id && 
        product.category !== currentProduct.category
      )
      .slice(0, 3);
  };

  const handleQuickAdd = async (product) => {
    setAddingToCart(prev => ({ ...prev, [product.id]: true }));

    // Create cart item (assuming first available variant)
    const cartItem = {
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      skuId: `${product.id}-default`,
      name: product.name,
      image: product.image || product.images?.[0]?.url || product.images?.[0] || '/red-jordan/main-image.png',
      color: 'Default',
      size: 'One Size',
      price: product.price,
      quantity: 1
    };

    // Simulate API delay
    setTimeout(() => {
      dispatch({ type: 'ADD_ITEM', payload: cartItem });
      setAddingToCart(prev => ({ ...prev, [product.id]: false }));
    }, 500);
  };

  const ProductCard = ({ product, showQuickAdd = true }) => {
    const productUrl = `/product/${product.slug}`;
    
    return (
      <div className="group relative bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300">
        <Link href={productUrl} className="block">
          <div className="relative aspect-square bg-gray-100 rounded-t-xl overflow-hidden">
            <Image
              src={product.image || product.images?.[0]?.url || product.images?.[0] || '/red-jordan/main-image.png'}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            
            {product.originalPrice && (
              <div className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
                SALE
              </div>
            )}
          </div>
        </Link>

        {showQuickAdd && (
          <button
            onClick={(e) => {
              e.preventDefault();
              handleQuickAdd(product);
            }}
            disabled={addingToCart[product.id]}
            className="absolute bottom-3 left-3 right-3 bg-black/80 hover:bg-black text-white py-2 px-4 rounded-lg font-semibold opacity-0 group-hover:opacity-100 transition-all duration-200 transform translate-y-2 group-hover:translate-y-0"
          >
            {addingToCart[product.id] ? (
              <div className="flex items-center justify-center space-x-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Adding...</span>
              </div>
            ) : (
              'Quick Add'
            )}
          </button>
        )}
        
        <div className="p-4">
          <Link href={productUrl}>
            <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2 hover:text-red-600 transition-colors cursor-pointer">
              {product.name}
            </h3>
          </Link>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-gray-900">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
            {product.rating && (
              <RatingStars rating={product.rating} size="sm" />
            )}
          </div>
        </div>
      </div>
    );
  };

  const recommendedProducts = getRecommendedProducts();
  const completeTheLook = getCompleteTheLook();

  return (
    <div className="space-y-12">
      {/* You May Also Like */}
      {recommendedProducts.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">You May Also Like</h2>
            <button className="text-red-600 hover:text-red-700 font-semibold">
              View All
            </button>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Complete the Look */}
      {completeTheLook.length > 0 && (
        <section className="bg-gray-50 -mx-4 px-4 py-12 rounded-2xl">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Complete the Look</h2>
            <span className="text-sm text-gray-600">Mix & Match</span>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {completeTheLook.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <div className="inline-flex items-center space-x-4 bg-white p-4 rounded-lg shadow-sm">
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Bundle Price:</span>
                <span className="text-lg font-bold text-red-600">
                  {formatPrice(
                    completeTheLook.reduce((sum, product) => sum + product.price, 0) * 0.85
                  )}
                </span>
                <span className="text-sm text-gray-500 line-through">
                  {formatPrice(
                    completeTheLook.reduce((sum, product) => sum + product.price, 0)
                  )}
                </span>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors duration-200">
                Add Bundle to Cart
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recently Viewed</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {recommendedProducts.slice(0, 4).map((product) => (
            <ProductCard key={`recent-${product.id}`} product={product} showQuickAdd={false} />
          ))}
        </div>
      </section>
    </div>
  );
}
