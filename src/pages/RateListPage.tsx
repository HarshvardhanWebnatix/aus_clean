import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Download, Printer, Search, ShoppingBag, Tag } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { PageTransition } from '../components/MotionPrimitives';

type Tier = 'retail' | 'bulk5' | 'wholesale10';

export const RateListPage: React.FC = () => {
  const { addToCart, region } = useStore();
  const [category, setCategory] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState<Tier>('retail');

  const multiplier = tier === 'retail' ? 1 : tier === 'bulk5' ? 0.92 : 0.85;
  const qtyToAdd = tier === 'retail' ? 1 : tier === 'bulk5' ? 5 : 10;

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        (category === 'All' || p.category === category) &&
        (!q || p.name.toLowerCase().includes(q) || p.weight.toLowerCase().includes(q))
    );
  }, [category, query]);

  const exportCsv = () => {
    const rows = [
      ['Product Name', 'Category', 'Pack Weight', 'Retail AUD', 'Bulk 5+ AUD', 'Wholesale 10+ AUD'],
      ...items.map((p) => [
        `"${p.name}"`,
        `"${p.category}"`,
        `"${p.weight}"`,
        p.price.toFixed(2),
        (p.price * 0.92).toFixed(2),
        (p.price * 0.85).toFixed(2),
      ]),
    ];
    const blob = new Blob([rows.map((r) => r.join(',')).join('\n')], {
      type: 'text/csv;charset=utf-8;',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aus-pure-foods-rate-list-${region.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <PageTransition>
      <section className="bg-[#018340] text-[#F2FAF5] py-14 border-b-4 border-[#CFEAD9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#B8F2D2]">
              Official Price Schedule · {region} Dispatch
            </span>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold mt-2">
              Retail & Wholesale Rate List
            </h1>
            <p className="text-sm text-[#F2FAF5]/80 mt-3 max-w-xl">
              Transparent AUD pricing across all 25 stone-milled flours, grains, rice, and spices—with instant bulk tier previews for grocers & caterers.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={exportCsv}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#00A14E] hover:bg-[#D8F3E4] text-[#111C16] text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4" /> Download CSV
            </button>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs font-bold uppercase tracking-wider cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4" /> Print List
            </button>
          </div>
        </div>
      </section>

      <section className="py-10 bg-[#F8FBF9] min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          {/* Controls */}
          <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 p-5 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 shadow-xs">
            {/* Tier Toggle */}
            <div className="inline-flex rounded-full bg-[#E7F5EC] p-1 border border-[#CFEAD9]/40 self-start">
              {[
                { id: 'retail' as const, label: 'Retail (1+)' },
                { id: 'bulk5' as const, label: 'Bulk 5+ (-8%)' },
                { id: 'wholesale10' as const, label: 'Wholesale 10+ (-15%)' },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTier(t.id)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    tier === t.id
                      ? 'bg-[#018340] text-white shadow-xs'
                      : 'text-[#111C16] hover:text-[#018340]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-[#F8FBF9] border border-[#CFEAD9]/45 text-xs font-bold text-[#111C16] focus:outline-none focus:border-[#018340]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <div className="relative flex-1 sm:w-64">
                <Search className="w-4 h-4 text-[#4A5D52] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filter rate list..."
                  className="w-full pl-9 pr-4 py-2.5 rounded-full bg-[#F8FBF9] border border-[#CFEAD9]/45 text-xs focus:outline-none focus:border-[#018340]"
                />
              </div>
            </div>
          </div>

          {/* Rate Table */}
          <div className="bg-white rounded-3xl border border-[#CFEAD9]/35 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#018340] text-[#B8F2D2] text-[11px] font-bold uppercase tracking-wider">
                    <th className="py-4 px-5">#</th>
                    <th className="py-4 px-5">Product</th>
                    <th className="py-4 px-5">Category</th>
                    <th className="py-4 px-5">Pack Size</th>
                    <th className="py-4 px-5">Unit Rate (AUD)</th>
                    <th className="py-4 px-5 text-right">Quick Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCEBE2] text-sm">
                  {items.map((p, idx) => {
                    const unitPrice = p.price * multiplier;
                    return (
                      <tr
                        key={p.id}
                        className="hover:bg-[#F8FBF9]/80 transition-colors"
                      >
                        <td className="py-3.5 px-5 text-xs font-bold text-[#4A5D52]">
                          {String(idx + 1).padStart(2, '0')}
                        </td>
                        <td className="py-3.5 px-5">
                          <Link
                            to={`/products/${p.slug}`}
                            className="flex items-center gap-3 group"
                          >
                            <img
                              src={p.image}
                              alt={p.name}
                              className="w-10 h-10 object-contain rounded-lg bg-[#F8FBF9] p-1 border border-[#CFEAD9]/20"
                            />
                            <span className="font-serif font-bold text-[#111C16] group-hover:text-[#018340]">
                              {p.name}
                            </span>
                          </Link>
                        </td>
                        <td className="py-3.5 px-5">
                          <span className="px-2.5 py-1 rounded-full bg-[#018340]/10 text-[#018340] text-[11px] font-bold">
                            {p.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-5 text-xs font-semibold text-[#4A5D52]">
                          {p.weight}
                        </td>
                        <td className="py-3.5 px-5">
                          <div className="flex items-center gap-2">
                            <span className="font-serif text-base font-bold text-[#018340]">
                              ${unitPrice.toFixed(2)}
                            </span>
                            {tier !== 'retail' && (
                              <span className="text-xs line-through text-[#4A5D52]/60">
                                ${p.price.toFixed(2)}
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-3.5 px-5 text-right">
                          <button
                            onClick={() => addToCart(p, qtyToAdd)}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#018340] hover:bg-[#006B34] text-white text-xs font-bold transition-colors cursor-pointer"
                          >
                            <ShoppingBag className="w-3.5 h-3.5" />
                            Add {qtyToAdd}
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[#E7F5EC] border border-[#CFEAD9]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#111C16]">
            <span className="inline-flex items-center gap-2 font-medium">
              <Tag className="w-4 h-4 text-[#018340]" />
              Need container-load or pallet pricing (450T/month capacity)?
            </span>
            <Link
              to="/contact"
              className="px-5 py-2.5 rounded-full bg-[#018340] text-[#B8F2D2] font-bold uppercase tracking-wider hover:bg-[#018340] hover:text-white transition-colors self-start sm:self-auto"
            >
              Request Custom Trade Quote
            </Link>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};
