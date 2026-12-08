import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  Search,
  Sparkles,
  Truck,
  X,
} from 'lucide-react';
import {
  BRAND_INFO,
  SUBURB_DIRECTORY,
  type SuburbEntry,
} from '../data/content';
import { useStore } from '../context/StoreContext';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { PageTransition } from '../components/MotionPrimitives';

type ZoneFilter =
  | 'All'
  | 'Melbourne East & Mill Hub'
  | 'Melbourne South-East & Casey'
  | 'Melbourne West & North'
  | 'Western Sydney Metro';

const ZONE_TABS: { id: ZoneFilter; short: string }[] = [
  { id: 'All', short: 'All Areas' },
  { id: 'Melbourne East & Mill Hub', short: 'Melbourne East · Mill HQ' },
  { id: 'Melbourne South-East & Casey', short: 'South-East & Casey' },
  { id: 'Melbourne West & North', short: 'West & North Growth' },
  { id: 'Western Sydney Metro', short: 'Sydney & NSW' },
];

export const SuburbsPage: React.FC = () => {
  const { setRegion, pushToast } = useStore();
  const navigate = useNavigate();
  const [zone, setZone] = useState<ZoneFilter>('All');
  const [letter, setLetter] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');
  const [selectedSuburb, setSelectedSuburb] = useState<SuburbEntry>(
    SUBURB_DIRECTORY.find((s) => s.name === 'Bayswater') || SUBURB_DIRECTORY[0]
  );

  const sortedAll = useMemo(
    () =>
      [...SUBURB_DIRECTORY].sort((a, b) => a.name.localeCompare(b.name)),
    []
  );

  const availableLetters = useMemo(() => {
    const set = new Set(sortedAll.map((s) => s.name.charAt(0).toUpperCase()));
    return ['ALL', ...Array.from(set).sort()];
  }, [sortedAll]);

  const filteredSuburbs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sortedAll.filter((item) => {
      const matchZone = zone === 'All' || item.zone === zone;
      const matchLetter =
        letter === 'ALL' || item.name.charAt(0).toUpperCase() === letter;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.postcode.includes(q) ||
        item.state.toLowerCase().includes(q);
      return matchZone && matchLetter && matchQuery;
    });
  }, [sortedAll, zone, letter, query]);

  const handleShopForSuburb = (suburb: SuburbEntry) => {
    setRegion(suburb.state === 'NSW' ? 'Sydney' : 'Melbourne');
    pushToast(`Delivery region set for ${suburb.name} (${suburb.postcode})`);
    navigate('/products');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setZone('All');
    setLetter('ALL');
    setQuery('');
  };

  return (
    <PageTransition>
      {/* =====================================================================
          HERO STAGE: BOTANICAL PINE DELIVERY CORRIDOR ATLAS
         ===================================================================== */}
      <section className="relative bg-gradient-to-br from-[#018340] to-[#00A14E] text-white py-14 sm:py-18 border-b border-[#006B34] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
            <div className="lg:col-span-7 space-y-5">
              <motion.span
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#018340]/75 border border-[#8CD9B0]/45 text-[#B8F2D2] text-xs font-bold uppercase tracking-[0.2em]"
              >
                <Compass className="w-3.5 h-3.5" />
                Melbourne & Sydney Delivery Network
              </motion.span>

              <motion.h1
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.06 }}
                className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.08] tracking-tight"
              >
                Proudly Serving{' '}
                <span className="italic text-[#B8F2D2] font-semibold">
                  {sortedAll.length}+ Suburbs
                </span>{' '}
                Across Australia.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="text-sm sm:text-base text-[#F2FAF5]/85 max-w-2xl leading-relaxed"
              >
                Milled fresh daily at our Bayswater, Victoria facility ({BRAND_INFO.address}) and dispatched directly to households, grocers, and commercial kitchens across Greater Melbourne and Western Sydney.
              </motion.p>

              {/* Animated Key Stats */}
              <div className="pt-2 grid grid-cols-3 gap-6 max-w-lg border-t border-white/15">
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-[#B8F2D2]">
                    <AnimatedCounter target={sortedAll.length} suffix="+" />
                  </p>
                  <p className="text-[11px] text-[#F2FAF5]/75 mt-0.5">Active Suburbs</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-[#B8F2D2]">
                    2 States
                  </p>
                  <p className="text-[11px] text-[#F2FAF5]/75 mt-0.5">VIC & NSW Routes</p>
                </div>
                <div>
                  <p className="font-serif text-2xl sm:text-3xl font-bold text-[#B8F2D2]">
                    $60+
                  </p>
                  <p className="text-[11px] text-[#F2FAF5]/75 mt-0.5">Free Local Delivery</p>
                </div>
              </div>
            </div>

            {/* Right Search & Postcode Verification Box */}
            <div className="lg:col-span-5">
              <div className="rounded-[28px] bg-[#016F36]/90 backdrop-blur-md p-6 sm:p-7 border border-[#8CD9B0]/40 shadow-2xl space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#B8F2D2]">
                    Instant Suburb Finder
                  </span>
                  <Truck className="w-4 h-4 text-[#B8F2D2]" />
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-[#B8F2D2] absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      if (letter !== 'ALL') setLetter('ALL');
                    }}
                    placeholder="Type suburb or postcode (e.g. Bayswater, 3029)..."
                    className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-[#018340] border border-[#8CD9B0]/40 text-sm text-white placeholder:text-[#F2FAF5]/45 focus:outline-none focus:border-[#8CD9B0]"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery('')}
                      aria-label="Clear suburb search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#B8F2D2] hover:text-white cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#F2FAF5]/80">
                  <span>
                    Showing <strong className="text-[#B8F2D2]">{filteredSuburbs.length}</strong> of{' '}
                    {sortedAll.length} suburbs
                  </span>
                  {(zone !== 'All' || letter !== 'ALL' || query) && (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="text-[#B8F2D2] font-bold hover:underline cursor-pointer"
                    >
                      Reset Filters
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          UNIFIED SINGLE-PAGE SPOTLIGHT & FILTER BAR
         ===================================================================== */}
      <section className="py-12 sm:py-16 bg-[#F8FBF9] min-h-[65vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Selected Suburb Inline Dispatch Card (Replaces Separate Suburb Pages) */}
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedSuburb.name}-${selectedSuburb.postcode}`}
              initial={{ opacity: 0, clipPath: 'inset(0% 8% 0% 0%)', filter: 'blur(4px)' }}
              animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', filter: 'blur(0px)' }}
              exit={{ opacity: 0, clipPath: 'inset(0% 0% 0% 8%)', filter: 'blur(4px)' }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[28px] bg-white border-2 border-[#CFEAD9]/45 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
            >
              <div className="lg:col-span-8 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#018340]/12 text-[#018340] text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified Active Delivery Zone
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#E7F5EC] text-[#111C16] text-xs font-mono font-bold">
                    {selectedSuburb.zone}
                  </span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#111C16]">
                  {selectedSuburb.name}{' '}
                  <span className="font-mono text-lg sm:text-xl text-[#018340]">
                    ({selectedSuburb.postcode}, {selectedSuburb.state})
                  </span>
                </h2>

                <p className="text-xs sm:text-sm text-[#4A5D52] leading-relaxed">
                  <strong>Dispatch Cadence:</strong> {selectedSuburb.cadence} · Dispatched from{' '}
                  {selectedSuburb.state === 'VIC'
                    ? 'Aus Pure Foods Mill, Bayswater VIC'
                    : 'Western Sydney Fresh Distribution Hub'}
                  . Free standard delivery on orders over <strong>$60 AUD</strong>.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-wrap lg:justify-end gap-3">
                <button
                  type="button"
                  onClick={() => handleShopForSuburb(selectedSuburb)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#018340] hover:bg-[#018340] text-white text-xs font-bold uppercase tracking-wider shadow transition-colors cursor-pointer"
                >
                  <span>Order for {selectedSuburb.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Zone Filter Tabs + A-Z Letter Jump Ribbon */}
          <div className="space-y-4">
            {/* Region/Corridor Shared-Layout Pills */}
            <div className="flex flex-wrap gap-2">
              {ZONE_TABS.map((t) => {
                const active = zone === t.id;
                const count =
                  t.id === 'All'
                    ? sortedAll.length
                    : sortedAll.filter((s) => s.zone === t.id).length;

                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setZone(t.id)}
                    className={`relative px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                      active
                        ? 'text-white'
                        : 'bg-white text-[#111C16] border border-[#CFEAD9]/45 hover:border-[#018340]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="suburbZonePill"
                        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-[#018340] shadow-md"
                      />
                    )}
                    <span className="relative z-10 flex items-center gap-1.5">
                      <span>{t.short}</span>
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono ${
                          active ? 'bg-[#D8F3E4] text-[#111C16]' : 'bg-[#E7F5EC] text-[#4A5D52]'
                        }`}
                      >
                        {count}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* A-Z Alphabet Jump Bar */}
            <div className="p-2.5 rounded-2xl bg-white border border-[#CFEAD9]/35 flex flex-wrap items-center gap-1">
              {availableLetters.map((char) => {
                const isActive = letter === char;
                return (
                  <button
                    key={char}
                    type="button"
                    onClick={() => setLetter(char)}
                    className={`relative px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#111C16]'
                        : 'text-[#4A5D52] hover:text-[#018340] hover:bg-[#F8FBF9]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="suburbLetterPill"
                        transition={{ type: 'spring', stiffness: 340, damping: 30 }}
                        className="absolute inset-0 rounded-xl bg-[#D8F3E4]"
                      />
                    )}
                    <span className="relative z-10">{char}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* =================================================================
              ANIMATED COMPLETE SINGLE-PAGE SUBURBS GRID
             ================================================================= */}
          {filteredSuburbs.length === 0 ? (
            <div className="rounded-3xl bg-white border border-[#CFEAD9]/40 p-12 text-center space-y-3">
              <p className="font-serif text-2xl font-bold text-[#111C16]">
                No suburbs match your current filter
              </p>
              <p className="text-sm text-[#4A5D52] max-w-md mx-auto">
                Need delivery or bulk wholesale supply outside these postcodes? Reach out and our dispatch team will arrange a custom route.
              </p>
              <div className="pt-2 flex justify-center gap-3">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="px-5 py-2.5 rounded-full bg-[#018340] text-white text-xs font-bold cursor-pointer"
                >
                  Show All Suburbs
                </button>
                <Link
                  to="/contact"
                  className="px-5 py-2.5 rounded-full border border-[#CFEAD9] text-[#111C16] text-xs font-bold hover:bg-[#E7F5EC]"
                >
                  Request Custom Delivery
                </Link>
              </div>
            </div>
          ) : (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5"
            >
              {filteredSuburbs.map((suburb, idx) => {
                const isSelected =
                  selectedSuburb.name === suburb.name &&
                  selectedSuburb.postcode === suburb.postcode;

                return (
                  <motion.button
                    key={`${suburb.name}-${suburb.postcode}`}
                    type="button"
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: Math.min(idx * 0.012, 0.25),
                      layout: { type: 'spring', stiffness: 260, damping: 28 },
                    }}
                    onClick={() => {
                      setSelectedSuburb(suburb);
                    }}
                    className={`group text-left rounded-2xl p-4 border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isSelected
                        ? 'bg-[#018340] text-[#F2FAF5] border-[#8CD9B0] shadow-lg'
                        : 'bg-white text-[#111C16] border-[#CFEAD9]/35 hover:bg-[#E7F5EC]/80'
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-1.5">
                        <MapPin
                          className={`w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 ${
                            isSelected ? 'text-[#B8F2D2]' : 'text-[#018340]'
                          }`}
                        />
                        <span className="font-serif text-base font-bold truncate">
                          {suburb.name}
                        </span>
                      </div>

                      <p
                        className={`text-[11px] truncate ${
                          isSelected ? 'text-[#F2FAF5]/75' : 'text-[#4A5D52]'
                        }`}
                      >
                        {suburb.zone}
                      </p>
                    </div>

                    <div className="flex flex-col items-end shrink-0 gap-1">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                          isSelected
                            ? 'bg-[#D8F3E4] text-[#111C16]'
                            : 'bg-[#F8FBF9] text-[#111C16] border border-[#CFEAD9]/40'
                        }`}
                      >
                        {suburb.postcode}
                      </span>
                      <span
                        className={`text-[9px] font-mono font-bold uppercase ${
                          isSelected ? 'text-[#B8F2D2]/85' : 'text-[#018340]'
                        }`}
                      >
                        {suburb.state}
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          )}

          {/* Bottom Wholesale & Unlisted Postcode Banner */}
          <div className="rounded-[28px] bg-[#018340] text-[#F2FAF5] p-7 sm:p-9 border border-[#CFEAD9]/45 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-widest text-[#B8F2D2]">
                <Sparkles className="w-3.5 h-3.5" /> Wholesale & Regional Interstate
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Don’t see your suburb listed?
              </h3>
              <p className="text-xs sm:text-sm text-[#F2FAF5]/80 max-w-2xl">
                With 450+ tons monthly production in Bayswater VIC, we dispatch custom pallet & restaurant orders across regional Victoria, NSW, and interstate.
              </p>
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#00A14E] hover:bg-[#D8F3E4] text-[#111C16] text-xs font-bold uppercase tracking-wider shrink-0 transition-colors"
            >
              <span>Request Custom Route</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
