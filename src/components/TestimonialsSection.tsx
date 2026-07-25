import React from 'react';
import { TESTIMONIALS } from '../data/portfolioData';
import { Star, Quote, MessageSquare } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 bg-slate-950/80 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-amber-400 text-xs font-semibold">
            <MessageSquare className="w-3.5 h-3.5" /> Client Reviews & Feedback
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            Trusted by Founders & Product Leaders
          </h2>
          <p className="text-sm text-slate-400">
            Read real feedback from CEOs, product managers, and design leads who built their core products with Israel (izzywebs).
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((tm) => (
            <div
              key={tm.id}
              className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 flex flex-col justify-between hover:border-slate-700 transition-all"
            >
              <div className="space-y-3">
                {/* Stars & Tag */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(tm.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-semibold bg-slate-950 text-slate-400 border border-slate-800 px-2 py-0.5 rounded">
                    {tm.projectTag}
                  </span>
                </div>

                <Quote className="w-6 h-6 text-slate-700" />

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic">
                  "{tm.text}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
                <img
                  src={tm.avatar}
                  alt={tm.name}
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <div className="text-xs font-bold text-slate-100">{tm.name}</div>
                  <div className="text-[11px] text-slate-400">
                    {tm.role}, <span className="text-emerald-400">{tm.company}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
