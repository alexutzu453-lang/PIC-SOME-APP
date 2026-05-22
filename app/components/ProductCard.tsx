'use client';

import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { useStore } from '../store/useStore';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const addToCart = useStore((state) => state.addToCart);
  const favorites = useStore((state) => state.favorites);
  const toggleFavorite = useStore((state) => state.toggleFavorite);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  const isFavorite = isMounted ? favorites.includes(product.id) : false;

  return (
    // Am schimbat bg-white în bg-slate-900 și am ajustat culorile textului
    <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 overflow-hidden flex flex-col p-4 relative group hover:border-blue-500/50 transition-all duration-300">
      
      <button
        onClick={() => toggleFavorite(product.id)}
        className="absolute top-6 right-6 z-10 bg-slate-800/80 backdrop-blur-md p-2 rounded-full shadow-lg hover:scale-110 transition text-xl select-none border border-slate-700"
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      <img 
        src={product.image} 
        alt={product.name} 
        className="w-full h-48 object-cover rounded-xl mb-4 group-hover:scale-105 transition duration-500 opacity-90 group-hover:opacity-100" 
      />
      
      <h3 className="text-md font-bold text-slate-100 mb-1 group-hover:text-blue-400 transition-colors">{product.name}</h3>
      <p className="text-blue-400 font-black text-lg mb-4">{product.price.toFixed(2)} RON</p>
      
      <button
        onClick={() => addToCart(product)}
        className="mt-auto w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-500 transition-all font-bold text-sm shadow-lg shadow-blue-900/20 active:scale-95"
      >
        Adaugă în coș
      </button>
    </div>
  );
}