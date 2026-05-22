'use client';

import React, { useState } from 'react';
import Navbar from './layout/Navbar';
import ProductCard from './components/ProductCard';
import { Product } from './types';

const PRODUCTS: Product[] = [
  // 👟 ÎNCĂLȚĂMINTE
  { id: '1', name: 'Nike Air Force 1 Retro', price: 499.99, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&auto=format&fit=crop&q=80' },
  { id: '2', name: 'Nike Air Max Premium', price: 649.00, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&auto=format&fit=crop&q=80' },
  { id: '3', name: 'Adidas Ultraboost 22', price: 599.99, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500&auto=format&fit=crop&q=80' },
  { id: '4', name: 'Puma Streetwear Classic', price: 349.99, image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&auto=format&fit=crop&q=80' },
  { id: '5', name: 'Ghete Timberland Impermeabile', price: 899.00, image: 'https://images.unsplash.com/photo-1520639888713-7851133b1ed0?w=500&auto=format&fit=crop&q=80' },

  // 👕 ÎMBRĂCĂMINTE
  { id: '6', name: 'Hanorac Oversized Hoodie', price: 189.99, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&auto=format&fit=crop&q=80' },
  { id: '7', name: 'Geacă de Piele Premium Black', price: 449.00, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&auto=format&fit=crop&q=80' },
  { id: '8', name: 'T-Shirt Bumbac Organic Minimalist', price: 79.99, image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=500&auto=format&fit=crop&q=80' },
  { id: '9', name: 'Palton Elegant de Lână', price: 599.00, image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=500&auto=format&fit=crop&q=80' },
  { id: '10', name: 'Pantaloni Cargo Urban Style', price: 159.99, image: 'https://images.unsplash.com/photo-1517462964-21fdcec3f25b?w=500&auto=format&fit=crop&q=80' },

  // 🎸 INSTRUMENTE MUZICALE
  { id: '11', name: 'Chitară Acustică Fender CD-60', price: 749.00, image: 'https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500&auto=format&fit=crop&q=80' },
  { id: '12', name: 'Sintetizator Electronic 61 Clape', price: 1250.00, image: 'https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=500&auto=format&fit=crop&q=80' },
  { id: '13', name: 'Set Tobe Profesionale Black Cherry', price: 3200.00, image: 'https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=500&auto=format&fit=crop&q=80' },
  { id: '14', name: 'Microfon Studio Condensator Pro', price: 389.99, image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=500&auto=format&fit=crop&q=80' },
  

  // 🔌 ELECTROCASNICE
  { id: '16', name: 'Espressor Cafea Automat 15 Bar', price: 1499.00, image: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?w=500&auto=format&fit=crop&q=80' },
  { id: '17', name: 'Friteuză cu Aer Cald (Airfryer)', price: 429.99, image: 'https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?w=500&auto=format&fit=crop&q=80' },
  { id: '18', name: 'Robot de Bucătărie Multifuncțional', price: 680.00, image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=500&auto=format&fit=crop&q=80' },
  { id: '19', name: 'Aspirator Vertical Wireless Pro', price: 850.00, image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&auto=format&fit=crop&q=80' },
  { id: '20', name: 'Fierbător de Apă Smart Matt Black', price: 149.00, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80' },
];

const CATEGORIES = [
  { id: 'Toate', emoji: '🌐', label: 'Toate' },
  { id: 'Îmbrăcăminte', emoji: '👕', label: 'Haine' },
  { id: 'Încălțăminte', emoji: '👟', label: 'Pantofi' },
  { id: 'Muzică', emoji: '🎸', label: 'Muzică' },
  { id: 'Electrocasnice', emoji: '🔌', label: 'Electro' },
];

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('Toate');

  const getProductCategory = (id: string): string => {
    const numericId = parseInt(id);
    if (numericId <= 5) return 'Încălțăminte';
    if (numericId <= 10) return 'Îmbrăcăminte';
    if (numericId <= 15) return 'Muzică';
    return 'Electrocasnice';
  };

  const filteredProducts = PRODUCTS.filter((product) => {
    if (selectedCategory === 'Toate') return true;
    return getProductCategory(product.id) === selectedCategory;
  });

  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans antialiased">
      <Navbar />
      
      <div className="max-w-6xl mx-auto">
        {/* Banner */}
        <div className="bg-gradient-to-r from-gray-900 to-blue-900 rounded-3xl p-8 text-white mb-10 shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-md">
            <span className="bg-blue-500/20 text-blue-300 text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full border border-blue-500/30">
              Colecția Nouă 2026
            </span>
            <h2 className="text-3xl font-black tracking-tight mt-3 mb-2">Tot ce ai nevoie, într-un singur loc.</h2>
            <p className="text-gray-300 text-sm leading-relaxed">Descoperă calitatea premium pentru modă, muzică și tehnologie casnică.</p>
          </div>
        </div>

        {/* Meniu Filtrare */}
        <div className="flex justify-center sm:justify-start items-center gap-4 mb-10 pb-4 border-b border-gray-200/60">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              title={cat.label}
              className={`w-14 h-14 sm:w-16 sm:h-16 flex flex-col items-center justify-center rounded-2xl text-2xl transition-all duration-200 relative group select-none active:scale-95 ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-200 scale-105 border border-transparent'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200 hover:scale-105 hover:shadow-sm'
              }`}
            >
              <span>{cat.emoji}</span>
              <span className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-800 text-white text-[10px] font-bold px-2 py-0.5 rounded-md pointer-events-none whitespace-nowrap shadow-sm">
                {cat.label}
              </span>
            </button>
          ))}
        </div>

        {/* Grid Produse */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </main>
  );
}