import React, { useState, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  Leaf,
  ShieldCheck,
  Wheat,
  Quote,
  XCircle,
  Star,
  ShoppingBag,
  MessageCircle,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BRAND_INFO, TESTIMONIALS } from '../data/content';
import { ProductCard } from '../components/ProductCard';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { DeferredViewportSection } from '../components/DeferredViewportSection';
import { FadeIn, PageTransition } from '../components/MotionPrimitives';
import { useStore } from '../context/StoreContext';

const MillingShowcase = lazy(() =>
  import('../components/MillingShowcase').then((m) => ({ default: m.MillingShowcase }))
);
const PantryCategoryConcepts = lazy(() =>
  import('../components/PantryCategoryConcepts').then((m) => ({
    default: m.PantryCategoryConcepts,
  }))
);

export const HomePage: React.FC = () => {
  const { region, addToCart } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);
  const [activeFlourIdx, setActiveFlourIdx] = useState(0);
  const [heroPackIdx, setHeroPackIdx] = useState(0);

  const HERO_FEATURED_PACKS = [
    {
      id: 'chakki-atta-10kg',
      slug: 'chakki-atta-10kg',
      label: 'Signature Pack',
      name: 'Chakki Atta · 10kg',
      price: '$14.99 AUD',
      image: '/images/brand/hero-bag.png',
    },
    {
      id: 'besan-1kg',
      slug: 'besan-1kg',
      label: '100% Chana Dal',
      name: 'Pure Besan · 1kg',
      price: '$4.99 AUD',
      image: '/images/products/besan-1kg.png',
    },
    {
      id: 'basmati-rice-5kg',
      slug: 'basmati-rice-5kg',
      label: 'Extra Long Grain',
      name: 'Basmati Rice · 5kg',
      price: '$18.99 AUD',
      image: '/images/products/basmati-rice-5kg.png',
    },
    {
      id: 'besan-laddoo-1kg',
      slug: 'besan-laddoo-1kg',
      label: 'Danedar Coarse',
      name: 'Besan Laddoo · 1kg',
      price: '$5.99 AUD',
      image: '/images/products/besan-laddoo-1kg.png',
    },
    {
      id: 'coarse-atta-10kg',
      slug: 'coarse-atta-10kg',
      label: 'Stone-Milled',
      name: 'Coarse Atta · 10kg',
      price: '$14.99 AUD',
      image: '/images/products/coarse-atta-10kg.png',
    },
  ];

  const activeHeroPack = HERO_FEATURED_PACKS[heroPackIdx];
  const matchedCatalogProduct =
    PRODUCTS.find((p) => p.id === activeHeroPack.id) || PRODUCTS[1];

  const flourGuide = [
    {
      name: 'Fine Chakki Atta',
      grind: 'Silky Fine Stone-Grind',
      bestFor: 'Soft Phulkas, Rotis, Parathas & Pooran Poli',
      nutrition: 'High Natural Bran · 0% Maida · High Water Absorption',
      note: 'Slow stone-milled to keep rotis soft in your lunchbox even hours later.',
      slug: 'fine-chakki-atta',
      image: '/images/products/fine-chakki-atta.jpeg',
      softness: 98,
      fibre: 94,
    },
    {
      name: 'Coarse Atta',
      grind: 'Hearty Coarse Stone-Grind',
      bestFor: 'Dal Bati, Churma, Tandoori Roti & Rustic Loaves',
      nutrition: 'Extra Bran Texture · 100% Australian Wheat',
      note: 'Retains maximum kernel structure for a rich, nutty bite.',
      slug: 'coarse-atta-10kg',
      image: '/images/products/coarse-atta-10kg.png',
      softness: 88,
      fibre: 99,
    },
    {
      name: 'Bhakri Atta',
      grind: 'Authentic Granular Bhakri Grade',
      bestFor: 'Crisp Maharashtrian & Gujarati Bhakris',
      nutrition: 'Zero Preservatives · High Dietary Fibre',
      note: 'Engineered so bhakris roast crisp on the tawa without crumbling.',
      slug: 'bhakri-atta',
      image: '/images/products/bhakri-atta.jpg',
      softness: 84,
      fibre: 96,
    },
    {
      name: 'Pure Chana Dal Besan',
      grind: 'Micro-Fine & Danedar Coarse Grades',
      bestFor: 'Kadhi Pakora, Dhokla, Chilla & Besan Laddoo',
      nutrition: '100% Pure Chana Dal · Rich Plant Protein',
      note: 'Never blended with split peas—vibrant golden hue and crisp fry.',
      slug: 'besan-1kg',
      image: '/images/products/besan-1kg.png',
      softness: 95,
      fibre: 92,
    },
  ];
  const activeFlour = flourGuide[activeFlourIdx];

  const marqueeItems = [
    '100% Australian Grown Wheat',
    '0% Maida Guarantee',
    '450+ Tons Monthly Capacity',
    'Traditional Stone-Milled Chakki',
    'Zero Human Touch Automated Plant',
    '100% Pure Chana Dal Besan',
    'Fresh Delivery Across Melbourne & Sydney',
  ];

  return (
    <PageTransition>
      {/* CLEAN DAYLIGHT RETAIL HERO MATCHED TO EXACT LOGO GREENS */}
      <section className="bg-gradient-to-br from-[#F2FAF5] via-white to-[#E5F5EC] border-b border-[#DCEBE2] py-12 sm:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Crisp Copy */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-md bg-[#E5F5EC] border border-[#CFEAD9] text-[#018340] text-xs font-bold uppercase tracking-wider">
              <Wheat className="w-3.5 h-3.5 text-[#00A14E]" />
              100% Australian Grown & Stone-Milled
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-[#111C16] leading-[1.1] tracking-tight">
              Pure Stone-Milled{' '}
              <span className="text-[#018340]">Chakki Atta</span> & Whole Grains.
            </h1>

            <p className="text-base sm:text-lg text-[#4A5D52] max-w-xl leading-relaxed">
              Milled fresh at our Bayswater, VIC plant with 25+ years of heritage. Our{' '}
              <strong className="text-[#111C16]">0% Maida</strong> Atta and{' '}
              <strong className="text-[#111C16]">100% Chana Dal Besan</strong> bring homemade taste straight to kitchens across{' '}
              <span className="font-semibold text-[#018340] underline decoration-[#00A14E] underline-offset-4">
                {region}
              </span>
              .
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#018340] hover:bg-[#00A14E] text-white font-semibold text-sm shadow-xs transition-colors"
              >
                <span>Explore All Products</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/rate-list"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-white border border-[#CFEAD9] hover:border-[#018340] text-[#111C16] hover:text-[#018340] font-semibold text-sm transition-colors"
              >
                Official Rate List
              </Link>
            </div>

            {/* Clean Structured Stats Strip */}
            <div className="pt-5 border-t border-[#DCEBE2] grid grid-cols-3 gap-6 max-w-md">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#018340]">
                  <AnimatedCounter target={450} suffix="T" />
                </p>
                <p className="text-xs text-[#4A5D52] mt-0.5">Monthly Capacity</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#018340]">
                  0%
                </p>
                <p className="text-xs text-[#4A5D52] mt-0.5">Maida or Fillers</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-[#018340]">
                  <AnimatedCounter target={25} suffix="+" />
                </p>
                <p className="text-xs text-[#4A5D52] mt-0.5">Years Heritage</p>
              </div>
            </div>
          </div>

          {/* Right Crisp Framed Product Stage (Clean Commercial Retail Presentation) */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white border border-[#CFEAD9] shadow-sm overflow-hidden">
              <div className="relative h-[340px] sm:h-[380px] bg-gradient-to-b from-[#F2FAF5] to-white flex items-center justify-center p-6 overflow-hidden">
                <img
                  src="/images/hero/hero-wheat-field.jpg"
                  alt="Australian wheat harvest backdrop"
                  decoding="async"
                  fetchPriority="high"
                  className="absolute inset-0 w-full h-full object-cover opacity-15"
                />
                <motion.img
                  key={activeHeroPack.id}
                  src={activeHeroPack.image}
                  alt={activeHeroPack.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.28 }}
                  decoding="async"
                  fetchPriority="high"
                  className="relative z-10 max-h-[280px] sm:max-h-[310px] w-auto object-contain drop-shadow-xl"
                />
              </div>

              {/* Clean Active Product Bar */}
              <div className="px-5 py-4 bg-white border-t border-[#DCEBE2] flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00A14E]">
                    {activeHeroPack.label}
                  </span>
                  <p className="font-serif text-lg font-bold text-[#111C16]">
                    {activeHeroPack.name}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Link
                    to={`/products/${activeHeroPack.slug}`}
                    className="px-4 py-2 rounded-lg bg-[#E5F5EC] hover:bg-[#00A14E] text-[#018340] hover:text-white text-xs font-bold transition-colors"
                  >
                    {activeHeroPack.price}
                  </Link>
                  <button
                    type="button"
                    onClick={() => addToCart(matchedCatalogProduct, 1)}
                    aria-label={`Add ${activeHeroPack.name} to cart`}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#018340] hover:bg-[#006B34] text-white text-xs font-bold transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </button>
                </div>
              </div>

              {/* Compact 5-Pack Switcher Strip */}
              <div className="px-5 py-3 bg-[#F8FBF9] border-t border-[#DCEBE2] flex flex-wrap gap-1.5 justify-center">
                {HERO_FEATURED_PACKS.map((pack, idx) => {
                  const active = idx === heroPackIdx;
                  return (
                    <button
                      key={pack.id}
                      type="button"
                      onClick={() => setHeroPackIdx(idx)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#018340] text-white'
                          : 'bg-white border border-[#DCEBE2] text-[#111C16] hover:border-[#00A14E]'
                      }`}
                    >
                      <img
                        src={pack.image}
                        alt={pack.name}
                        loading="lazy"
                        decoding="async"
                        className="w-4 h-4 object-contain"
                      />
                      <span>
                        {pack.name.split('·')[0].trim().split(' ').slice(0, 2).join(' ')}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXACT LOGO GREEN MARQUEE STRIP */}
      <div className="bg-[#018340] text-white py-2.5 overflow-hidden">
        <div className="animate-marquee">
          {[...marqueeItems, ...marqueeItems].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 mx-6 text-xs font-semibold uppercase tracking-widest whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E5F5EC]" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* CLEAN QUALITY PILLARS */}
      <section className="bg-white py-9 border-b border-[#DCEBE2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: Wheat, title: 'Traditional Stone Grinded', sub: 'Fine & Coarse varieties' },
            { icon: Factory, title: 'Fully Automated Plant', sub: 'Zero human touch hygiene' },
            { icon: ShieldCheck, title: '0% Maida Guarantee', sub: '100% pure whole grain' },
            { icon: Leaf, title: 'Australian Grown', sub: 'Freshly milled in Bayswater' },
          ].map((item, idx) => (
            <div key={idx} className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-[#E5F5EC] border border-[#CFEAD9] flex items-center justify-center text-[#018340] shrink-0">
                <item.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-serif text-sm font-bold text-[#111C16]">
                  {item.title}
                </h3>
                <p className="text-xs text-[#4A5D52]">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PANTRY CATEGORY SHOWCASE (LAZY-MOUNTED ON SCROLL) */}
      <DeferredViewportSection minHeight={480}>
        <PantryCategoryConcepts />
      </DeferredViewportSection>

      {/* FEATURED PRODUCTS */}
      <section className="py-18 bg-[#F8FBF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#018340]">
                Freshly Packed Pantry Staples
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111C16] mt-1.5">
                Pure, Wholesome & Ready for Your Kitchen
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#018340] hover:text-[#00A14E] transition-colors shrink-0"
            >
              View All 25 Products <ArrowRight className="w-4 h-4" />
            </Link>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product, i) => (
              <FadeIn key={product.id} delay={i * 0.04}>
                <ProductCard product={product} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE 4-STAGE MILLING SHOWCASE (LAZY-MOUNTED ON SCROLL) */}
      <DeferredViewportSection minHeight={560}>
        <MillingShowcase />
      </DeferredViewportSection>

      {/* INTERACTIVE FLOUR & MILLING GUIDE */}
      <section className="py-18 bg-white border-b border-[#DCEBE2]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-9">
            <span className="text-xs font-bold uppercase tracking-widest text-[#018340]">
              Interactive Pantry Guide
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111C16] mt-1.5">
              Choose the Right Grind for Every Dish
            </h2>
          </FadeIn>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {flourGuide.map((item, idx) => (
              <button
                key={item.name}
                onClick={() => setActiveFlourIdx(idx)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  activeFlourIdx === idx
                    ? 'bg-[#018340] text-white border-[#018340]'
                    : 'bg-[#F2FAF5] text-[#111C16] border-[#CFEAD9] hover:border-[#00A14E]'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <motion.div
            key={activeFlour.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="max-w-5xl mx-auto rounded-2xl bg-[#F8FBF9] border border-[#CFEAD9] p-7 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-4 flex items-center justify-center bg-white rounded-xl border border-[#DCEBE2] p-6">
              <img
                src={activeFlour.image}
                alt={activeFlour.name}
                loading="lazy"
                decoding="async"
                className="h-48 w-auto object-contain"
              />
            </div>

            <div className="md:col-span-8 space-y-4">
              <span className="inline-block px-3 py-1 rounded-md bg-[#E5F5EC] text-[#018340] text-xs font-bold uppercase">
                {activeFlour.grind}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#111C16]">
                {activeFlour.name}
              </h3>
              <p className="text-sm text-[#4A5D52] leading-relaxed">
                {activeFlour.note}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#111C16] mb-1">
                    <span>Roti / Batter Texture</span>
                    <span className="text-[#018340]">{activeFlour.softness}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white border border-[#DCEBE2] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${activeFlour.softness}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-[#018340] rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs font-bold text-[#111C16] mb-1">
                    <span>Natural Grain Fibre</span>
                    <span className="text-[#00A14E]">{activeFlour.fibre}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-white border border-[#DCEBE2] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${activeFlour.fibre}%` }}
                      transition={{ duration: 0.5 }}
                      className="h-full bg-[#00A14E] rounded-full"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3.5 rounded-xl bg-white border border-[#DCEBE2]">
                  <p className="text-[11px] font-bold uppercase text-[#018340]">
                    Best Suited For
                  </p>
                  <p className="text-xs font-medium text-[#111C16] mt-0.5">
                    {activeFlour.bestFor}
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-[#DCEBE2]">
                  <p className="text-[11px] font-bold uppercase text-[#00A14E]">
                    Milling Profile
                  </p>
                  <p className="text-xs font-medium text-[#111C16] mt-0.5">
                    {activeFlour.nutrition}
                  </p>
                </div>
              </div>

              <Link
                to={`/products/${activeFlour.slug}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#018340] hover:bg-[#00A14E] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Shop {activeFlour.name} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOME KITCHENS vs COMMERCIAL PURITY COMPARISON */}
      <section className="py-18 bg-[#F2FAF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <FadeIn className="rounded-2xl bg-white p-8 sm:p-10 border border-[#DCEBE2] flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#018340]">
                The Pure Difference
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#111C16] mt-2">
                Aus Pure Stone-Milled vs Mass-Market Flours
              </h2>

              <ul className="mt-6 space-y-3.5">
                {[
                  { good: true, text: 'Slow stone-milling keeps natural wheat germ & sweetness intact' },
                  { good: true, text: '100% Australian-grown wheat & pure chana dal—never stale imports' },
                  { good: true, text: '0% Maida, zero bleaching agents, zero chemical softeners' },
                  { good: false, text: 'High-heat roller mills scorch nutrients and strip bran fibre' },
                  { good: false, text: 'Imported batches sit months in shipping containers before opening' },
                ].map((row, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm">
                    {row.good ? (
                      <CheckCircle2 className="w-5 h-5 text-[#018340] shrink-0 mt-0.5" />
                    ) : (
                      <XCircle className="w-5 h-5 text-[#B81D24]/75 shrink-0 mt-0.5" />
                    )}
                    <span className={row.good ? 'text-[#111C16] font-medium' : 'text-[#4A5D52]'}>
                      {row.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCEBE2]">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#018340] hover:underline"
              >
                Explore Our Automated Bayswater Plant <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeIn>

          <FadeIn
            delay={0.08}
            className="rounded-2xl bg-[#018340] text-white p-8 sm:p-10 border border-[#00A14E] flex flex-col justify-between"
          >
            <div>
              <span className="inline-block px-3 py-1 rounded-md bg-[#00A14E] text-white text-xs font-bold uppercase tracking-wider">
                For Homes & Commercial Kitchens
              </span>
              <h2 className="font-serif text-3xl font-bold mt-4 leading-snug">
                Retail Packs (1kg–10kg) & Wholesale Bulk Sacks (25kg)
              </h2>
              <p className="text-sm text-[#E5F5EC] mt-3 leading-relaxed">
                With 450+ tons monthly milling capacity in Bayswater VIC, we serve Australian households, Indian groceries, restaurants, and sweet makers with consistent grain quality.
              </p>

              <div className="grid grid-cols-2 gap-3.5 mt-7">
                {[
                  { val: '25+', lbl: 'Retail & Bulk SKUs' },
                  { val: 'Free $60+', lbl: 'Melbourne & Sydney Delivery' },
                  { val: '0%', lbl: 'Human Touch Packing' },
                  { val: '24/7', lbl: 'WhatsApp Order Support' },
                ].map((stat) => (
                  <div
                    key={stat.lbl}
                    className="p-4 rounded-xl bg-[#006B34]/75 border border-[#00A14E]/45"
                  >
                    <p className="font-serif text-2xl font-bold text-white">
                      {stat.val}
                    </p>
                    <p className="text-xs text-[#E5F5EC] mt-0.5">{stat.lbl}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white hover:bg-[#E5F5EC] text-[#018340] font-bold text-sm transition-colors"
              >
                Request Wholesale Quote
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#00A14E] hover:bg-[#006B34] text-white font-semibold text-sm transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Mill
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="py-18 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#018340]">
              Trusted Across Victoria & NSW
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111C16] mt-1.5">
              Loved by Australian Households & Chefs
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => (
              <FadeIn
                key={t.name}
                delay={idx * 0.06}
                className="rounded-2xl bg-[#F8FBF9] p-7 border border-[#DCEBE2] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#00A14E] mb-4">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <Quote className="w-7 h-7 text-[#CFEAD9] mb-2" />
                  <p className="text-sm text-[#111C16] leading-relaxed">
                    "{t.quote}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#DCEBE2]">
                  <p className="font-serif font-bold text-[#111C16]">{t.name}</p>
                  <p className="text-xs text-[#018340] font-semibold">{t.location}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CLEAN LOGO-GREEN CALLOUT STRIP */}
      <section className="py-14 bg-gradient-to-r from-[#018340] to-[#00A14E] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-7">
          <div className="space-y-1.5 text-center lg:text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E5F5EC]">
              Wholesale · Retailers · Export
            </span>
            <h2 className="font-serif text-3xl font-bold">
              Stock Aus Pure Foods in Your Supermarket or Kitchen
            </h2>
            <p className="text-sm text-[#E5F5EC] max-w-2xl">
              Reliable 450+ tons/month supply from Bayswater, Victoria. Bulk bags, private trade enquiries, and standing Melbourne & Sydney delivery schedules.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              to="/rate-list"
              className="px-6 py-3 rounded-lg bg-white hover:bg-[#E5F5EC] text-[#018340] font-bold text-sm transition-colors"
            >
              Download / View Rate List
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-lg bg-[#006B34] hover:bg-white hover:text-[#018340] text-white font-semibold text-sm transition-colors"
            >
              Contact Trade Team
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
