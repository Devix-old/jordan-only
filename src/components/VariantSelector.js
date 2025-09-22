'use client';

import { useState } from 'react';
import { isSkuInStock } from '../utils/sku';

export default function VariantSelector({ 
  variants, 
  skus, 
  selectedColor, 
  selectedSize, 
  onColorChange, 
  onSizeChange,
  onSizeGuideOpen,
  onImageChange
}) {
  const [focusedColor, setFocusedColor] = useState(null);
  const [focusedSize, setFocusedSize] = useState(null);

  const handleColorKeyDown = (e, colorId) => {
    const colors = variants.colors;
    const currentIndex = colors.findIndex(c => c.id === colorId);
    
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        const nextIndex = currentIndex === colors.length - 1 ? 0 : currentIndex + 1;
        onColorChange(colors[nextIndex].id);
        setFocusedColor(colors[nextIndex].id);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        const prevIndex = currentIndex === 0 ? colors.length - 1 : currentIndex - 1;
        onColorChange(colors[prevIndex].id);
        setFocusedColor(colors[prevIndex].id);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        onColorChange(colorId);
        break;
    }
  };

  const handleSizeKeyDown = (e, sizeId) => {
    const availableSizes = variants.sizes.filter(size => 
      isSkuInStock(skus, selectedColor, size.id)
    );
    const currentIndex = availableSizes.findIndex(s => s.id === sizeId);
    
    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        e.preventDefault();
        const nextIndex = currentIndex === availableSizes.length - 1 ? 0 : currentIndex + 1;
        onSizeChange(availableSizes[nextIndex].id);
        setFocusedSize(availableSizes[nextIndex].id);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        e.preventDefault();
        const prevIndex = currentIndex === 0 ? availableSizes.length - 1 : currentIndex - 1;
        onSizeChange(availableSizes[prevIndex].id);
        setFocusedSize(availableSizes[prevIndex].id);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        onSizeChange(sizeId);
        break;
    }
  };

  return (
    <div className="space-y-8">
      {/* Color Selection */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Color: <span className="text-red-600">{variants.colors.find(c => c.id === selectedColor)?.name}</span>
          </h3>
        </div>
        
        <div 
          className="flex space-x-3"
          role="radiogroup"
          aria-label="Available colors"
        >
          {variants.colors.map((color) => (
            <button
              key={color.id}
              onClick={() => {
                onColorChange(color.id);
                if (onImageChange && color.images) {
                  onImageChange(color.images);
                }
              }}
              onKeyDown={(e) => handleColorKeyDown(e, color.id)}
              onFocus={() => setFocusedColor(color.id)}
              onBlur={() => setFocusedColor(null)}
              className={`relative w-12 h-12 rounded-full border-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
                selectedColor === color.id
                  ? 'border-red-600 ring-2 ring-red-200'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              style={{ backgroundColor: color.hex }}
              role="radio"
              aria-checked={selectedColor === color.id}
              aria-label={`Select ${color.name} color`}
              tabIndex={selectedColor === color.id ? 0 : -1}
            >
              {selectedColor === color.id && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg className="w-6 h-6 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size Selection */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">
            Size: {selectedSize && (
              <span className="text-red-600">US {variants.sizes.find(s => s.id === selectedSize)?.us}</span>
            )}
          </h3>
          <button
            onClick={onSizeGuideOpen}
            className="text-sm text-red-600 hover:text-red-700 underline font-medium"
          >
            Size Guide
          </button>
        </div>
        
        <div 
          className="grid grid-cols-3 gap-3"
          role="radiogroup"
          aria-label="Available sizes"
        >
          {variants.sizes.map((size) => {
            const inStock = isSkuInStock(skus, selectedColor, size.id);
            
            return (
              <button
                key={size.id}
                onClick={() => inStock && onSizeChange(size.id)}
                onKeyDown={(e) => inStock && handleSizeKeyDown(e, size.id)}
                onFocus={() => setFocusedSize(size.id)}
                onBlur={() => setFocusedSize(null)}
                disabled={!inStock}
                className={`relative py-3 px-4 text-center border-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 ${
                  !inStock
                    ? 'border-gray-200 bg-gray-50 text-gray-400 cursor-not-allowed'
                    : selectedSize === size.id
                    ? 'border-red-600 bg-red-50 text-red-600'
                    : 'border-gray-300 hover:border-gray-400 text-gray-900'
                }`}
                role="radio"
                aria-checked={selectedSize === size.id}
                aria-label={`Size ${size.us}, ${inStock ? 'available' : 'out of stock'}`}
                tabIndex={inStock && (selectedSize === size.id || !selectedSize) ? 0 : -1}
              >
                <span className="text-sm font-semibold">{size.us}</span>
                <span className="block text-xs text-gray-500">US</span>
                
                {!inStock && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-px h-full bg-gray-400 rotate-45 transform"></div>
                  </div>
                )}
              </button>
            );
          })}
        </div>
        
        {!selectedSize && (
          <p className="mt-2 text-sm text-gray-600">
            Please select a size
          </p>
        )}
      </div>
    </div>
  );
}
