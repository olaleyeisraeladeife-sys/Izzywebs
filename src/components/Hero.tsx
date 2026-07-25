import React from 'react';
import { Calendar, ArrowUpRight, Sparkles, Code2, Layout, Smartphone, Check } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

interface HeroProps {
  onOpenBooking: () => void;
  onExploreProjects: () => void;
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenBooking,
  onExploreProjects,
  onOpenEstimator,
}) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28">
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[250px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-8 text-left">
            
            {/* Status Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-300 text-xs font-medium backdrop-blur-md shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span className="text-emerald-400 font-semibold">Web Design & App Creation Studio</span>
              <span className="text-slate-600">|</span>
              <span className="text-slate-400">Taking Q3/Q4 Bookings</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 leading-[1.15]">
              Crafting High-Conversion{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent">
                Web Experiences
              </span>{' '}
              & Scalable Apps.
            </h1>

            {/* Subtext */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              {DESIGNER_INFO.bio}
            </p>

            {/* Key Skill Tags Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300">
                <Layout className="w-3.5 h-3.5 text-emerald-400" /> Web Design & Figma
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300">
                <Smartphone className="w-3.5 h-3.5 text-indigo-400" /> React Native & iOS/Android
              </span>
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-800 text-slate-300">
                <Code2 className="w-3.5 h-3.5 text-teal-400" /> Full-Stack React & Node
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onOpenBooking}
                className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 text-slate-950 font-bold text-sm shadow-xl shadow-emerald-950/50 hover:opacity-95 hover:scale-[1.02] transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                Book Strategy Call
              </button>

              <button
                onClick={onOpenEstimator}
                className="flex items-center gap-2 px-5 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 font-semibold text-sm transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Instant Cost Calculator
              </button>

              <button
                onClick={onExploreProjects}
                className="flex items-center gap-1 text-slate-400 hover:text-slate-100 text-xs font-semibold px-3 py-3 transition-colors cursor-pointer group"
              >
                View Selected Works
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-800/80">
              {DESIGNER_INFO.stats.map((stat, idx) => (
                <div key={idx} className="space-y-0.5">
                  <div className="text-2xl font-black text-slate-100 tracking-tight">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Designer Profile Visual Card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Outer Glowing Border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/30 via-indigo-500/20 to-teal-500/30 rounded-3xl blur-xl opacity-75"></div>

              {/* Main Card */}
              <div className="relative rounded-2xl bg-slate-900/90 border border-slate-800 p-6 shadow-2xl backdrop-blur-xl space-y-6">
                
                <div className="relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-950 border border-slate-800/80">
                  <img
                    src={DESIGNER_INFO.avatar}
                    alt={DESIGNER_INFO.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition duration-700"
                  />
                  
                  {/* Floating Availability Tag */}
                  <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800/90 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                      <span className="text-slate-200 font-medium">Currently Booking</span>
                    </div>
                    <span className="text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800/60">
                      Q3 / Q4 2026
                    </span>
                  </div>
                </div>

                {/* Micro Guarantee checklist */}
                <div className="space-y-2.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>Direct collaboration with senior designer & creator (no junior handoff)</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>100% full source code & Figma asset ownership transferred</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="p-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
                      <Check className="w-3 h-3" />
                    </div>
                    <span>30-day post-launch warranty & instant consultation support</span>
                  </div>
                </div>

                {/* Quick Booking Teaser */}
                <div className="pt-2">
                  <button
                    onClick={onOpenBooking}
                    className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-medium text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-emerald-400" />
                    Check Available Calendar Time Slots
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
