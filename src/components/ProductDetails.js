'use client';

import { useState, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { formatPrice, calculateSavings } from '../utils/price';
import { findSku } from '../utils/sku';
import RatingStars from './RatingStars';
import VariantSelector from './VariantSelector';
import QuantityField from './QuantityField';
import SizeGuideModal from './SizeGuideModal';

export default function ProductDetails({ product, onImageChange }) {
  const { dispatch } = useCart();
  const [selectedColor, setSelectedColor] = useState(product.variants.colors[0]?.id);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isAddingToCart, setIsAddingToCart] = useState(false);
  const addToCartButtonRef = useRef(null);

  const handleColorChange = (colorId) => {
    setSelectedColor(colorId);
    const color = product.variants.colors.find(c => c.id === colorId);
    if (onImageChange && color?.images) {
      onImageChange(color.images);
    }
  };

  const selectedSku = findSku(product.skus, selectedColor, selectedSize);
  const isInStock = selectedSku && selectedSku.stock > 0;
  const canAddToCart = selectedColor && selectedSize && isInStock && quantity > 0;

  const savings = product.salePrice ? calculateSavings(product.originalPrice, product.salePrice) : null;
  const displayPrice = product.salePrice || product.originalPrice;

  const handleAddToCart = async () => {
    if (!canAddToCart) return;

    setIsAddingToCart(true);

    // Create cart item
    const cartItem = {
      id: `${selectedSku.id}-${Date.now()}`,
      productId: product.id,
      skuId: selectedSku.id,
      name: product.name,
      image: product.images[0]?.url || product.images[0] || '/red-jordan/main-image.png',
      color: product.variants.colors.find(c => c.id === selectedColor)?.name,
      size: product.variants.sizes.find(s => s.id === selectedSize)?.us,
      price: selectedSku.price,
      quantity: quantity
    };

    // Animate button
    if (addToCartButtonRef.current) {
      addToCartButtonRef.current.style.transform = 'scale(0.95)';
      setTimeout(() => {
        if (addToCartButtonRef.current) {
          addToCartButtonRef.current.style.transform = 'scale(1)';
        }
      }, 150);
    }

    // Add to cart after short delay for animation
    setTimeout(() => {
      dispatch({ type: 'ADD_ITEM', payload: cartItem });
      setIsAddingToCart(false);
    }, 300);
  };

  const handleNotifyMe = () => {
    // Placeholder for notify me functionality
    alert('We\'ll notify you when this item is back in stock!');
  };

  return (
    <div className="space-y-8">
      {/* Product Title & Rating */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
          {product.name}
        </h1>
        <p className="text-xl text-gray-600 mb-4">{product.subtitle}</p>
        
        <div className="flex items-center space-x-4">
          <RatingStars rating={product.rating} showValue />
          <button className="text-sm text-red-600 hover:text-red-700 underline">
            Read {product.reviewCount.toLocaleString()} reviews
          </button>
        </div>
      </div>

      {/* Price */}
      <div className="space-y-2">
        <div className="flex items-center space-x-3">
          <span className="text-3xl font-bold text-gray-900">
            {formatPrice(displayPrice, product.currency)}
          </span>
          {product.salePrice && (
            <>
              <span className="text-xl text-gray-500 line-through">
                {formatPrice(product.originalPrice, product.currency)}
              </span>
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-semibold">
                Save {savings.percentage}%
              </span>
            </>
          )}
        </div>
        {product.salePrice && (
          <p className="text-sm text-green-600 font-medium">
            You save {formatPrice(savings.amount, product.currency)}
          </p>
        )}
      </div>

      {/* Stock Status */}
      {selectedSku && (
        <div className="flex items-center space-x-2">
          <div className={`w-3 h-3 rounded-full ${isInStock ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className={`text-sm font-medium ${isInStock ? 'text-green-600' : 'text-red-600'}`}>
            {isInStock ? `${selectedSku.stock} in stock` : 'Out of stock'}
          </span>
        </div>
      )}

      {/* Variant Selection */}
      <VariantSelector
        variants={product.variants}
        skus={product.skus}
        selectedColor={selectedColor}
        selectedSize={selectedSize}
        onColorChange={handleColorChange}
        onSizeChange={setSelectedSize}
        onSizeGuideOpen={() => setIsSizeGuideOpen(true)}
        onImageChange={onImageChange}
      />

      {/* Quantity & Add to Cart */}
      <div className="space-y-4">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">Quantity:</span>
          <QuantityField
            value={quantity}
            onChange={setQuantity}
            max={selectedSku?.stock || 1}
            disabled={!isInStock}
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          {isInStock ? (
            <button
              ref={addToCartButtonRef}
              onClick={handleAddToCart}
              disabled={!canAddToCart || isAddingToCart}
              className={`flex-1 py-4 px-8 rounded-lg font-semibold text-lg transition-all duration-200 ${
                canAddToCart && !isAddingToCart
                  ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg hover:shadow-xl'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {isAddingToCart ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Adding to Cart...</span>
                </div>
              ) : (
                'Add to Cart'
              )}
            </button>
          ) : (
            <button
              onClick={handleNotifyMe}
              className="flex-1 py-4 px-8 bg-gray-800 hover:bg-gray-900 text-white rounded-lg font-semibold text-lg transition-colors duration-200"
            >
              Notify When Available
            </button>
          )}
          
          <button className="py-4 px-6 border-2 border-gray-300 hover:border-gray-400 text-gray-700 rounded-lg font-semibold transition-colors duration-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Product Features */}
      <div className="border-t pt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Features</h3>
        <ul className="space-y-2">
          {product.features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-3">
              <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-700">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Product Description */}
      <div className="border-t pt-8">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Description</h3>
        <p className="text-gray-700 leading-relaxed">{product.description}</p>
      </div>

      {/* Shipping & Returns */}
      <div className="border-t pt-8 space-y-4">
        <div className="flex items-start space-x-3">
          <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
          </svg>
          <div>
            <p className="font-medium text-gray-900">Free Shipping</p>
            <p className="text-sm text-gray-600">On orders over $100</p>
          </div>
        </div>
        
        <div className="flex items-start space-x-3">
          <svg className="w-5 h-5 text-green-500 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          <div>
            <p className="font-medium text-gray-900">Easy Returns</p>
            <p className="text-sm text-gray-600">30-day return policy</p>
          </div>
        </div>
      </div>

      {/* Size Guide Modal */}
      <SizeGuideModal
        isOpen={isSizeGuideOpen}
        onClose={() => setIsSizeGuideOpen(false)}
        sizeGuide={product.sizeGuide}
      />
    </div>
  );
}
