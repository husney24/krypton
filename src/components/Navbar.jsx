import React, { useState } from 'react';
import { navLinks } from '../data/kryptonData';
import { ArrowUpRight, Menu, X, BookOpen } from 'lucide-react';

export default function Navbar({ onOpenDocs, onGoHome, currentPage = 'home' }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    if (currentPage !== 'home') {
      onGoHome();
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-[#07080B] border-b border-white/10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        
        {/* Brand */}
        <div 
          onClick={() => {
            setMobileMenuOpen(false);
            onGoHome();
          }}
          className="flex items-center gap-2.5 cursor-pointer group shrink-0"
        >
          <div className="w-8 h-8 rounded-[5px] bg-[#FF5E2B] flex items-center justify-center shrink-0 text-white transition-opacity group-hover:opacity-90">
            <svg viewBox="0 0 24 24" className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
              <line x1="12" y1="22" x2="12" y2="15.5" />
              <polyline points="22 8.5 12 15.5 2 8.5" />
            </svg>
          </div>

          <div className="flex flex-col">
            <span className="font-heading font-black text-lg text-white tracking-tight leading-none">
              Krypton<span className="text-[#FF5E2B]">.</span>
            </span>
            <span className="text-[10px] tracking-wider text-slate-400 font-mono mt-0.5 whitespace-nowrap hidden sm:inline">
              Real-Time Engine
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="py-1.5 px-3.5 text-[13.5px] font-medium text-slate-400 hover:text-white transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Documentation button (Hidden on responsive mobile, visible on desktop nav) */}
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenDocs();
            }}
            className={`hidden md:inline-flex text-xs font-semibold px-3 py-1.5 rounded-[4px] transition-colors items-center gap-1.5 ${
              currentPage === 'docs'
                ? 'text-white bg-white/[0.08] font-bold'
                : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5 text-[#FF5E2B]" />
            <span>Documentation</span>
          </button>

          <button
            onClick={() => scrollToSection('pricing')}
            className="h-8 px-3 sm:px-3.5 rounded-[5px] bg-[#FF5E2B] hover:bg-[#e84f20] active:scale-[0.98] text-white font-semibold text-xs whitespace-nowrap flex items-center gap-1 transition-colors"
          >
            <span>Deploy</span>
            <span className="hidden sm:inline">Engine</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-[5px] bg-white/[0.04] border border-white/10 text-slate-300 hover:text-white transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Overlay Menu */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop Blur Dimmer */}
          <div 
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden fixed inset-0 top-16 bg-black/80 backdrop-blur-sm z-40 transition-opacity"
          />

          {/* Solid Premium Dropdown Drawer */}
          <div 
            style={{ backgroundColor: '#0B0D14' }}
            className="md:hidden absolute top-full inset-x-0 border-b border-white/10 p-5 z-50 space-y-3 shadow-2xl animate-in fade-in duration-150"
          >
            <div className="space-y-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="w-full flex items-center justify-between py-2.5 px-3 text-sm font-medium text-slate-300 hover:text-white rounded-[5px] hover:bg-white/[0.04] transition-colors text-left"
                >
                  <span>{link.label}</span>
                  <span className="text-slate-600 font-mono text-xs">→</span>
                </button>
              ))}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button 
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDocs();
                }}
                className="w-full h-9 rounded-[5px] bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#FF5E2B]" />
                <span>Documentation & Guides</span>
              </button>

              <button
                onClick={() => scrollToSection('pricing')}
                className="w-full h-9 rounded-[5px] bg-[#FF5E2B] hover:bg-[#e84f20] text-white font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>Deploy Engine</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}