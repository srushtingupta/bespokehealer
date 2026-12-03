import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, MessageCircle } from 'lucide-react';
import { productsData, productCategories } from '../data/products';
import type { Product } from '../data/products';
import { getProductWhatsAppUrl } from '../data/config';

interface ShopSectionProps {
  isFullCatalogPage?: boolean;
}

export const ShopSection: React.FC<ShopSectionProps> = ({ isFullCatalogPage = false }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Specific 4 featured products for homepage spotlight
  const homepageFeaturedIds = [
    'salt-rose', // 1. Rose Bath Salt
    'bracelet-money-magnet', // 2. Money Magnet Bracelet
    'geode-black-tourmaline-450g', // 3. Black Tourmaline 1350/- (450gms)
    'geode-wish-cave', // 4. Wish Cave
  ];

  // Filter products by selected category
  const filteredProducts = productsData.filter((product) => {
    if (selectedCategory === 'all') {
      return true;
    }
    return product.category === selectedCategory;
  });

  // Limit display on homepage
  const displayedProducts = isFullCatalogPage
    ? filteredProducts
    : selectedCategory === 'all'
      ? homepageFeaturedIds
          .map((id) => productsData.find((p) => p.id === id))
          .filter((p): p is Product => p !== undefined)
      : filteredProducts.slice(0, 4);

  return (
    <section id="shop" className="py-16 sm:py-24 relative overflow-hidden bg-grain">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 rounded-full lavender-glow pointer-events-none filter blur-3xl opacity-35" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-3 mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-mutedPurple">
            <span>✦</span>
            <span>Spiritual Boutique</span>
          </div>

          <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-brandText font-normal">
            Take the energy home.
          </h2>

        </div>

        {/* Dynamic Category Filter Pills — Smooth native-feeling horizontal scroll on mobile, flex-wrap on desktop */}
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar sm:flex-wrap gap-2 sm:gap-2.5 pb-2 sm:pb-0 mb-10 sm:mb-14 -mx-4 px-4 sm:mx-0 sm:px-0">
          {productCategories.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 sm:px-5 sm:py-2 rounded-full text-[11px] sm:text-xs font-medium tracking-wider uppercase whitespace-nowrap shrink-0 transition-all duration-300 active:scale-95 ${
                  isSelected
                    ? 'bg-mutedPurple text-white shadow-md'
                    : 'bg-softCream/80 text-brandLightText hover:text-brandText hover:bg-lightLavender/70 border border-secondaryPurple/30'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Product Cards Grid: 2x2 on Mobile, 4-col on Desktop */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {displayedProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: (idx % 4) * 0.1 }}
              className="group flex flex-col justify-between rounded-2xl sm:rounded-3xl overflow-hidden bg-softCream border border-secondaryPurple/40 shadow-xs sm:shadow-sm hover:shadow-xl transition-all duration-500 glass-card-hover"
            >
              {/* Product Visual Container */}
              <Link
                to={`/shop/${product.slug}`}
                className="relative aspect-[4/5] w-full overflow-hidden bg-warmBeige cursor-pointer block"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className={`w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out ${
                    product.availability === 'Out of Stock' ? 'opacity-75 grayscale-[25%]' : ''
                  }`}
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-warmBeige/40 via-transparent to-transparent opacity-40 group-hover:opacity-20 transition-opacity" />

                {/* Subcategory Pill */}
                <span className="absolute top-2 left-2 sm:top-3 sm:left-3 px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[8px] sm:text-[9px] font-semibold uppercase tracking-wider text-brandText border border-secondaryPurple/30 shadow-sm truncate max-w-[65%]">
                  {product.categoryLabel}
                </span>

                {/* Sold Out Badge */}
                {product.availability === 'Out of Stock' && (
                  <span className="absolute top-2 right-2 sm:top-3 sm:right-3 px-2 py-0.5 sm:px-2.5 sm:py-0.5 rounded-full bg-rose-600 text-white text-[8px] sm:text-[9px] font-semibold uppercase tracking-wider shadow-sm">
                    Sold Out
                  </span>
                )}

                {/* Hover Quick Action Badge for Desktop */}
                <div className="absolute inset-0 hidden sm:flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-brandText/15 backdrop-blur-[2px]">
                  <span className="px-3.5 py-1.5 rounded-full bg-softCream text-xs font-semibold uppercase tracking-wider text-brandText shadow-lg flex items-center gap-1.5">
                    <span>View Product</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>

              {/* Product Info - Compact White Box */}
              <div className="p-2.5 sm:p-4.5 flex flex-col justify-between flex-1 space-y-2 sm:space-y-2.5">
                <div className="space-y-0.5 sm:space-y-1">
                  <Link
                    to={`/shop/${product.slug}`}
                    className="block"
                  >
                    <h3
                      className="font-editorial text-sm sm:text-xl text-brandText font-normal cursor-pointer hover:text-mutedPurple transition-colors leading-snug truncate"
                      title={product.name}
                    >
                      {product.name}
                    </h3>
                  </Link>

                  {product.price && (
                    <div className="font-editorial text-base sm:text-2xl font-semibold text-brandText leading-tight">
                      {product.price}
                    </div>
                  )}

                  <p 
                    className="text-[10px] sm:text-xs text-brandLightText font-light truncate leading-normal"
                    title={product.shortDescription}
                  >
                    {product.shortDescription}
                  </p>
                </div>

                {/* Card Action Row */}
                <div className="pt-1.5 sm:pt-2 border-t border-secondaryPurple/25">
                  {product.availability === 'Out of Stock' ? (
                    <div className="w-full py-2 sm:py-2.5 px-2 sm:px-3 rounded-xl sm:rounded-full bg-stone-200 text-stone-500 text-[10px] sm:text-xs font-semibold tracking-normal sm:tracking-wider uppercase flex items-center justify-center cursor-not-allowed">
                      <span className="truncate">Sold Out</span>
                    </div>
                  ) : (
                    <a
                      href={getProductWhatsAppUrl(product.name, product.whatsappMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2 sm:py-2.5 px-2 sm:px-3 rounded-xl sm:rounded-full bg-[#25D366] hover:bg-[#20ba59] active:bg-[#1db954] text-white text-[10px] sm:text-xs font-semibold tracking-normal sm:tracking-wider uppercase transition-all duration-300 shadow-xs hover:shadow-md active:scale-95 flex items-center justify-center gap-1 sm:gap-1.5"
                    >
                      <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-current shrink-0" />
                      <span className="truncate">Order on WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Homepage Preview Bottom Link: Explore the Shop */}
        {!isFullCatalogPage && (
          <div className="mt-16 text-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-softCream hover:bg-lightLavender border border-secondaryPurple/50 text-xs font-semibold uppercase tracking-wider text-brandText transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 group"
            >
              <Sparkles className="w-4 h-4 text-mutedPurple" />
              <span>Explore Complete Shop Catalog</span>
              <ArrowRight className="w-4 h-4 text-mutedPurple group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};
