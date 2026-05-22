'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import Navbar from '../layout/Navbar';

export default function CartPage() {
  const cartItems = useStore((state) => state.cartItems);
  const removeFromCart = useStore((state) => state.removeFromCart);
  const clearCart = useStore((state) => state.clearCart);

  // Trucul pentru Hydration
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Calculăm suma totală a produselor din coș
  const total = cartItems.reduce((acc, item) => acc + (item.price || 0), 0);

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 font-medium">Se încarcă coșul...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans">
      <Navbar />

      <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <h1 className="text-2xl font-black text-gray-900 mb-6">Coșul tău de cumpărături</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-gray-100 rounded-2xl">
            <p className="text-gray-400 text-lg font-medium">Coșul tău este gol momentan.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Mapăm elementele din coș */}
            {cartItems.map((item) => (
              <div key={item.cartItemId} className="flex justify-between items-center border-b border-gray-50 pb-4">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
                  <div>
                    <h3 className="text-md font-bold text-gray-800">{item.name}</h3>
                    <p className="text-blue-600 font-extrabold text-sm">{item.price.toFixed(2)} RON</p>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(item.cartItemId)} // Șterge strict instanța selectată după cartItemId
                  className="text-red-500 hover:text-red-700 text-sm font-bold bg-red-50 px-4 py-2 rounded-xl transition"
                >
                  Șterge
                </button>
              </div>
            ))}

            {/* Zona de Total și Acțiuni */}
            <div className="border-t border-gray-100 pt-6 mt-6 flex justify-between items-center">
              <div>
                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total de plată</p>
                <p className="text-2xl font-black text-gray-900">{total.toFixed(2)} RON</p>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={clearCart}
                  className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-xl hover:bg-gray-50 text-sm font-medium transition"
                >
                  Golește coșul
                </button>
                <button
                  onClick={() => alert('Comandă plasată cu succes!')}
                  className="px-6 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 text-sm font-bold transition shadow-sm shadow-green-100"
                >
                  Finalizează comanda
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}