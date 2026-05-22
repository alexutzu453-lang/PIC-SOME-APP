'use client';

import React, { useState, useEffect } from 'react';
import { useStore } from '../store/useStore';
import Navbar from '../layout/Navbar';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

// Catalogul complet de produse (asigură-te că ID-urile corespund perfect cu pagina principală)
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
  { id: '15', name: 'Ukulele din Lemn de Mahon', price: 199.00, image: 'https://images.unsplash.com/photo-1534224039826-c7a0dea0e66a?w=500&auto=format&fit=crop&q=80' },

  // 🔌 ELECTROCASNICE
  { id: '16', name: 'Espressor Cafea Automat 15 Bar', price: 1499.00, image: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?w=500&auto=format&fit=crop&q=80' },
  { id: '17', name: 'Friteuză cu Aer Cald (Airfryer)', price: 429.99, image: 'https://images.unsplash.com/photo-1621972750749-0fbb1abb7736?w=500&auto=format&fit=crop&q=80' },
  { id: '18', name: 'Robot de Bucătărie Multifuncțional', price: 680.00, image: 'https://images.unsplash.com/photo-1574269909862-7e1d70bb8078?w=500&auto=format&fit=crop&q=80' },
  { id: '19', name: 'Aspirator Vertical Wireless Pro', price: 850.00, image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=500&auto=format&fit=crop&q=80' },
  { id: '20', name: 'Fierbător de Apă Smart Matt Black', price: 149.00, image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&auto=format&fit=crop&q=80' },
];

export default function FavoritesPage() {
  const favorites = useStore((state) => state.favorites);

  // Trucul obligatoriu pentru Hydration în Next.js
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // REZOLVARE DIRECTĂ: Filtrăm comparând simplu și sigur ID-urile ca string-uri
  const favoriteProducts = PRODUCTS.filter((product) => favorites.includes(product.id));

  if (!isMounted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-500 font-medium animate-pulse">Se încarcă lista de favorite...</p>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 p-8 font-sans antialiased">
      <Navbar />

      <div className="max-w-6xl mx-auto">
        {/* Header de pagină elegant, cu un mini-badge reactiv */}
        <div className="flex items-center gap-3 mb-8">
          <h1 className="text-2xl font-black text-gray-900 tracking-tight">Lista de Favorite</h1>
          <span className="bg-red-50 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full border border-red-100 shadow-sm">
            ❤️ {favoriteProducts.length} {favoriteProducts.length === 1 ? 'produs' : 'produse'}
          </span>
        </div>

        {favoriteProducts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-100 shadow-sm max-w-xl mx-auto p-8">
            <span className="text-4xl block mb-3 select-none">🤍</span>
            <p className="text-gray-500 text-md font-bold mb-1">Nu ai adăugat niciun produs încă</p>
            <p className="text-gray-400 text-xs leading-relaxed max-w-xs mx-auto">
              Explorează magazinul nostru universal și apasă pe inima din colțul produselor pentru a le salva aici!
            </p>
          </div>
        ) : (
          /* Grila perfect funcțională și dinamică */
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {favoriteProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}