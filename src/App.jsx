import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CustomerTicker from './components/CustomerTicker';
import BentoFeatures from './components/BentoFeatures';
import EdgeMap from './components/EdgeMap';
import LivePlayground from './components/LivePlayground';
import BenchmarksComparison from './components/BenchmarksComparison';
import PricingSection from './components/PricingSection';
import SecurityCompliance from './components/SecurityCompliance';
import Footer from './components/Footer';
import DocsPage from './components/DocsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#docs')) {
      return 'docs';
    }
    return 'home';
  });

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash.startsWith('#docs')) {
        setCurrentPage('docs');
      } else if (!window.location.hash) {
        setCurrentPage('home');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleOpenDocs = (docId = 'overview') => {
    window.location.hash = 'docs';
    setCurrentPage('docs');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    window.location.hash = '';
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentPage === 'docs') {
    return (
      <DocsPage 
        onBackToHome={handleGoHome}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 flex flex-col font-sans selection:bg-[#FF5E2B] selection:text-white">
      <Navbar 
        onOpenDocs={() => handleOpenDocs('overview')}
        onGoHome={handleGoHome}
        currentPage={currentPage}
      />
      <main className="flex-1">
        <Hero />
        <CustomerTicker />
        <BentoFeatures />
        <EdgeMap />
        <LivePlayground />
        <BenchmarksComparison />
        <PricingSection />
        <SecurityCompliance />
      </main>
      <Footer onOpenDocs={() => handleOpenDocs('overview')} />
    </div>
  );
}