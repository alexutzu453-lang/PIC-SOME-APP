'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useStore } from '../store/useStore';

export default function Navbar() {
  const cartItems = useStore((state) => state.cartItems);
  const favorites = useStore((state) => state.favorites);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    // Am schimbat bg-white în bg-slate-900/50 cu efect de blur (Glassmorphism)
    <nav className="flex justify-between items-center mb-10 max-w-6xl mx-auto bg-slate-900/50 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-slate-800 sticky top-5 z-50">
      <Link href="/" className="text-xl sm:text-2xl font-black text-white tracking-tight hover:text-blue-400 transition flex items-center gap-2 select-none">
        🌐 MEGA STORE
      </Link>
      
      <div className="flex items-center gap-3 sm:gap-4">
        <Link 
          href="/favorites" 
          className="text-xs sm:text-sm font-bold text-slate-300 bg-slate-800/50 px-3 py-2 sm:px-4 sm:py-2 rounded-xl hover:bg-slate-700 transition border border-slate-700 flex items-center gap-1.5"
        >
          ❤️ Favorite ({isMounted ? favorites.length : 0})
        </Link>
        
        <Link 
          href="/cart" 
          className="flex items-center gap-2 bg-blue-600 text-white px-3 py-2 sm:px-4 sm:py-2 rounded-xl hover:bg-blue-700 transition font-bold text-xs sm:text-sm shadow-lg shadow-blue-900/20"
        >
          🛒 Coș ({isMounted ? cartItems.length : 0})
        </Link>
      </div>
    </nav>
  );
}