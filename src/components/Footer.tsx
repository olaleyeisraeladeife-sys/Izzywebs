import React from 'react';
import { DESIGNER_INFO } from '../data/portfolioData';
import { Github, Twitter, Linkedin, Dribbble, Figma, ArrowUp, Calendar, Heart } from 'lucide-react';

interface FooterProps {
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenBooking }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Banner Callout */}
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="space-y-3 text-center md:text-left relative z-10">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              Have a Project in Mind? Let's Build It.
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl">
              Whether you need a full web redesign, a new iOS/Android app from scratch, or an enterprise design system, book a call today.
            </p>
          </div>

          <button
            onClick={onOpenBooking}
            className="flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-600 text-slate-950 font-extrabold text-xs shadow-xl hover:opacity-95 transition-all cursor-pointer shrink-0"
          >
            <Calendar className="w-4 h-4" /> Schedule Discovery Call
          </button>
        </div>

        {/* Footer Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pt-6">
          
          <div className="space-y-4">
            <div className="text-lg font-extrabold text-slate-100">{DESIGNER_INFO.name}</div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-xs">
              {DESIGNER_INFO.title}. Crafting high-converting web design and mobile applications worldwide.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <a href={DESIGNER_INFO.socials.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href={DESIGNER_INFO.socials.dribbble} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors">
                <Dribbble className="w-4 h-4" />
              </a>
              <a href={DESIGNER_INFO.socials.figma} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors">
                <Figma className="w-4 h-4" />
              </a>
              <a href={DESIGNER_INFO.socials.twitter} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={DESIGNER_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Services</div>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>• Custom Web Design & Figma</li>
              <li>• React / Next.js Web Development</li>
              <li>• React Native Mobile Apps</li>
              <li>• UI/UX Design Systems</li>
              <li>• SaaS Architecture & Dashboards</li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Availability</div>
            <div className="space-y-2 text-xs text-slate-400">
              <p>📍 {DESIGNER_INFO.location}</p>
              <p className="text-emerald-400 font-semibold">🟢 {DESIGNER_INFO.availability}</p>
              <p>⏱️ Average Turnaround: 2-4 Weeks</p>
            </div>
          </div>

          <div className="space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider">Direct Contact</div>
              <a href="mailto:olaleyeisraeladeife@gmail.com" className="text-xs text-slate-400 hover:text-emerald-400 underline transition-colors">olaleyeisraeladeife@gmail.com</a>
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 text-xs text-slate-400 hover:text-slate-200 transition-colors pt-4"
            >
              <div className="p-2 rounded-lg bg-slate-900 border border-slate-800">
                <ArrowUp className="w-3.5 h-3.5" />
              </div>
              Back to top
            </button>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} Israel (izzywebs). All rights reserved. Designed & built for Web & Mobile.
          </div>
          <div className="flex items-center gap-1">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> in React & Tailwind
          </div>
        </div>

      </div>
    </footer>
  );
};
