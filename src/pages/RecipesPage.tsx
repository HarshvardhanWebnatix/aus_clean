import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, UtensilsCrossed, X, Check } from 'lucide-react';
import { RECIPES, type Recipe } from '../data/content';
import { FadeIn, PageTransition } from '../components/MotionPrimitives';

export const RecipesPage: React.FC = () => {
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);

  return (
    <PageTransition>
      <section className="bg-[#018340] text-[#F2FAF5] py-14 border-b-4 border-[#CFEAD9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8F2D2]">
            From Our Kitchen to Yours
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold mt-2">
            Traditional Indian Recipes
          </h1>
          <p className="text-sm text-[#F2FAF5]/80 mt-3 max-w-xl">
            Time-tested family recipes crafted with Aus Pure Foods Chakki Atta, pure Chana Dal Besan, and aromatic spices.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F8FBF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {RECIPES.map((r, i) => (
            <FadeIn key={r.id} delay={i * 0.06}>
              <div className="h-full bg-white rounded-3xl border border-[#CFEAD9]/30 p-7 flex flex-col justify-between shadow-xs hover:shadow-lg transition-shadow">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#4A5D52] mb-3">
                    <span className="inline-flex items-center gap-1 font-semibold text-[#018340]">
                      <Clock className="w-3.5 h-3.5" /> {r.prepTime}
                    </span>
                    <span>{r.date}</span>
                  </div>
                  <h2 className="font-serif text-xl font-bold text-[#111C16] leading-snug">
                    {r.title}
                  </h2>
                  <p className="text-xs font-semibold text-[#B81D24] mt-2">
                    Made with: {r.productUsed}
                  </p>
                  <p className="text-sm text-[#4A5D52] mt-3 leading-relaxed">
                    {r.summary}
                  </p>
                </div>

                <button
                  onClick={() => setActiveRecipe(r)}
                  className="mt-6 w-full py-3 rounded-full bg-[#E7F5EC] hover:bg-[#018340] text-[#111C16] hover:text-white font-semibold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <UtensilsCrossed className="w-3.5 h-3.5" />
                  View Full Recipe
                </button>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Recipe Modal */}
      <AnimatePresence>
        {activeRecipe && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveRecipe(null)}
            className="fixed inset-0 z-50 bg-[#018340]/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F8FBF9] rounded-3xl border-2 border-[#CFEAD9] max-w-xl w-full max-h-[85vh] overflow-y-auto p-7 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#018340]">
                    {activeRecipe.productUsed} · {activeRecipe.prepTime}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#111C16] mt-1">
                    {activeRecipe.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveRecipe(null)}
                  className="p-2 rounded-full bg-white border border-[#CFEAD9]/40 hover:bg-[#E7F5EC] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <h4 className="font-serif text-base font-bold text-[#111C16] mb-2">
                    Ingredients
                  </h4>
                  <ul className="space-y-1.5">
                    {activeRecipe.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="flex items-start gap-2 text-sm text-[#111C16]"
                      >
                        <Check className="w-4 h-4 text-[#018340] shrink-0 mt-0.5" />
                        {ing}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-serif text-base font-bold text-[#111C16] mb-2">
                    Preparation Steps
                  </h4>
                  <ol className="space-y-2.5">
                    {activeRecipe.steps.map((step, i) => (
                      <li key={i} className="flex gap-3 text-sm text-[#4A5D52]">
                        <span className="w-6 h-6 rounded-full bg-[#018340] text-white text-xs font-bold flex items-center justify-center shrink-0">
                          {i + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
};
