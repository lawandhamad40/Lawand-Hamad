'use client';

import { useState } from 'react';

export default function StorePage() {
  const [activeTab, setActiveTab] = useState('pos');
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: 'خواردەمەنی', price: 2500, stock: 20 },
    { id: 2, name: 'پێداویستی', price: 5000, stock: 15 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-blue-600 text-white p-4 shadow-md flex justify-between items-center">
        <h1 className="text-xl font-bold">LAWAND STORE</h1>
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('pos')}
            className={`px-3 py-1 rounded ${
              activeTab === 'pos' ? 'bg-white text-blue-600' : 'text-white'
            }`}
          >
             1
            1
      
            
            فرۆشتن
          </button>
          <button
            onClick={() => setActiveTab('stock')}
            className={`px-3 py-1 rounded ${
              activeTab === 'stock' ? 'bg-white text-blue-600' : 'text-white'
            }`}
          >
            کۆگا
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 space-y-4">
          {activeTab === 'pos' && (
            <div>
              <h2 className="text-lg font-semibold mb-2">کاڵاکان</h2>
              <div className="grid grid-cols-2 gap-4">
                {products.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => setCart([...cart, p])}
                    className="p-4 bg-white rounded shadow cursor-pointer border hover:border-blue-500"
                  >
                    <h3 className="font-medium">{p.name}</h3>
                    <p className="text-blue-600 font-bold">{p.price} دینار</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'stock' && (
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-lg font-semibold mb-2">لیستی کۆگا</h2>
              <p className="text-gray-500">لیستی کاڵاکان لەم بەشەدا پیشان دەدرێت.</p>
            </div>
          )}
        </div>

        <aside className="bg-white p-4 rounded shadow h-fit">
          <h2 className="text-lg font-semibold mb-3">سەبەتە</h2>
          {cart.length === 0 ? (
            <p className="text-gray-500">سەبەتە بەتاڵە</p>
          ) : (
            <div className="space-y-2">
              {cart.map((item, idx) => (
                <div key={idx} className="flex justify-between border-b pb-2">
                  <span>{item.name}</span>
                  <span>{item.price} دینار</span>
                </div>
              ))}
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}
