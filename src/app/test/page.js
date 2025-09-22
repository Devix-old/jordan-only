'use client';

import Header from '../../components/Header';
import CartDrawer from '../../components/CartDrawer';

export default function TestPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <CartDrawer />
      
      {/* Main Content with different spacing tests */}
      <div className="pt-24">
        {/* Section 1: Basic Spacing Test */}
        <section className="py-8 bg-red-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-8">
              Spacing Test Page
            </h1>
            
            {/* Gap Tests */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Gap Tests</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="bg-blue-100 p-4 rounded">
                  <h3 className="font-semibold mb-2">Gap 4</h3>
                  <p>This should have gap-4 spacing</p>
                </div>
                <div className="bg-green-100 p-4 rounded">
                  <h3 className="font-semibold mb-2">Gap 4</h3>
                  <p>This should have gap-4 spacing</p>
                </div>
                <div className="bg-purple-100 p-4 rounded">
                  <h3 className="font-semibold mb-2">Gap 4</h3>
                  <p>This should have gap-4 spacing</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="bg-blue-200 p-4 rounded">
                  <h3 className="font-semibold mb-2">Gap 8</h3>
                  <p>This should have gap-8 spacing</p>
                </div>
                <div className="bg-green-200 p-4 rounded">
                  <h3 className="font-semibold mb-2">Gap 8</h3>
                  <p>This should have gap-8 spacing</p>
                </div>
                <div className="bg-purple-200 p-4 rounded">
                  <h3 className="font-semibold mb-2">Gap 8</h3>
                  <p>This should have gap-8 spacing</p>
                </div>
              </div>
            </div>

            {/* Padding Tests */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Padding Tests</h2>
              <div className="space-y-4">
                <div className="bg-yellow-100 p-2 rounded">
                  <p className="font-semibold">p-2 (8px padding)</p>
                </div>
                <div className="bg-yellow-200 p-4 rounded">
                  <p className="font-semibold">p-4 (16px padding)</p>
                </div>
                <div className="bg-yellow-300 p-6 rounded">
                  <p className="font-semibold">p-6 (24px padding)</p>
                </div>
                <div className="bg-yellow-400 p-8 rounded">
                  <p className="font-semibold">p-8 (32px padding)</p>
                </div>
              </div>
            </div>

            {/* Margin Tests */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Margin Tests</h2>
              <div className="space-y-4">
                <div className="bg-orange-100 p-4 rounded m-2">
                  <p className="font-semibold">m-2 (8px margin)</p>
                </div>
                <div className="bg-orange-200 p-4 rounded m-4">
                  <p className="font-semibold">m-4 (16px margin)</p>
                </div>
                <div className="bg-orange-300 p-4 rounded m-6">
                  <p className="font-semibold">m-6 (24px margin)</p>
                </div>
                <div className="bg-orange-400 p-4 rounded m-8">
                  <p className="font-semibold">m-8 (32px margin)</p>
                </div>
              </div>
            </div>

            {/* Section Spacing Tests */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Section Spacing Tests</h2>
              <div className="space-y-8">
                <div className="bg-gray-100 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Section 1</h3>
                  <p>This section has space-y-8 between items</p>
                </div>
                <div className="bg-gray-200 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Section 2</h3>
                  <p>This section has space-y-8 between items</p>
                </div>
                <div className="bg-gray-300 p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-4">Section 3</h3>
                  <p>This section has space-y-8 between items</p>
                </div>
              </div>
            </div>

            {/* Flexbox Spacing Tests */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Flexbox Spacing Tests</h2>
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="bg-pink-100 p-4 rounded">Gap 4</div>
                <div className="bg-pink-200 p-4 rounded">Gap 4</div>
                <div className="bg-pink-300 p-4 rounded">Gap 4</div>
                <div className="bg-pink-400 p-4 rounded">Gap 4</div>
              </div>
              
              <div className="flex flex-wrap gap-8">
                <div className="bg-indigo-100 p-4 rounded">Gap 8</div>
                <div className="bg-indigo-200 p-4 rounded">Gap 8</div>
                <div className="bg-indigo-300 p-4 rounded">Gap 8</div>
                <div className="bg-indigo-400 p-4 rounded">Gap 8</div>
              </div>
            </div>

            {/* Container Tests */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Container Tests</h2>
              <div className="bg-red-100 p-4 rounded mb-4">
                <p className="font-semibold">max-w-7xl mx-auto px-4 sm:px-6 lg:px-8</p>
                <p className="text-sm text-gray-600 mt-2">This is the container class used in the main site</p>
              </div>
              
              <div className="bg-red-200 p-4 rounded mb-4">
                <p className="font-semibold">max-w-4xl mx-auto px-4 sm:px-6 lg:px-8</p>
                <p className="text-sm text-gray-600 mt-2">Alternative container width</p>
              </div>
              
              <div className="bg-red-300 p-4 rounded">
                <p className="font-semibold">max-w-6xl mx-auto px-4 sm:px-6 lg:px-8</p>
                <p className="text-sm text-gray-600 mt-2">Another alternative container width</p>
              </div>
            </div>

            {/* Issue Identification */}
            <div className="bg-yellow-100 border-2 border-yellow-400 p-6 rounded-lg">
              <h2 className="text-2xl font-bold mb-4 text-yellow-800">Issue Identification</h2>
              <div className="space-y-2 text-yellow-800">
                <p><strong>Check for:</strong></p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>Unexpected gaps between sections</li>
                  <li>Inconsistent spacing between elements</li>
                  <li>Header overlapping content</li>
                  <li>Footer positioning issues</li>
                  <li>Mobile vs desktop spacing differences</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
