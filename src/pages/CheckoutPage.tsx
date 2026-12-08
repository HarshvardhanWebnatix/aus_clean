import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Landmark,
  Lock,
  MessageCircle,
  ShieldCheck,
  Truck,
  Banknote,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/content';
import { PageTransition } from '../components/MotionPrimitives';

type PaymentMethod = 'card' | 'payid' | 'cod' | 'whatsapp';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    region,
    cartSubtotal,
    discountAmount,
    deliveryFee,
    cartTotal,
    promoCode,
    orderNotes,
    clearCart,
    recordOrder,
  } = useStore();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card');
  const [deliverySlot, setDeliverySlot] = useState('Morning (8:00 AM – 12:00 PM)');
  const [orderRef, setOrderRef] = useState<string | null>(null);
  const [placedTotal, setPlacedTotal] = useState<number>(0);

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    suburb: '',
    state: region === 'Melbourne' ? 'VIC' : 'NSW',
    postcode: '',
  });

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const ref = `APF-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setPlacedTotal(cartTotal);
    setOrderRef(ref);

    recordOrder({
      id: ref,
      date: new Date().toLocaleDateString('en-AU', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      items: cart.map((c) => ({
        name: c.product.name,
        weight: c.product.weight,
        quantity: c.quantity,
        price: c.product.price,
      })),
      total: cartTotal,
      paymentMethod:
        paymentMethod === 'card'
          ? 'Credit Card'
          : paymentMethod === 'payid'
          ? 'PayID'
          : paymentMethod === 'cod'
          ? 'Cash on Delivery'
          : 'WhatsApp',
      paymentStatus: paymentMethod === 'cod' ? 'Pending COD' : 'Paid',
      deliveryStatus: 'Processing',
      region,
      address: `${form.address}, ${form.suburb} ${form.state} ${form.postcode}`,
    });

    if (paymentMethod === 'whatsapp') {
      const lines = cart.map(
        (i) => `• ${i.product.name} (${i.product.weight}) x ${i.quantity}`
      );
      const msg = `New Order ${ref} (${region}):\n${lines.join('\n')}\nTotal: $${cartTotal.toFixed(
        2
      )} AUD\nDelivery: ${form.address}, ${form.suburb} ${form.state} ${form.postcode} (${deliverySlot})`;
      window.open(
        `https://api.whatsapp.com/send?phone=${BRAND_INFO.whatsappNumber}&text=${encodeURIComponent(
          msg
        )}`,
        '_blank'
      );
    }

    clearCart();
  };

  if (orderRef) {
    return (
      <PageTransition>
        <section className="py-20 bg-[#F8FBF9] min-h-[70vh] flex items-center">
          <div className="max-w-xl mx-auto px-4 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-3xl border-2 border-[#CFEAD9] p-8 sm:p-10 text-center shadow-xl space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-[#018340]/12 text-[#018340] flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <span className="inline-block px-3 py-1 rounded-full bg-[#E7F5EC] text-[#111C16] text-xs font-bold tracking-wider uppercase">
                Order Reference: {orderRef}
              </span>
              <h1 className="font-serif text-3xl font-bold text-[#111C16]">
                Thank You, {form.fullName || 'Valued Customer'}!
              </h1>
              <p className="text-sm text-[#4A5D52] leading-relaxed">
                Your demo order of{' '}
                <strong className="text-[#018340]">
                  ${placedTotal.toFixed(2)} AUD
                </strong>{' '}
                has been confirmed for dispatch from our Bayswater, Melbourne mill to{' '}
                <strong>
                  {form.suburb || region} ({deliverySlot})
                </strong>
                .
              </p>
              <div className="p-4 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/30 text-xs text-[#4A5D52]">
                Confirmation & tracking details will be sent to{' '}
                <strong>{form.email || BRAND_INFO.email}</strong>.
              </div>
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <Link
                  to="/products"
                  className="px-6 py-3 rounded-full bg-[#018340] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#006B34] transition-colors"
                >
                  Continue Shopping
                </Link>
                <Link
                  to="/"
                  className="px-6 py-3 rounded-full border border-[#CFEAD9] text-[#111C16] text-xs font-bold uppercase tracking-wider hover:bg-[#E7F5EC] transition-colors"
                >
                  Back to Home
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </PageTransition>
    );
  }

  return (
    <PageTransition>
      <section className="bg-[#018340] text-[#F2FAF5] py-10 border-b-4 border-[#CFEAD9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8F2D2]">
              Secure Checkout · Aus Pure Foods
            </span>
            <h1 className="font-serif text-3xl font-bold mt-1">
              Complete Your Order
            </h1>
          </div>
          <Link
            to="/cart"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B8F2D2] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Cart
          </Link>
        </div>
      </section>

      <section className="py-12 bg-[#F8FBF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {cart.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 p-10 text-center max-w-lg mx-auto">
              <p className="font-serif text-xl font-bold text-[#111C16]">
                Your cart is currently empty.
              </p>
              <Link
                to="/products"
                className="inline-block mt-5 px-6 py-3 rounded-full bg-[#018340] text-white text-xs font-bold uppercase"
              >
                Shop Products
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handlePlaceOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* LEFT: Delivery & Payment */}
              <div className="lg:col-span-8 space-y-6">
                {/* Step 1: Delivery Details */}
                <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 p-7 shadow-xs space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#018340] text-white text-xs font-bold flex items-center justify-center">
                      1
                    </span>
                    <h2 className="font-serif text-xl font-bold text-[#111C16]">
                      Contact & Delivery Address ({region})
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Ritika Sharma"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        Mobile Number
                      </label>
                      <input
                        required
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+61 4XX XXX XXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="ritika@example.com.au"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                      Street Address
                    </label>
                    <input
                      required
                      type="text"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="14 High Street"
                      className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        Suburb
                      </label>
                      <input
                        required
                        type="text"
                        value={form.suburb}
                        onChange={(e) => setForm({ ...form, suburb: e.target.value })}
                        placeholder={region === 'Melbourne' ? 'Bayswater' : 'Harris Park'}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        State
                      </label>
                      <select
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      >
                        <option value="VIC">VIC</option>
                        <option value="NSW">NSW</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase text-[#4A5D52] mb-1.5">
                        Postcode
                      </label>
                      <input
                        required
                        type="text"
                        value={form.postcode}
                        onChange={(e) => setForm({ ...form, postcode: e.target.value })}
                        placeholder={region === 'Melbourne' ? '3153' : '2150'}
                        className="w-full px-4 py-3 rounded-xl bg-[#F8FBF9] border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                    </div>
                  </div>
                </div>

                {/* Step 2: Delivery Window */}
                <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 p-7 shadow-xs space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#018340] text-white text-xs font-bold flex items-center justify-center">
                      2
                    </span>
                    <h2 className="font-serif text-xl font-bold text-[#111C16]">
                      Preferred Delivery Window
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      'Morning (8:00 AM – 12:00 PM)',
                      'Afternoon (12:00 PM – 5:00 PM)',
                      'Evening (5:00 PM – 8:00 PM)',
                    ].map((slot) => (
                      <button
                        type="button"
                        key={slot}
                        onClick={() => setDeliverySlot(slot)}
                        className={`p-3.5 rounded-2xl border text-left text-xs font-semibold transition-all cursor-pointer ${
                          deliverySlot === slot
                            ? 'bg-[#018340]/10 border-[#018340] text-[#018340]'
                            : 'bg-[#F8FBF9] border-[#CFEAD9]/35 text-[#111C16]'
                        }`}
                      >
                        <Truck className="w-4 h-4 mb-1.5" />
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 3: Payment Method */}
                <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 p-7 shadow-xs space-y-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-[#018340] text-white text-xs font-bold flex items-center justify-center">
                      3
                    </span>
                    <h2 className="font-serif text-xl font-bold text-[#111C16]">
                      Payment Method
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { id: 'card' as const, label: 'Credit / Debit Card', icon: CreditCard },
                      { id: 'payid' as const, label: 'PayID / Bank Transfer', icon: Landmark },
                      { id: 'cod' as const, label: 'Cash on Delivery', icon: Banknote },
                      { id: 'whatsapp' as const, label: 'Confirm via WhatsApp', icon: MessageCircle },
                    ].map((m) => (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id)}
                        className={`p-4 rounded-2xl border flex items-center gap-3 text-sm font-semibold transition-all cursor-pointer ${
                          paymentMethod === m.id
                            ? 'bg-[#018340] text-white border-[#018340] shadow-sm'
                            : 'bg-[#F8FBF9] text-[#111C16] border-[#CFEAD9]/40 hover:border-[#018340]'
                        }`}
                      >
                        <m.icon className="w-4 h-4 shrink-0" />
                        {m.label}
                      </button>
                    ))}
                  </div>

                  {paymentMethod === 'card' && (
                    <div className="p-4 rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9]/40 grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Card Number (Demo Preview)"
                        className="sm:col-span-2 px-4 py-2.5 rounded-xl bg-white border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                      <input
                        type="text"
                        placeholder="MM / YY"
                        className="px-4 py-2.5 rounded-xl bg-white border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                      <input
                        type="text"
                        placeholder="CVC"
                        className="px-4 py-2.5 rounded-xl bg-white border border-[#CFEAD9]/40 text-sm focus:outline-none focus:border-[#018340]"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT: Sticky Summary */}
              <div className="lg:col-span-4">
                <div className="bg-white rounded-3xl border-2 border-[#CFEAD9]/50 p-6 shadow-md sticky top-28 space-y-5">
                  <h2 className="font-serif text-xl font-bold text-[#111C16]">
                    Order Review
                  </h2>

                  <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
                    {cart.map(({ product, quantity }) => (
                      <div key={product.id} className="flex items-center justify-between gap-3 text-xs">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <img src={product.image} alt={product.name} className="w-10 h-10 object-contain rounded-lg bg-[#F8FBF9] p-1" />
                          <div className="min-w-0">
                            <p className="font-semibold text-[#111C16] truncate">{product.name}</p>
                            <p className="text-[#4A5D52]">Qty: {quantity}</p>
                          </div>
                        </div>
                        <span className="font-bold text-[#111C16]">
                          ${(product.price * quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {orderNotes && (
                    <div className="p-3 rounded-xl bg-[#F8FBF9] text-xs text-[#4A5D52]">
                      <strong>Note:</strong> {orderNotes}
                    </div>
                  )}

                  <div className="pt-4 border-t border-[#DCEBE2] space-y-2 text-sm">
                    <div className="flex justify-between text-[#4A5D52]">
                      <span>Subtotal</span>
                      <span>${cartSubtotal.toFixed(2)} AUD</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#018340]">
                        <span>Promo ({promoCode})</span>
                        <span>-${discountAmount.toFixed(2)} AUD</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#4A5D52]">
                      <span>Delivery</span>
                      <span>{deliveryFee === 0 ? 'FREE' : `$${deliveryFee.toFixed(2)} AUD`}</span>
                    </div>
                    <div className="pt-3 border-t border-[#CFEAD9]/30 flex justify-between items-baseline">
                      <span className="font-serif text-lg font-bold text-[#111C16]">Total</span>
                      <span className="font-serif text-2xl font-bold text-[#018340]">
                        ${cartTotal.toFixed(2)} AUD
                      </span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 px-6 rounded-full bg-[#018340] hover:bg-[#006B34] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                  >
                    <Lock className="w-4 h-4" />
                    Place Order · ${cartTotal.toFixed(2)}
                  </button>

                  <p className="text-[11px] text-center text-[#4A5D52] flex items-center justify-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#018340]" />
                    Freshly packed in Bayswater VIC 3153
                  </p>
                </div>
              </div>
            </form>
          )}
        </div>
      </section>
    </PageTransition>
  );
};
