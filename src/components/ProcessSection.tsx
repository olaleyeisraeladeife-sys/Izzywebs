import React from 'react';
import { Compass, Palette, Code2, Rocket, ArrowRight } from 'lucide-react';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'Discovery & Strategy',
      subtitle: 'Phase 1',
      icon: Compass,
      description: 'We align on user goals, map out core user flows, conduct competitor research, and define feature priorities & technical architecture.',
      deliverables: ['User Journey Map', 'Information Architecture', 'Tech Stack Plan'],
    },
    {
      num: '02',
      title: 'UI/UX & Design System',
      subtitle: 'Phase 2',
      icon: Palette,
      description: 'Crafting pixel-perfect Figma wireframes, responsive UI components, dark/light visual themes, and interactive prototypes.',
      deliverables: ['Figma Design File', 'Coded Design Tokens', 'Interactive Prototype'],
    },
    {
      num: '03',
      title: 'Frontend & App Build',
      subtitle: 'Phase 3',
      icon: Code2,
      description: 'Engineering the full frontend in React / React Native & Tailwind CSS with fast loading, clean state management, and API integrations.',
      deliverables: ['Clean React Repository', 'Cross-Browser Test Suite', 'API Connectors'],
    },
    {
      num: '04',
      title: 'Testing, Launch & Scale',
      subtitle: 'Phase 4',
      icon: Rocket,
      description: 'Rigorous device testing, performance tuning, domain deployment, App Store submission, and 30-day post-launch support.',
      deliverables: ['Live Cloud Deployment', 'App Store Listing', '30-Day Warranty'],
    },
  ];

  return (
    <section id="process" className="py-20 bg-slate-950 relative border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-xs font-semibold">
            Seamless Workflow
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            How We Turn Ideas Into Apps
          </h2>
          <p className="text-sm text-slate-400">
            A battle-tested 4-step process that guarantees rapid delivery without compromising on visual elegance or code quality.
          </p>
        </div>

        {/* Process Steps Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div
                key={idx}
                className="relative rounded-2xl bg-slate-900/80 border border-slate-800 p-6 space-y-4 hover:border-slate-700 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-emerald-400 font-mono">{st.num}</span>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-emerald-400">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{st.subtitle}</span>
                    <h3 className="text-lg font-bold text-slate-100">{st.title}</h3>
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {st.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-800/80 space-y-1.5">
                  <span className="text-[10px] font-bold text-slate-500 uppercase block">Deliverables</span>
                  {st.deliverables.map((del, dIdx) => (
                    <div key={dIdx} className="text-xs text-slate-300 flex items-center gap-1.5">
                      <ArrowRight className="w-3 h-3 text-emerald-400 shrink-0" />
                      <span>{del}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
