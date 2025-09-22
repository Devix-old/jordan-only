'use client';

import { useEffect } from 'react';

export default function SizeGuideModal({ isOpen, onClose, sizeGuide }) {
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
          aria-hidden="true"
        />
        
        {/* Modal */}
        <div 
          className="relative bg-white rounded-2xl shadow-xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="size-guide-title"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <h2 id="size-guide-title" className="text-2xl font-bold text-gray-900">
              {sizeGuide.title}
            </h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              aria-label="Close size guide"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Content */}
          <div className="p-6">
            <p className="text-gray-600 mb-6">
              {sizeGuide.description}
            </p>
            
            {/* Size Chart */}
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">US</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">UK</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">EU</th>
                    <th className="text-left py-3 px-4 font-semibold text-gray-900">CM</th>
                  </tr>
                </thead>
                <tbody>
                  {sizeGuide.chart.map((size, index) => (
                    <tr 
                      key={index}
                      className={`border-b border-gray-100 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}
                    >
                      <td className="py-3 px-4 text-gray-900">{size.us}</td>
                      <td className="py-3 px-4 text-gray-900">{size.uk}</td>
                      <td className="py-3 px-4 text-gray-900">{size.eu}</td>
                      <td className="py-3 px-4 text-gray-900">{size.cm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {/* Tips */}
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Sizing Tips</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Measure your foot length in centimeters for the most accurate fit</li>
                <li>• If you&apos;re between sizes, we recommend sizing up</li>
                <li>• Consider the type of socks you&apos;ll be wearing</li>
                <li>• Jordan shoes typically run true to size</li>
              </ul>
            </div>
          </div>
          
          {/* Footer */}
          <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
            <button
              onClick={onClose}
              className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors duration-200"
            >
              Got it, thanks!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

