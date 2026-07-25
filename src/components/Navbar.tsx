import React, { useState } from 'react';
import { Calendar, LayoutGrid, Calculator, HelpCircle, Shield, Menu, X, CheckCircle2, Sparkles } from 'lucide-react';
import { DESIGNER_INFO } from '../data/portfolioData';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: (serviceId?: string) => void;
  onOpenAdmin: () => void;
  bookingCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenAdmin,
  bookingCount,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'projects', label: 'Works', icon: LayoutGrid },
    { id: 'estimator', label: 'Cost Calculator', icon: Calculator },
    { id: 'process', label: 'Process', icon: Sparkles },
    { id: 'faq', label: 'FAQs', icon: HelpCircle },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Avatar */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full blur opacity-60 group-hover:opacity-100 transition duration-300"></div>
              <img
                src={DESIGNER_INFO.avatar}
                alt={DESIGNER_INFO.name}
                referrerPolicy="no-referrer"
                className="relative w-11 h-11 rounded-full object-cover border-2 border-slate-900 shadow-md"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-100 text-lg tracking-tight hover:text-emerald-400 transition-colors">
                  {DESIGNER_INFO.name}
                </span>
                <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-medium bg-emerald-950/80 text-emerald-400 border border-emerald-800/60 px-2 py-0.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  {DESIGNER_INFO.availability}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-normal hidden sm:block">
                Web Designer & App Creator
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? 'bg-slate-800 text-slate-100 shadow-sm border border-slate-700'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="flex items-center gap-3">
            {/* Owner Portal Toggle */}
            <button
              onClick={onOpenAdmin}
              title="Booking Portal / Admin Manager"
              className="relative p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-colors"
            >
              <Shield className="w-4 h-4" />
              {bookingCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 text-[10px] font-bold rounded-full flex items-center justify-center animate-bounce">
                  {bookingCount}
                </span>
              )}
            </button>

            {/* Book Service CTA */}
            <button
              onClick={() => onOpenBooking()}
              className="relative group overflow-hidden rounded-xl p-px font-semibold text-xs transition-all shadow-lg shadow-emerald-950/40"
            >
              <span className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-teal-500 to-indigo-500 transition-all duration-300 group-hover:opacity-90"></span>
              <span className="relative flex items-center gap-2 px-4 py-2.5 rounded-[11px] bg-slate-950 text-slate-100 transition-all duration-300 group-hover:bg-opacity-80">
                <Calendar className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span>Book Service</span>
              </span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800/60"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950/95 px-4 pt-3 pb-6 space-y-3">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
            <span className="text-xs text-slate-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              {DESIGNER_INFO.availability}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className="flex items-center gap-2 px-3 py-2.5 rounded-lg bg-slate-900 border border-slate-800/80 text-xs font-medium text-slate-300 hover:text-slate-100"
                >
                  <Icon className="w-4 h-4 text-emerald-400" />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenBooking();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-indigo-600 text-slate-950 font-semibold text-xs shadow-md"
            >
              <Calendar className="w-4 h-4" />
              Book Discovery Session
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
