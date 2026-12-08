import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, Eye, Heart } from 'lucide-react';
import type { Product } from '../data/products';
import { useStore } from '../context/StoreContext';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const { addToCart, wishlist, toggleWishlist, setQuickViewProduct } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group bg-white rounded-2xl border border-[#DCEBE2] hover:shadow-md hover:border-[#00A14E] transition-all duration-200 flex flex-col overflow-hidden">
      {/* Image Stage */}
      <div className="relative aspect-[4/3] bg-gradient-to-b from-[#F8FBF9] to-[#E7F5EC]/70 p-6 flex items-center justify-center overflow-hidden">
        {product.badge && (
          <span className="absolute top-3.5 left-3.5 z-10 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase bg-[#018340] text-white">
            {product.badge}
          </span>
        )}
        <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white text-[#111C16] border border-[#CFEAD9]">
          {product.weight}
        </span>

        {/* Floating Quick-Actions */}
        <div className="absolute bottom-3 right-3 z-10 flex items-center gap-1.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={() => toggleWishlist(product)}
            aria-label={`Save ${product.name}`}
            className={`p-2 rounded-full border shadow-sm transition-colors cursor-pointer ${
              isWishlisted
                ? 'bg-[#B81D24] border-[#B81D24] text-white'
                : 'bg-white/95 border-[#CFEAD9]/40 text-[#111C16] hover:text-[#B81D24]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="p-2 rounded-full bg-white/95 border border-[#CFEAD9]/40 text-[#111C16] hover:bg-[#018340] hover:text-white hover:border-[#018340] shadow-sm transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>

        <Link
          to={`/products/${product.slug}`}
          className="h-full w-full flex items-center justify-center"
        >
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="h-full w-auto object-contain drop-shadow-sm"
          />
        </Link>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col">
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#018340]">
          {product.category}
        </span>
        <Link to={`/products/${product.slug}`}>
          <h3 className="font-serif text-lg font-semibold text-[#111C16] mt-1 group-hover:text-[#018340] transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-[#4A5D52] mt-1.5 line-clamp-2 leading-relaxed flex-1">
          {product.shortDesc}
        </p>

        <div className="mt-5 pt-4 border-t border-[#DCEBE2] flex items-center justify-between gap-3">
          <div>
            <span className="text-lg font-bold text-[#111C16]">
              ${product.price.toFixed(2)}
            </span>
            <span className="text-[11px] text-[#4A5D52] ml-1">AUD</span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/products/${product.slug}`}
              className="p-2.5 rounded-lg border border-[#CFEAD9] text-[#111C16] hover:bg-[#E7F5EC] transition-colors"
              aria-label={`View ${product.name}`}
            >
              <ArrowRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => addToCart(product, 1)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#018340] hover:bg-[#00A14E] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
