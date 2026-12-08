import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, ShoppingBag, CheckCircle2, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [qty, setQty] = useState(1);

  if (!quickViewProduct) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => {
          setQuickViewProduct(null);
          setQty(1);
        }}
        className="fixed inset-0 z-50 bg-[#018340]/65 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-[#F8FBF9] rounded-3xl border-2 border-[#CFEAD9] max-w-3xl w-full overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        >
          <div className="md:col-span-5 bg-gradient-to-b from-white to-[#E7F5EC] p-8 flex items-center justify-center relative">
            {quickViewProduct.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#B81D24] text-white text-[11px] font-bold uppercase">
                {quickViewProduct.badge}
              </span>
            )}
            <img
              src={quickViewProduct.image}
              alt={quickViewProduct.name}
              className="max-h-64 w-auto object-contain drop-shadow-lg"
            />
          </div>

          <div className="md:col-span-7 p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#018340]">
                    {quickViewProduct.category} · {quickViewProduct.weight}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#111C16] mt-1">
                    {quickViewProduct.name}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    setQuickViewProduct(null);
                    setQty(1);
                  }}
                  className="p-2 rounded-full bg-white border border-[#CFEAD9]/40 hover:bg-[#E7F5EC] cursor-pointer"
                  aria-label="Close quick view"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="font-serif text-2xl font-bold text-[#018340] mt-3">
                ${quickViewProduct.price.toFixed(2)}{' '}
                <span className="text-xs font-sans font-normal text-[#4A5D52]">
                  AUD
                </span>
              </p>

              <p className="text-sm text-[#4A5D52] mt-3 leading-relaxed">
                {quickViewProduct.description}
              </p>

              <div className="grid grid-cols-2 gap-2 mt-4">
                {quickViewProduct.highlights.slice(0, 4).map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-1.5 text-xs font-medium text-[#111C16]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#018340] shrink-0" />
                    {h}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#CFEAD9]/30 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#CFEAD9] bg-white px-2 py-1">
                <button
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="p-1.5 hover:text-[#018340] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-3 text-xs font-bold">{qty}</span>
                <button
                  onClick={() => setQty(qty + 1)}
                  className="p-1.5 hover:text-[#018340] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart(quickViewProduct, qty);
                  setQuickViewProduct(null);
                  setQty(1);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#018340] hover:bg-[#006B34] text-white text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Add to Cart
              </button>

              <Link
                to={`/products/${quickViewProduct.slug}`}
                onClick={() => setQuickViewProduct(null)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#111C16] hover:text-[#018340]"
              >
                Full Details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
