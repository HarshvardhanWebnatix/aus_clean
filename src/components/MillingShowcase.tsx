import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CheckCircle2, Wheat } from 'lucide-react';
import { FadeIn } from './MotionPrimitives';

const CHAPTERS = [
  {
    step: '01',
    tag: 'Australian Harvest',
    title: 'Single-Origin Grain Selection',
    desc: 'We partner directly with trusted Australian farms to source plump, high-protein wheat, pure chana dal, and ancient millets—never stale imports.',
    image: '/images/products/wheat-grain-25kg.png',
    caption: 'Cleaned Australian Whole Wheat · 25kg',
    badge: '100% Australian Grown',
  },
  {
    step: '02',
    tag: 'Purity & Grading',
    title: 'Triple-Pass Automated Cleaning',
    desc: 'Before touching a single millstone, every batch passes through de-stoners, aspirators, magnetic separators, and gravity graders.',
    image: '/images/products/besan-1kg.png',
    caption: '100% Pure Chana Dal Besan · Zero Fillers',
    badge: 'Zero Fillers',
  },
  {
    step: '03',
    tag: 'Traditional Craft',
    title: 'Cool Slow Stone-Milling',
    desc: 'Unlike high-speed steel rollers that scorch nutrients, our stone chakki grinds slowly at low temperatures to preserve natural bran, wheat germ, and aroma.',
    image: '/images/products/fine-chakki-atta.jpeg',
    caption: 'Fine Chakki Atta · 0% Maida',
    badge: 'Fine & Coarse Grinds',
  },
  {
    step: '04',
    tag: 'Bayswater Facility',
    title: 'Zero-Touch Hygienic Packing',
    desc: 'Our automated Melbourne line seals every pack with zero human touch—producing 450+ tons monthly while locking in fresh-milled softness.',
    image: '/images/products/chakki-atta-10kg.png',
    caption: 'Signature Chakki Atta · 10kg Family Pack',
    badge: '450+ Tons / Month',
  },
];

export const MillingShowcase: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = CHAPTERS[activeIdx];

  return (
    <section className="py-18 sm:py-22 bg-[#F2FAF5] text-[#111C16] border-y border-[#DCEBE2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeIn className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#CFEAD9]">
          <div className="max-w-2xl space-y-2.5">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#018340]">
              <Wheat className="w-4 h-4 text-[#00A14E]" /> Bayswater Milling Standard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111C16]">
              From Australian Harvest to{' '}
              <span className="text-[#018340]">Freshly Sealed Bags</span>
            </h2>
          </div>

          <div className="max-w-md space-y-3">
            <p className="text-sm text-[#4A5D52] leading-relaxed">
              Based in Bayswater, Melbourne,{' '}
              <strong className="text-[#111C16]">Aus Pure Foods</strong> (Allied Group Pty Ltd) brings together the 25+ year legacy of{' '}
              <strong className="text-[#111C16]">Kissan Agro Foods</strong> and strict Australian grain grading.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#018340] hover:text-[#00A14E] transition-colors"
            >
              Meet Our Founders & Mill <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Clean Step Selector */}
          <div className="lg:col-span-6 space-y-3">
            {CHAPTERS.map((item, idx) => {
              const isActive = activeIdx === idx;
              return (
                <button
                  key={item.step}
                  onClick={() => setActiveIdx(idx)}
                  className={`w-full text-left p-5 rounded-xl border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white border-[#018340] shadow-sm'
                      : 'bg-white/70 border-[#DCEBE2] hover:bg-white hover:border-[#00A14E]'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`font-serif text-xl font-bold leading-none mt-0.5 ${
                        isActive ? 'text-[#018340]' : 'text-[#00A14E]/60'
                      }`}
                    >
                      {item.step}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#018340]">
                          {item.tag}
                        </span>
                        <span className="text-[11px] font-semibold text-[#4A5D52]">
                          {item.badge}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-bold text-[#111C16] mt-1">
                        {item.title}
                      </h3>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24 }}
                            className="overflow-hidden"
                          >
                            <p className="text-sm text-[#4A5D52] mt-2 leading-relaxed">
                              {item.desc}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Crisp Light Stage */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-white p-7 sm:p-9 border border-[#CFEAD9] shadow-sm">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-full flex items-center justify-between text-xs mb-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#E5F5EC] text-[#018340] font-bold uppercase tracking-wider">
                      <CheckCircle2 className="w-3.5 h-3.5" /> {current.badge}
                    </span>
                    <span className="font-mono text-sm font-bold text-[#00A14E]">
                      {current.step} / 04
                    </span>
                  </div>

                  <div className="w-full aspect-[4/3] rounded-xl bg-[#F8FBF9] p-6 flex items-center justify-center border border-[#DCEBE2]">
                    <img
                      src={current.image}
                      alt={current.caption}
                      loading="lazy"
                      decoding="async"
                      className="max-h-56 sm:max-h-64 w-auto object-contain mix-blend-multiply"
                    />
                  </div>

                  <p className="font-serif text-lg font-bold text-[#111C16] mt-5">
                    {current.caption}
                  </p>
                  <p className="text-xs text-[#4A5D52] mt-1 max-w-md">
                    Milled and sealed in our Bayswater, Melbourne facility for maximum freshness.
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
