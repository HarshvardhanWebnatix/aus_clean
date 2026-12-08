import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, Send } from 'lucide-react';
import { BRAND_INFO } from '../data/content';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { pushToast } = useStore();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    pushToast(`Subscribed ${email} for Aus Pure Recipes & Fresh Batch alerts!`);
    setEmail('');
  };

  return (
    <footer className="bg-[#018340] text-white border-t-4 border-[#00A14E]">
      {/* Newsletter Strip in Fresh Light-Green Wash */}
      <div className="bg-[#006B34]/75 border-b border-[#00A14E]/45">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#E5F5EC]">
              Fresh Mill Journal & Offer Alerts
            </span>
            <h3 className="font-serif text-2xl font-bold text-white mt-1">
              Get 10% Off Your First Pantry Order (Code: PURE10)
            </h3>
          </div>
          <form onSubmit={handleSubscribe} className="flex w-full md:w-auto gap-2">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address..."
              className="flex-1 md:w-72 px-4 py-3 rounded-lg bg-white text-sm text-[#111C16] placeholder:text-[#4A5D52] focus:outline-none focus:ring-2 focus:ring-[#00A14E]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-3 rounded-lg bg-[#00A14E] hover:bg-white hover:text-[#018340] text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors shrink-0"
            >
              <Send className="w-3.5 h-3.5" /> Subscribe
            </button>
          </form>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand Column */}
        <div className="space-y-4">
          <img
            src="/images/brand/logo.png"
            alt="Aus Pure Foods"
            loading="lazy"
            decoding="async"
            className="h-14 w-auto object-contain bg-white rounded-xl px-3 py-1.5"
          />
          <p className="text-sm text-[#E5F5EC] leading-relaxed">
            Dedicated to delivering freshly stone-milled Chakki Atta, pure Chana Dal Besan, and ancient grains—combining Indian milling heritage with 100% Australian wheat.
          </p>
          <p className="text-xs font-semibold tracking-wider uppercase text-white/90">
            {BRAND_INFO.legalName}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="font-serif text-lg font-semibold text-white mb-4">
            Explore
          </h3>
          <ul className="space-y-2.5 text-sm text-[#E5F5EC]">
            {[
              { to: '/', label: 'Home' },
              { to: '/products', label: 'All Products' },
              { to: '/rate-list', label: 'Rate List' },
              { to: '/suburbs', label: 'Delivery Suburbs' },
              { to: '/about', label: 'About Our Mill' },
              { to: '/recipes', label: 'Traditional Recipes' },
              { to: '/blog', label: 'Nutrition Journal' },
              { to: '/account', label: 'My Account & Orders' },
              { to: '/contact', label: 'Wholesale & Contact' },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="hover:text-white hover:underline transition-colors inline-flex items-center gap-1"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="font-serif text-lg font-semibold text-white mb-4">
            Bayswater Mill & Office
          </h3>
          <ul className="space-y-3 text-sm text-[#E5F5EC]">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-white shrink-0 mt-0.5" />
              <a
                href={BRAND_INFO.socials.maps}
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors"
              >
                {BRAND_INFO.address}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-white shrink-0" />
              <a
                href={`tel:${BRAND_INFO.phonePrimary.replace(/\s+/g, '')}`}
                className="hover:text-white transition-colors"
              >
                {BRAND_INFO.phonePrimary}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-white shrink-0" />
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="hover:text-white transition-colors"
              >
                {BRAND_INFO.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Delivery & Social */}
        <div className="space-y-4">
          <h3 className="font-serif text-lg font-semibold text-white">
            Delivering Fresh Across
          </h3>
          <p className="text-sm text-[#E5F5EC] leading-relaxed">
            Greater Melbourne (VIC) & Western Sydney (NSW), plus nationwide wholesale & international export.
          </p>
          <Link
            to="/suburbs"
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white bg-[#00A14E] hover:bg-white hover:text-[#018340] px-4 py-2.5 rounded-lg transition-colors"
          >
            View All Suburbs <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <div className="flex items-center gap-3 pt-2">
            <a
              href={BRAND_INFO.socials.facebook}
              target="_blank"
              rel="noreferrer"
              aria-label="Facebook"
              className="p-2.5 rounded-lg bg-[#006B34] hover:bg-[#00A14E] text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 9H16V6h-2.5C11.6 6 10 7.6 10 9.5V11H8v3h2v7h3v-7h2.3l.7-3H13v-1.5c0-.3.2-.5.5-.5z" />
              </svg>
            </a>
            <a
              href={BRAND_INFO.socials.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="p-2.5 rounded-lg bg-[#006B34] hover:bg-[#00A14E] text-white transition-colors"
            >
              <svg className="w-4 h-4 stroke-current fill-none" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={BRAND_INFO.socials.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="p-2.5 rounded-lg bg-[#006B34] hover:bg-[#00A14E] text-white transition-colors"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9A28 28 0 0 0 2 12a28 28 0 0 0 .4 4.8 2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9A28 28 0 0 0 22 12a28 28 0 0 0-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#00A14E]/35 py-5 px-4 text-center text-xs text-[#E5F5EC]">
        © {new Date().getFullYear()} {BRAND_INFO.legalName} — {BRAND_INFO.name}. All Rights Reserved.
      </div>
    </footer>
  );
};
