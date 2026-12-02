import React, { useState, useEffect, useRef } from 'react';
import { docsCategories, docsContent } from '../data/docsData';
import { 
  Search, ArrowLeft, ArrowRight, Copy, Check, Terminal, 
  ExternalLink, ShieldCheck, ChevronRight, BookOpen, Cpu, X
} from 'lucide-react';

export default function DocsPage({ onBackToHome, initialDocId = 'overview' }) {
  const [activeDocId, setActiveDocId] = useState(() => {
    if (typeof window !== 'undefined' && window.location.hash.includes('/')) {
      const docFromHash = window.location.hash.split('/')[1];
      if (docsContent[docFromHash]) return docFromHash;
    }
    return initialDocId;
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedCodeId, setCopiedCodeId] = useState(null);
  const searchInputRef = useRef(null);

  const activeDoc = docsContent[activeDocId] || docsContent.overview;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeDocId]);

  // Sync hash changes with active document
  useEffect(() => {
    const handleHash = () => {
      if (window.location.hash.includes('/')) {
        const docFromHash = window.location.hash.split('/')[1];
        if (docsContent[docFromHash]) {
          setActiveDocId(docFromHash);
        }
      }
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Focus input when search modal opens
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        if (searchInputRef.current) {
          searchInputRef.current.focus();
        }
      }, 50);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isSearchOpen]);

  // Global keydown listener for Cmd+K / Ctrl+K and Escape
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(prev => !prev);
        return;
      }

      if (e.key === 'Escape' && isSearchOpen) {
        e.preventDefault();
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen]);

  // Flat list of all articles for searching
  const allDocs = Object.keys(docsContent).map(id => ({
    id,
    ...docsContent[id]
  }));

  const filteredDocs = searchQuery.trim() === ''
    ? allDocs
    : allDocs.filter(doc => {
        const q = searchQuery.toLowerCase();
        const titleMatch = doc.title.toLowerCase().includes(q);
        const catMatch = doc.category.toLowerCase().includes(q);
        const summaryMatch = doc.summary.toLowerCase().includes(q);
        const sectionMatch = doc.sections.some(s => 
          s.heading.toLowerCase().includes(q) || 
          (s.content && s.content.toLowerCase().includes(q))
        );
        return titleMatch || catMatch || summaryMatch || sectionMatch;
      });

  const selectDoc = (docId) => {
    if (typeof window !== 'undefined') {
      window.location.hash = `docs/${docId}`;
    }
    setActiveDocId(docId);
    setIsSearchOpen(false);
    setSearchQuery('');
  };

  const handleModalKeyDown = (e) => {
    if (filteredDocs.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev + 1) % filteredDocs.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev - 1 + filteredDocs.length) % filteredDocs.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredDocs[selectedIndex]) {
        selectDoc(filteredDocs[selectedIndex].id);
      }
    }
  };

  const handleCopyCode = (code, id) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeId(id);
    setTimeout(() => setCopiedCodeId(null), 2000);
  };

  // Find next and previous docs for pagination
  const allDocIds = docsCategories.flatMap(c => c.items.map(i => i.id));
  const currentIndex = allDocIds.indexOf(activeDocId);
  const prevDocId = currentIndex > 0 ? allDocIds[currentIndex - 1] : null;
  const nextDocId = currentIndex < allDocIds.length - 1 ? allDocIds[currentIndex + 1] : null;

  return (
    <div className="min-h-screen bg-[#07080B] text-slate-100 flex flex-col font-sans select-none">
      
      {/* Docs Top Bar */}
      <header className="sticky top-0 z-40 bg-[#07080B] border-b border-white/10 px-4 sm:px-8 h-16 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToHome}
            className="flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors px-2 py-1.5 rounded-[4px] hover:bg-white/[0.04]"
          >
            <ArrowLeft className="w-4 h-4 text-[#FF5E2B]" />
            <span className="hidden sm:inline">Back to Platform</span>
          </button>

          <span className="text-white/20">|</span>

          <div className="flex items-center gap-2">
            <span className="font-heading font-black text-lg text-white tracking-tight">
              Krypton<span className="text-[#FF5E2B]">.</span>
            </span>
            <span className="text-xs font-mono text-slate-400 font-medium">Docs</span>
          </div>
        </div>

        {/* Global Search Trigger (Desktop & Mobile) */}
        <div className="flex items-center">
          {/* Mobile Search Button */}
          <button
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search documentation"
            className="sm:hidden flex items-center justify-center w-8 h-8 rounded-[5px] bg-[#0A0D15] border border-white/10 hover:border-white/25 text-slate-400 hover:text-white transition-colors"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          {/* Desktop Search Trigger */}
          <button
            onClick={() => setIsSearchOpen(true)}
            className="hidden sm:flex items-center justify-between w-56 lg:w-72 h-8 px-2.5 rounded-[5px] bg-[#0A0D15] border border-white/10 hover:border-white/25 text-slate-400 hover:text-white transition-colors group cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-slate-500 group-hover:text-slate-300 transition-colors" />
              <span className="text-xs text-slate-400 font-sans">Search docs...</span>
            </div>
            <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.06] text-slate-400 border border-white/10 group-hover:border-white/20">
              ⌘K
            </kbd>
          </button>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden lg:inline-flex text-[11px] font-mono text-emerald-400 items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>API v2.4 Active</span>
          </span>

          <button
            onClick={onBackToHome}
            className="h-8 px-3 rounded-[5px] bg-[#FF5E2B] hover:bg-[#e84f20] text-white font-semibold text-xs flex items-center gap-1.5 transition-colors"
          >
            <span>Deploy</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Search Popup Modal (Cmd+K Dialog) */}
      {isSearchOpen && (
        <div 
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setIsSearchOpen(false);
            }
          }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4 p-4 animate-in fade-in duration-150"
        >
          <div className="relative w-full max-w-xl bg-[#0B0D14] border border-white/15 rounded-[8px] overflow-hidden shadow-2xl flex flex-col font-sans">
            
            {/* Top Search Input Row */}
            <div className="flex items-center px-4 py-3 gap-3 border-b border-white/10 bg-[#07090E]">
              <Search className="w-4 h-4 text-[#FF5E2B] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleModalKeyDown}
                placeholder="Search documentation, guides, and specs..."
                className="w-full bg-transparent border-0 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedIndex(0);
                  }}
                  className="p-1 text-slate-400 hover:text-white rounded-[3px] hover:bg-white/5 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-white/[0.06] border border-white/10 text-slate-400 hover:text-white"
              >
                ESC
              </button>
            </div>

            {/* Results or Empty State */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filteredDocs.length > 0 ? (
                <>
                  <div className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">
                    {searchQuery.trim() === '' ? 'All Documentation' : `Matching Results (${filteredDocs.length})`}
                  </div>
                  {filteredDocs.map((doc, idx) => {
                    const isSelected = idx === selectedIndex;
                    return (
                      <button
                        key={doc.id}
                        onClick={() => selectDoc(doc.id)}
                        onMouseEnter={() => setSelectedIndex(idx)}
                        className={`w-full text-left p-2.5 rounded-[5px] transition-colors flex items-start justify-between gap-3 ${
                          isSelected 
                            ? 'bg-white/[0.08] text-white border-l-2 border-[#FF5E2B]' 
                            : 'text-slate-300 hover:bg-white/[0.03]'
                        }`}
                      >
                        <div className="space-y-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono text-[#FF5E2B] font-semibold uppercase shrink-0">
                              {doc.category}
                            </span>
                            <span className="text-white/20 text-xs">/</span>
                            <span className="text-xs font-semibold text-white truncate">
                              {doc.title}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 line-clamp-1 font-normal">
                            {doc.summary}
                          </p>
                        </div>
                        <div className="shrink-0 flex items-center gap-1.5 pt-0.5">
                          <span className="text-[10px] font-mono text-slate-500 hidden sm:inline">
                            {doc.readTime}
                          </span>
                          <ChevronRight className={`w-3.5 h-3.5 ${isSelected ? 'text-[#FF5E2B]' : 'text-slate-600'}`} />
                        </div>
                      </button>
                    );
                  })}
                </>
              ) : (
                <div className="py-12 text-center space-y-2">
                  <p className="text-xs font-mono text-slate-400">No documentation found for "{searchQuery}"</p>
                  <p className="text-[11px] text-slate-500">Try searching for "QUIC", "latency", "TypeScript", or "Firecracker"</p>
                </div>
              )}
            </div>

            {/* Modal Keyboard Shortcuts Legend */}
            <div className="px-4 py-2.5 bg-[#07090E] border-t border-white/10 flex items-center justify-between text-[11px] font-mono text-slate-500">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 rounded bg-white/5 border border-white/10 text-[10px]">↑</kbd>
                  <kbd className="px-1 py-0.5 rounded bg-white/5 border border-white/10 text-[10px]">↓</kbd>
                  <span>Navigate</span>
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px]">↵</kbd>
                  <span>Select</span>
                </span>
              </div>
              <div className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 rounded bg-white/5 border border-white/10 text-[10px]">ESC</kbd>
                <span>Close</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Docs Body Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        
        {/* Left Sidebar Navigation */}
        <aside className="w-64 shrink-0 border-r border-white/10 p-6 hidden md:block space-y-6 overflow-y-auto max-h-[calc(100vh-64px)] sticky top-16">
          <div className="space-y-6">
            {docsCategories.map((cat, catIdx) => (
              <div key={catIdx} className="space-y-2">
                <div className="text-[11px] font-mono uppercase font-semibold text-slate-500 tracking-wider">
                  {cat.name}
                </div>
                <div className="space-y-1">
                  {cat.items.map((item) => {
                    const isActive = activeDocId === item.id;
                    return (
                      <button
                        key={item.id}
                        onClick={() => selectDoc(item.id)}
                        className={`w-full text-left py-1.5 px-2.5 rounded-[4px] text-xs font-medium transition-colors flex items-center justify-between ${
                          isActive
                            ? 'bg-white/[0.08] text-white font-semibold border-l-2 border-[#FF5E2B]'
                            : 'text-slate-400 hover:text-white hover:bg-white/[0.02]'
                        }`}
                      >
                        <span className="truncate">{item.title}</span>
                        <span className="text-[10px] font-mono text-slate-500">{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* Central Article Content Area */}
        <main className="flex-1 min-w-0 p-6 sm:p-10 lg:p-12 space-y-8 max-w-3xl">
          
          {/* Breadcrumb Header */}
          <div className="space-y-3 border-b border-white/10 pb-6">
            <div className="flex items-center gap-1.5 text-xs font-mono text-slate-500 overflow-hidden">
              <span className="shrink-0">Docs</span>
              <ChevronRight className="w-3 h-3 text-slate-600 shrink-0" />
              <span className="hidden sm:inline whitespace-nowrap shrink-0">{activeDoc.category}</span>
              <ChevronRight className="w-3 h-3 text-slate-600 shrink-0 hidden sm:inline" />
              <span className="text-[#FF7A00] font-semibold whitespace-nowrap truncate">{activeDoc.title}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-heading tracking-tight leading-snug">
              {activeDoc.title}
            </h1>

            {/* Non-wrapping Metadata Indicator Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-[5px] bg-[#0A0D15] border border-white/10 text-xs font-mono text-slate-400">
              <span className="text-slate-300 whitespace-nowrap">{activeDoc.readTime}</span>
              <span className="text-white/20">/</span>
              <span className="text-slate-300 whitespace-nowrap">{activeDoc.version}</span>
              <span className="text-white/20 hidden sm:inline">/</span>
              <span className="text-emerald-400 font-semibold whitespace-nowrap hidden sm:inline">Verified Spec</span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal bg-[#0B0D14] p-4 rounded-[6px] border border-white/5 mt-4">
              {activeDoc.summary}
            </p>
          </div>

          {/* Rendered Document Sections */}
          <div className="space-y-8">
            {activeDoc.sections.map((section, sIdx) => (
              <div key={sIdx} className="space-y-3">
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  {section.heading}
                </h2>

                {section.content && (
                  <div className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal whitespace-pre-line space-y-2">
                    {section.content}
                  </div>
                )}

                {section.code && (
                  <div className="rounded-[6px] bg-[#0A0D15] border border-white/10 overflow-hidden font-mono text-xs my-3">
                    <div className="p-2.5 bg-[#07090E] border-b border-white/10 flex items-center justify-between text-[11px] text-slate-400 px-4">
                      <span>{section.language.toUpperCase()}</span>
                      <button
                        onClick={() => handleCopyCode(section.code, `code-${sIdx}`)}
                        className="flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors"
                      >
                        {copiedCodeId === `code-${sIdx}` ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <pre className="p-4 text-slate-200 overflow-x-auto leading-relaxed">
                      {section.code}
                    </pre>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Pagination Controls */}
          <div className="pt-8 border-t border-white/10 flex items-center justify-between gap-4 font-mono text-xs">
            {prevDocId ? (
              <button
                onClick={() => selectDoc(prevDocId)}
                className="px-3 py-2 rounded-[5px] bg-[#0A0D15] border border-white/10 hover:border-white/25 text-slate-300 hover:text-white flex items-center gap-2 transition-all text-left group"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#FF5E2B] group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-xs font-semibold text-white">Prev</span>
                <span className="text-white/20 hidden sm:inline">|</span>
                <span className="text-slate-400 truncate max-w-[140px] hidden sm:inline">{docsContent[prevDocId]?.title}</span>
              </button>
            ) : <div />}

            {nextDocId ? (
              <button
                onClick={() => selectDoc(nextDocId)}
                className="px-3 py-2 rounded-[5px] bg-[#0A0D15] border border-white/10 hover:border-white/25 text-slate-300 hover:text-white flex items-center gap-2 transition-all text-right ml-auto group"
              >
                <span className="text-slate-400 truncate max-w-[140px] hidden sm:inline">{docsContent[nextDocId]?.title}</span>
                <span className="text-white/20 hidden sm:inline">|</span>
                <span className="text-xs font-semibold text-white">Next</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#FF5E2B] group-hover:translate-x-0.5 transition-transform" />
              </button>
            ) : <div />}
          </div>

        </main>

        {/* Right Rail: Quick Invariant Specs */}
        <aside className="w-64 shrink-0 p-6 hidden lg:block border-l border-white/10 space-y-6 text-xs sticky top-16 max-h-[calc(100vh-64px)]">
          <div className="space-y-4">
            <div className="text-[11px] font-mono uppercase font-semibold text-slate-500 tracking-wider">
              Edge Engine Status
            </div>

            <div className="p-3.5 rounded-[5px] bg-[#0A0D15] border border-white/10 space-y-2 font-mono">
              <div className="text-emerald-400 font-semibold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>All 38 POPs Synced</span>
              </div>
              <div className="text-slate-400 text-[11px]">Global P99: 1.18ms</div>
              <div className="text-slate-400 text-[11px]">Uptime: 99.999%</div>
            </div>

            <div className="space-y-2 pt-2 border-t border-white/5 font-mono text-[11px]">
              <div className="text-slate-500 uppercase font-semibold">Specification Links</div>
              <div className="space-y-1 text-slate-400">
                <a href="#github" className="block hover:text-white transition-colors">GitHub Repository ↗</a>
                <a href="#npm" className="block hover:text-white transition-colors">NPM Package Registry ↗</a>
                <a href="#rfc" className="block hover:text-white transition-colors">QUIC RFC 9000 Spec ↗</a>
                <a href="#soc2" className="block hover:text-white transition-colors">SOC-2 Type II Audit ↗</a>
              </div>
            </div>
          </div>
        </aside>

      </div>

    </div>
  );
}