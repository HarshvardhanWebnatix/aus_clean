import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  ShieldCheck,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BRAND_INFO } from '../data/content';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { PageTransition } from '../components/MotionPrimitives';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { addToCart, region } = useStore();
  const [qty, setQty] = useState(1);

  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return (
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
          <h1 className="font-serif text-3xl font-bold text-[#111C16]">
            Product Not Found
          </h1>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full bg-[#018340] text-white text-sm font-semibold"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Products
          </Link>
        </div>
      </PageTransition>
    );
  }

  const related = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 3);

  const whatsappDirect = `https://api.whatsapp.com/send?phone=${
    BRAND_INFO.whatsappNumber
  }&text=${encodeURIComponent(
    `Hello, I'm interested in buying ${product.name} (${product.weight}) x ${qty} from Aus Pure Foods for delivery in ${region}.`
  )}`;

  return (
    <PageTransition>
      <section className="py-12 bg-[#F8FBF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#018340] hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" /> Back to All Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Image Stage */}
            <div className="lg:col-span-6 rounded-3xl bg-gradient-to-b from-white to-[#E7F5EC] border border-[#CFEAD9]/35 p-10 flex items-center justify-center shadow-sm">
              <img
                src={product.image}
                alt={product.name}
                className="max-h-[420px] w-auto object-contain drop-shadow-xl"
              />
            </div>

            {/* Info */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full bg-[#018340]/10 text-[#018340] text-xs font-bold uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#E7F5EC] text-[#111C16] border border-[#CFEAD9]/50 text-xs font-semibold">
                  Pack Size: {product.weight}
                </span>
                {product.badge && (
                  <span className="px-3 py-1 rounded-full bg-[#B81D24] text-white text-xs font-bold uppercase">
                    {product.badge}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#111C16]">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-2">
                <span className="font-serif text-3xl font-bold text-[#018340]">
                  ${product.price.toFixed(2)}
                </span>
                <span className="text-sm text-[#4A5D52]">AUD · Inc. GST</span>
              </div>

              <p className="text-[#4A5D52] leading-relaxed">
                {product.description}
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {product.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2 text-sm font-medium text-[#111C16] bg-white px-4 py-2.5 rounded-xl border border-[#CFEAD9]/25"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#018340] shrink-0" />
                    {h}
                  </div>
                ))}
              </div>

              {/* Quantity & CTA */}
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <div className="inline-flex items-center rounded-full border border-[#CFEAD9] bg-white px-2 py-1">
                  <button
                    onClick={() => setQty(Math.max(1, qty - 1))}
                    className="p-2 hover:text-[#018340] cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-4 font-bold text-sm">{qty}</span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="p-2 hover:text-[#018340] cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  onClick={() => addToCart(product, qty)}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#018340] hover:bg-[#006B34] text-white font-semibold text-sm shadow-md transition-all cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  Add to Cart
                </button>

                <a
                  href={whatsappDirect}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white border border-[#018340] text-[#018340] hover:bg-[#018340]/5 font-semibold text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Order
                </a>
              </div>

              <div className="p-4 rounded-2xl bg-[#E7F5EC] border border-[#CFEAD9]/40 flex items-center gap-3 text-xs text-[#111C16]">
                <ShieldCheck className="w-5 h-5 text-[#018340] shrink-0" />
                <span>
                  Freshly dispatched from Bayswater VIC 3153 · Available for{' '}
                  <strong>{region}</strong> delivery & wholesale bulk orders.
                </span>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mt-20 pt-14 border-t border-[#CFEAD9]/30">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111C16] mb-8">
                More in {product.category}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {related.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
