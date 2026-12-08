import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface PantryCategoryItem {
  num: string;
  name: string;
  shortName: string;
  filterCategory: string;
  count: string;
  priceFrom: string;
  millingNote: string;
  img: string;
  secondaryImg: string;
  weights: string[];
  varieties: string[];
}

const PANTRY_CATEGORIES: PantryCategoryItem[] = [
  {
    num: '01',
    name: 'Atta & Flours',
    shortName: 'Atta & Flours',
    filterCategory: 'Atta & Flours',
    count: '12 Stone-Milled Varieties',
    priceFrom: 'From $4.99 AUD',
    millingNote:
      'Slow Australian stone-chakki milling preserves natural germ oil and wheat sweetness so rotis stay soft for hours—0% maida or bleaching agents.',
    img: '/images/products/chakki-atta-10kg.png',
    secondaryImg: '/images/products/coarse-atta-10kg.png',
    weights: ['1kg', '5kg', '10kg'],
    varieties: ['Fine Chakki Atta', 'Coarse Bati Atta', 'Bhakri Atta', 'Makki, Bajra & Ragi'],
  },
  {
    num: '02',
    name: 'Besan & Laddoo',
    shortName: 'Besan & Laddoo',
    filterCategory: 'Besan & Laddoo',
    count: '4 Pure Chana Dal Varieties',
    priceFrom: 'From $4.99 AUD',
    millingNote:
      '100% split chickpea dal with zero pea starch fillers—delivers vibrant golden batter in pakoras and authentic danedar texture for laddoo.',
    img: '/images/products/besan-laddoo-2kg.png',
    secondaryImg: '/images/products/besan-1kg.png',
    weights: ['1kg', '2kg', '5kg'],
    varieties: ['Pure Fine Besan', 'Danedar Laddoo Besan', '5kg Catering Pack'],
  },
  {
    num: '03',
    name: 'Whole Grains',
    shortName: 'Whole Grains',
    filterCategory: 'Whole Grains',
    count: '4 Triple-Cleaned Sacks',
    priceFrom: 'From $17.99 AUD',
    millingNote:
      'Gravity-sorted and machine-cleaned whole Australian kernels ready for soaking, sprouting, steaming, or fresh home grinding.',
    img: '/images/products/wheat-grain-25kg.png',
    secondaryImg: '/images/products/ragi-grain-5kg.png',
    weights: ['5kg', '25kg'],
    varieties: ['25kg Whole Wheat', 'Ragi Finger Millet', 'Jawar', 'Pearl Bajra'],
  },
  {
    num: '04',
    name: 'Spices & Seeds',
    shortName: 'Spices & Seeds',
    filterCategory: 'Spices & Seeds',
    count: '3 Cold-Ground Aromatics',
    priceFrom: 'From $9.99 AUD',
    millingNote:
      'Low-temperature batch grinding retains natural essential oils, deep aroma, and colour without artificial dyes or fillers.',
    img: '/images/products/turmeric-powder.png',
    secondaryImg: '/images/products/coriander-powder.png',
    weights: ['1kg', '2kg'],
    varieties: ['Haldi Turmeric', 'Dhaniya Coriander', 'Bold Cumin Jeera'],
  },
  {
    num: '05',
    name: 'Basmati Rice',
    shortName: 'Basmati Rice',
    filterCategory: 'Rice',
    count: 'Aged Extra-Long 5kg',
    priceFrom: 'Only $18.99 AUD',
    millingNote:
      'Naturally aged vintage long grains that elongate cleanly when steamed with non-sticky separation and delicate aroma.',
    img: '/images/products/basmati-rice-5kg.png',
    secondaryImg: '/images/products/jeera-1kg.png',
    weights: ['5kg'],
    varieties: ['Aged Extra-Long 5kg', 'Daily Kitchen & Biryani Grade'],
  },
];

export const PantryCategoryConcepts: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PANTRY_CATEGORIES[activeIdx];

  return (
    <section className="py-16 sm:py-20 bg-white border-b border-[#DCEBE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DCEBE2] mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#018340]">
              25+ Australian Milled Staples
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111C16] mt-1.5">
              Shop by Pantry Category
            </h2>
          </div>

          <Link
            to="/rate-list"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#018340] hover:text-[#00A14E] transition-colors shrink-0"
          >
            <span>View Official Rate List</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Clean Crisp Category Tabs Matched to Exact Logo Green */}
        <div className="flex flex-wrap gap-2 mb-8">
          {PANTRY_CATEGORIES.map((cat, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={cat.name}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#018340] text-white border-[#018340] shadow-xs'
                    : 'bg-[#F2FAF5] text-[#111C16] border-[#CFEAD9] hover:border-[#00A14E]'
                }`}
              >
                {cat.shortName}
              </button>
            );
          })}
        </div>

        {/* Calm Structured 2-Column Category Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-[#F8FBF9] border border-[#DCEBE2] p-6 sm:p-10"
          >
            {/* Left Category Information */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-md bg-[#E5F5EC] text-[#018340] text-xs font-bold">
                  {current.count}
                </span>
                <span className="px-3 py-1 rounded-md bg-white border border-[#CFEAD9] text-xs font-bold text-[#111C16]">
                  {current.priceFrom}
                </span>
              </div>

              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#111C16]">
                {current.name}
              </h3>

              <p className="text-sm sm:text-base text-[#4A5D52] leading-relaxed">
                {current.millingNote}
              </p>

              <div className="space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#018340]">
                  Popular Varieties
                </p>
                <div className="flex flex-wrap gap-2">
                  {current.varieties.map((v) => (
                    <span
                      key={v}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#DCEBE2] text-xs font-medium text-[#111C16]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#00A14E]" />
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Link
                  to={`/products?category=${encodeURIComponent(current.filterCategory)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#018340] hover:bg-[#00A14E] text-white text-sm font-semibold transition-colors"
                >
                  <span>Browse {current.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="flex items-center gap-1.5 text-xs text-[#4A5D52]">
                  <span>Sizes:</span>
                  {current.weights.map((w) => (
                    <span
                      key={w}
                      className="px-2 py-1 rounded bg-white border border-[#DCEBE2] font-mono font-bold text-[#111C16]"
                    >
                      {w}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Clean Product Pairing Stage */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-white border border-[#DCEBE2] p-5 flex flex-col items-center justify-center min-h-[240px]">
                <img
                  src={current.img}
                  alt={current.name}
                  loading="lazy"
                  decoding="async"
                  className="max-h-48 w-auto object-contain mix-blend-multiply"
                />
                <span className="mt-3 text-xs font-semibold text-[#4A5D52]">
                  Lead Pack
                </span>
              </div>
              <div className="rounded-xl bg-[#E5F5EC]/60 border border-[#CFEAD9] p-5 flex flex-col items-center justify-center min-h-[240px]">
                <img
                  src={current.secondaryImg}
                  alt={`${current.name} alternate pack`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-48 w-auto object-contain mix-blend-multiply"
                />
                <span className="mt-3 text-xs font-semibold text-[#018340]">
                  Popular Pairing
                </span>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
