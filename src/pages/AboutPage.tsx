import React from 'react';
import { Link } from 'react-router-dom';
import { Award, Factory, Globe, Users, ArrowRight } from 'lucide-react';
import { BRAND_INFO, FOUNDERS, MILLING_STEPS } from '../data/content';
import { FadeIn, PageTransition } from '../components/MotionPrimitives';

export const AboutPage: React.FC = () => {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="bg-[#018340] text-[#F2FAF5] py-16 border-b-4 border-[#CFEAD9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 max-w-4xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8F2D2]">
            Our Heritage & Milling Excellence
          </span>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold mt-3 leading-tight">
            Nurturing Nature, Delivering Purity Across Australia & Beyond.
          </h1>
          <p className="text-base text-[#F2FAF5]/80 mt-5 leading-relaxed max-w-2xl">
            Aus Pure Foods ({BRAND_INFO.legalName}) is a specialized food manufacturing company based in Bayswater, Melbourne, producing premium stone-milled Chakki Atta, pure Chana Dal Besan, ancient millets, and spices.
          </p>
        </div>
      </section>

      {/* Story & Capacity */}
      <section className="py-16 bg-[#F8FBF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <FadeIn className="lg:col-span-7 space-y-5 text-[#4A5D52] leading-relaxed">
            <h2 className="font-serif text-3xl font-bold text-[#111C16]">
              Traditional Stone-Milling Meets Automated Precision
            </h2>
            <p>
              At Aus Pure Foods, we believe in retaining the natural goodness of the whole grain. Unlike high-speed steel roller mills that strip away bran and overheat the flour, our stone-milling process preserves the wheat kernel’s bran, germ, natural oils, and nutrients.
            </p>
            <p>
              Strategically located at <strong className="text-[#111C16]">2/9 Jersey Road, Bayswater VIC 3153</strong>, our fully automated, zero-human-touch facility produces{' '}
              <strong className="text-[#018340]">450 tons of Chakki Atta per month</strong>, serving households, grocers, and export partners across Melbourne, Sydney, and Asia-Pacific markets.
            </p>
            <p>
              Backed by a 25+ year flour-milling legacy through our parent company{' '}
              <strong className="text-[#111C16]">{BRAND_INFO.parentCompany}</strong>, we unite time-tested Indian milling wisdom with Australia’s world-class wheat and stringent food safety standards.
            </p>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-5 grid grid-cols-2 gap-4">
            {[
              { icon: Factory, val: '450 Tons', label: 'Monthly Milling Capacity' },
              { icon: Award, val: '25+ Yrs', label: 'Industry Legacy' },
              { icon: Users, val: '0 Touch', label: 'Automated Hygiene Plant' },
              { icon: Globe, val: 'VIC & NSW', label: 'Local & Export Reach' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-3xl bg-white border border-[#CFEAD9]/35 shadow-xs"
              >
                <stat.icon className="w-6 h-6 text-[#018340] mb-3" />
                <p className="font-serif text-2xl font-bold text-[#111C16]">
                  {stat.val}
                </p>
                <p className="text-xs text-[#4A5D52] mt-1">{stat.label}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </section>

      {/* Founders */}
      <section className="py-16 bg-[#E7F5EC] border-y border-[#CFEAD9]/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <FadeIn className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#018340]">
              Leadership
            </span>
            <h2 className="font-serif text-3xl font-bold text-[#111C16] mt-2">
              Meet the Team Behind Every Bag
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {FOUNDERS.map((f, idx) => (
              <FadeIn key={f.name} delay={idx * 0.1}>
                <div className="p-8 rounded-3xl bg-white border border-[#CFEAD9]/35 shadow-xs h-full">
                  <div className="inline-flex px-3 py-1 rounded-full bg-[#018340]/10 text-[#018340] text-xs font-bold mb-4">
                    {f.credentials}
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#111C16]">
                    {f.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#00A14E] mt-1">
                    {f.role}
                  </p>
                  <p className="text-sm text-[#4A5D52] mt-4 leading-relaxed">
                    {f.bio}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Milling Steps */}
      <section className="py-16 bg-[#F8FBF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#018340]">
                From Farm to Kitchen
              </span>
              <h2 className="font-serif text-3xl font-bold text-[#111C16] mt-2">
                Our 4-Stage Milling Standard
              </h2>
            </div>
            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#018340] hover:underline"
            >
              Browse Our Flours <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILLING_STEPS.map((s) => (
              <div
                key={s.step}
                className="p-6 rounded-3xl bg-white border border-[#CFEAD9]/30"
              >
                <span className="font-serif text-3xl font-bold text-[#00A14E]">
                  {s.step}
                </span>
                <h3 className="font-serif text-lg font-bold text-[#111C16] mt-3">
                  {s.title}
                </h3>
                <p className="text-xs text-[#4A5D52] mt-2 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
