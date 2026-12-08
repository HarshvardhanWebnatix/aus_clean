import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
  Sparkles,
  CheckCircle2,
  Heart,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { PageTransition } from '../components/MotionPrimitives';

export const CartPage: React.FC = () => {
  const {
    cart,
    region,
    setRegion,
    updateQuantity,
    removeFromCart,
    addToCart,
    clearCart,
    cartSubtotal,
    promoCode,
    applyPromoCode,
    removePromoCode,
    discountAmount,
    deliveryFee,
    cartTotal,
    orderNotes,
    setOrderNotes,
    wishlist,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const freeShippingThreshold = 60;
  const remainingForFree = Math.max(0, freeShippingThreshold - (cartSubtotal - discountAmount));
  const progressPct = Math.min(100, ((cartSubtotal - discountAmount) / freeShippingThreshold) * 100);

  const cartIds = new Set(cart.map((c) => c.product.id));
  const upsells = PRODUCTS.filter((p) => !cartIds.has(p.id) && p.featured).slice(0, 3);
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id) && !cartIds.has(p.id));

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = applyPromoCode(codeInput);
    setPromoMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCodeInput('');
  };

  return (
    <PageTransition>
      {/* Page Banner */}
      <section className="bg-[#018340] text-[#F2FAF5] py-12 border-b-4 border-[#CFEAD9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8F2D2]">
              Pantry Basket · {region} Dispatch
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold mt-1.5">
              Your Shopping Cart
            </h1>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B8F2D2] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
        </div>
      </section>

      <section className="py-12 bg-[#F8FBF9] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {cart.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 p-12 text-center max-w-2xl mx-auto shadow-xs">
              <div className="w-20 h-20 rounded-full bg-[#E7F5EC] text-[#018340] flex items-center justify-center mx-auto mb-5">
                <ShoppingBag className="w-9 h-9" />
              </div>
              <h2 className="font-serif text-2xl font-bold text-[#111C16]">
                Your Pantry Cart is Empty
              </h2>
              <p className="text-sm text-[#4A5D52] mt-2 max-w-md mx-auto">
                Add freshly stone-milled Chakki Atta, 100% Chana Dal Besan, or ancient millets to unlock free {region} delivery over $60 AUD.
              </p>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 mt-7 px-7 py-3.5 rounded-full bg-[#018340] hover:bg-[#006B34] text-white text-sm font-semibold transition-colors"
              >
                Browse All 25 Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* LEFT: Cart Items & Pantry Add-ons */}
              <div className="lg:col-span-8 space-y-6">
                {/* Free Delivery Progress */}
                <div className="p-5 rounded-2xl bg-white border border-[#CFEAD9]/35 shadow-xs">
                  <div className="flex items-center justify-between text-xs font-semibold mb-2.5">
                    <span className="inline-flex items-center gap-2 text-[#111C16]">
                      <Truck className="w-4 h-4 text-[#018340]" />
                      {remainingForFree === 0 || promoCode === 'FREESHIP' ? (
                        <span className="text-[#018340]">
                          You’ve unlocked <strong>FREE {region} Delivery</strong>!
                        </span>
                      ) : (
                        <span>
                          Add <strong>${remainingForFree.toFixed(2)} AUD</strong> more for FREE {region} delivery
                        </span>
                      )}
                    </span>
                    <span className="text-[#4A5D52]">Free over $60</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E7F5EC] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${promoCode === 'FREESHIP' ? 100 : progressPct}%` }}
                      transition={{ duration: 0.4 }}
                      className="h-full bg-gradient-to-r from-[#018340] to-[#00A14E] rounded-full"
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 overflow-hidden shadow-xs">
                  <div className="px-6 py-4 bg-[#E7F5EC]/60 border-b border-[#CFEAD9]/25 flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#111C16]">
                      Items ({cart.reduce((s, i) => s + i.quantity, 0)})
                    </span>
                    <button
                      onClick={clearCart}
                      className="text-xs font-semibold text-[#B81D24] hover:underline cursor-pointer"
                    >
                      Clear All
                    </button>
                  </div>

                  <div className="divide-y divide-[#DCEBE2]">
                    {cart.map(({ product, quantity }) => (
                      <div
                        key={product.id}
                        className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-5"
                      >
                        <Link
                          to={`/products/${product.slug}`}
                          className="w-24 h-24 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/25 p-2 flex items-center justify-center shrink-0"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-auto object-contain"
                          />
                        </Link>

                        <div className="flex-1 min-w-0">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#018340]">
                            {product.category} · {product.weight}
                          </span>
                          <Link to={`/products/${product.slug}`}>
                            <h3 className="font-serif text-lg font-bold text-[#111C16] hover:text-[#018340] transition-colors">
                              {product.name}
                            </h3>
                          </Link>
                          <p className="text-xs text-[#4A5D52] mt-0.5">
                            ${product.price.toFixed(2)} AUD each
                          </p>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-5">
                          <div className="inline-flex items-center rounded-full border border-[#CFEAD9]/60 bg-[#F8FBF9] px-1.5 py-1">
                            <button
                              onClick={() => updateQuantity(product.id, quantity - 1)}
                              className="p-1.5 hover:text-[#018340] cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-bold">{quantity}</span>
                            <button
                              onClick={() => updateQuantity(product.id, quantity + 1)}
                              className="p-1.5 hover:text-[#018340] cursor-pointer"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <div className="text-right min-w-[90px]">
                            <p className="font-serif text-lg font-bold text-[#111C16]">
                              ${(product.price * quantity).toFixed(2)}
                            </p>
                            <p className="text-[10px] text-[#4A5D52]">AUD</p>
                          </div>

                          <button
                            onClick={() => removeFromCart(product.id)}
                            className="p-2 rounded-full text-[#4A5D52] hover:text-[#B81D24] hover:bg-[#F8FBF9] transition-colors cursor-pointer"
                            aria-label={`Remove ${product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Order Notes */}
                <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 p-6 shadow-xs">
                  <label className="block font-serif text-base font-bold text-[#111C16] mb-2">
                    Delivery & Milling Notes (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="e.g. Leave at front porch, call on arrival, or preferred grind batch notes..."
                    className="w-full px-4 py-3 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                  />
                </div>

                {/* Saved Wishlist Items */}
                {savedProducts.length > 0 && (
                  <div className="bg-[#E7F5EC] rounded-3xl border border-[#CFEAD9]/40 p-6">
                    <h3 className="font-serif text-lg font-bold text-[#111C16] flex items-center gap-2 mb-4">
                      <Heart className="w-4 h-4 text-[#B81D24] fill-current" />
                      Your Saved Wishlist Items
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {savedProducts.map((p) => (
                        <div
                          key={p.id}
                          className="flex items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-[#CFEAD9]/30"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img src={p.image} alt={p.name} className="w-12 h-12 object-contain" />
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-[#111C16] truncate">{p.name}</p>
                              <p className="text-xs text-[#018340] font-semibold">${p.price.toFixed(2)} AUD</p>
                            </div>
                          </div>
                          <button
                            onClick={() => addToCart(p, 1)}
                            className="px-3 py-1.5 rounded-full bg-[#018340] text-white text-xs font-bold shrink-0 cursor-pointer"
                          >
                            Move to Cart
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Frequently Bought Together */}
                {upsells.length > 0 && (
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#111C16] mb-4 flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#00A14E]" />
                      Complete Your Indian Pantry
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {upsells.map((p) => (
                        <div
                          key={p.id}
                          className="bg-white rounded-2xl border border-[#CFEAD9]/30 p-4 flex items-center gap-3"
                        >
                          <img src={p.image} alt={p.name} className="w-14 h-14 object-contain shrink-0" />
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-[#111C16] truncate">{p.name}</p>
                            <p className="text-xs text-[#018340] font-bold mt-0.5">${p.price.toFixed(2)}</p>
                            <button
                              onClick={() => addToCart(p, 1)}
                              className="mt-2 text-[11px] font-bold uppercase tracking-wider text-[#018340] hover:underline cursor-pointer"
                            >
                              + Quick Add
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT: Order Summary */}
              <div className="lg:col-span-4">
                <div className="bg-white rounded-3xl border-2 border-[#CFEAD9]/50 p-6 shadow-md sticky top-28 space-y-5">
                  <h2 className="font-serif text-2xl font-bold text-[#111C16]">
                    Order Summary
                  </h2>

                  {/* Region Toggle */}
                  <div>
                    <p className="text-xs font-bold uppercase text-[#4A5D52] mb-2">
                      Delivery Region
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Melbourne', 'Sydney'] as const).map((r) => (
                        <button
                          key={r}
                          onClick={() => setRegion(r)}
                          className={`py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                            region === r
                              ? 'bg-[#018340] text-white border-[#018340]'
                              : 'bg-[#F8FBF9] text-[#111C16] border-[#CFEAD9]/40'
                          }`}
                        >
                          {r}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Promo Code */}
                  <form onSubmit={handleApplyPromo} className="space-y-2">
                    <label className="block text-xs font-bold uppercase text-[#4A5D52]">
                      Promo Code (Try PURE10 or FREESHIP)
                    </label>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag className="w-3.5 h-3.5 text-[#4A5D52] absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={codeInput}
                          onChange={(e) => setCodeInput(e.target.value)}
                          placeholder="Enter code"
                          className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-xs focus:outline-none focus:border-[#018340]"
                        />
                      </div>
                      <button
                        type="submit"
                        className="px-4 py-2.5 rounded-xl bg-[#018340] text-white text-xs font-bold hover:bg-[#018340] transition-colors cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoCode && (
                      <div className="flex items-center justify-between text-xs bg-[#018340]/10 text-[#018340] px-3 py-2 rounded-xl font-semibold">
                        <span className="inline-flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Code {promoCode} active
                        </span>
                        <button
                          type="button"
                          onClick={removePromoCode}
                          className="underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                    {promoMsg && !promoCode && (
                      <p className={`text-xs ${promoMsg.ok ? 'text-[#018340]' : 'text-[#B81D24]'}`}>
                        {promoMsg.text}
                      </p>
                    )}
                  </form>

                  {/* Totals */}
                  <div className="pt-4 border-t border-[#DCEBE2] space-y-2.5 text-sm">
                    <div className="flex justify-between text-[#4A5D52]">
                      <span>Subtotal</span>
                      <span className="font-semibold text-[#111C16]">
                        ${cartSubtotal.toFixed(2)} AUD
                      </span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#018340]">
                        <span>Discount ({promoCode})</span>
                        <span className="font-semibold">
                          -${discountAmount.toFixed(2)} AUD
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#4A5D52]">
                      <span>{region} Delivery</span>
                      <span className="font-semibold text-[#111C16]">
                        {deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)} AUD`}
                      </span>
                    </div>
                    <div className="pt-3 border-t border-[#CFEAD9]/30 flex justify-between items-baseline">
                      <span className="font-serif text-lg font-bold text-[#111C16]">
                        Total
                      </span>
                      <div className="text-right">
                        <span className="font-serif text-2xl font-bold text-[#018340]">
                          ${cartTotal.toFixed(2)}
                        </span>
                        <span className="text-xs text-[#4A5D52] ml-1">AUD</span>
                        <p className="text-[10px] text-[#4A5D52]">Includes GST</p>
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/checkout"
                    className="w-full py-4 px-6 rounded-full bg-[#018340] hover:bg-[#006B34] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all hover:-translate-y-0.5"
                  >
                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
