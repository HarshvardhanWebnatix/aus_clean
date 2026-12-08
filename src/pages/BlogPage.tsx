import React, { useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { BLOG_POSTS } from '../data/content';
import { FadeIn, PageTransition } from '../components/MotionPrimitives';

export const BlogPage: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(BLOG_POSTS[0].id);

  return (
    <PageTransition>
      <section className="bg-[#018340] text-[#F2FAF5] py-14 border-b-4 border-[#CFEAD9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-[#B8F2D2]">
            Health, Grains & Kitchen Wisdom
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold mt-2">
            The Aus Pure Journal
          </h1>
          <p className="text-sm text-[#F2FAF5]/80 mt-3 max-w-xl">
            Insights on stone-milled nutrition, ancient Indian millets, and keeping your pantry flours fresh in Australian climates.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F8FBF9]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
          {BLOG_POSTS.map((post, idx) => {
            const isOpen = expandedId === post.id;
            return (
              <FadeIn key={post.id} delay={idx * 0.06}>
                <article className="bg-white rounded-3xl border border-[#CFEAD9]/30 p-7 shadow-xs">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="px-3 py-1 rounded-full bg-[#018340]/10 text-[#018340] font-bold">
                      {post.category}
                    </span>
                    <span className="text-[#4A5D52]">{post.date}</span>
                    <span className="text-[#4A5D52]">· {post.readTime}</span>
                  </div>

                  <h2 className="font-serif text-2xl font-bold text-[#111C16] mt-3">
                    {post.title}
                  </h2>
                  <p className="text-sm text-[#4A5D52] mt-2 leading-relaxed">
                    {post.excerpt}
                  </p>

                  {isOpen && (
                    <div className="mt-5 pt-5 border-t border-[#DCEBE2] space-y-3 text-sm text-[#111C16] leading-relaxed">
                      {post.content.map((para, i) => (
                        <p key={i}>{para}</p>
                      ))}
                    </div>
                  )}

                  <button
                    onClick={() => setExpandedId(isOpen ? null : post.id)}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#018340] hover:underline cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    {isOpen ? 'Show Less' : 'Read Article'}
                    {isOpen ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>
    </PageTransition>
  );
};
