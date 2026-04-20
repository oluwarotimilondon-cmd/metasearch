import React, { useState, useEffect } from 'react';
import { Navbar } from './components/layout/Navbar';
import { GlobalSearch } from './components/search/GlobalSearch';
import { ResultCard } from './components/results/ResultCard';
import { AuraAssistant } from './components/ai/AuraAssistant';
import { ArchitectureView } from './components/system/ArchitectureView';
import { MOCK_RESULTS } from './lib/mockData';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDown, Globe2, ShieldCheck, Zap } from 'lucide-react';

export default function App() {
  const [currency, setCurrency] = useState('USD');
  const [language, setLanguage] = useState('en');
  const { scrollY } = useScroll();
  
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.95]);

  return (
    <div className="min-h-screen bg-[#0F172A] selection:bg-[#38BDF8] selection:text-[#0F172A]">
      <Navbar 
        currentCurrency={currency} 
        currentLanguage={language}
        onCurrencyChange={setCurrency}
        onLanguageChange={setLanguage}
      />

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-6 overflow-hidden bg-aura-gradient">
        <motion.div 
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative z-10 text-center w-full max-w-5xl"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="inline-block px-3 py-1 bg-[#38BDF8]/10 border border-[#38BDF8] text-[#38BDF8] text-[10px] uppercase tracking-[2px] rounded-full mb-6">
              Neural Search v4.2 Active
            </div>
            <h1 className="text-[10vw] md:text-[8vw] font-extrabold leading-[0.9] tracking-[-0.04em] text-[#F1F5F9] mb-8 uppercase">
              AETHER / INTEL
            </h1>
            <p className="text-base md:text-lg text-[#94A3B8] max-w-2xl mx-auto font-medium mb-12">
              Global travel intelligence operating system. 
              Aggregating 4.2M+ SKUs across 192 countries with 99.98% inventory accuracy.
            </p>
          </motion.div>

          <GlobalSearch />
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[#38BDF8]/40"
        >
          <ArrowDown className="w-6 h-6" />
        </motion.div>
      </section>

      {/* Results Section */}
      <section className="max-w-7xl mx-auto py-24 px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div className="geo-border">
            <h2 className="text-xs font-bold text-[#94A3B8] uppercase tracking-[2px] mb-2">Live Market Feed</h2>
            <p className="text-2xl font-bold text-[#F1F5F9]">Aggregated Global Inventory</p>
          </div>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-white/10 text-[10px] uppercase tracking-wider text-[#94A3B8]">
              <Zap className="w-3 h-3 text-[#38BDF8]" />
              Latency: 42ms
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-[#1E293B] border border-white/10 text-[10px] uppercase tracking-wider text-[#94A3B8]">
              <ShieldCheck className="w-3 h-3 text-[#10B981]" />
              Nodes: 192/194
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {MOCK_RESULTS.map((result) => (
            <ResultCard key={result.id} result={result} currencyCode={currency} />
          ))}
        </div>
      </section>

      {/* Global Coverage Section */}
      <section className="bg-[#1E293B] text-[#F1F5F9] py-32 px-6 border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="geo-border mb-8">
              <h2 className="text-xs font-bold text-[#94A3B8] uppercase tracking-[2px] mb-4">Edge Infrastructure</h2>
              <h3 className="text-5xl md:text-7xl font-extrabold tracking-tighter leading-[0.9] uppercase">
                GLOBAL MESH<br />ACTIVE.
              </h3>
            </div>
            <p className="text-lg text-[#94A3B8] mb-12 leading-relaxed">
              Our regional relay nodes optimize cache for emerging markets, 
              ensuring high-speed access even on low-bandwidth 2G/3G connectivity.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-[#0F172A] p-6 rounded border border-white/5">
                <div className="text-3xl font-bold text-[#38BDF8] mb-1">192</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-[#94A3B8]">Countries</div>
              </div>
              <div className="bg-[#0F172A] p-6 rounded border border-white/5">
                <div className="text-3xl font-bold text-[#38BDF8] mb-1">840+</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-[#94A3B8]">Pipelines</div>
              </div>
              <div className="bg-[#0F172A] p-6 rounded border border-white/5">
                <div className="text-3xl font-bold text-[#38BDF8] mb-1">50+</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-[#94A3B8]">Langs</div>
              </div>
              <div className="bg-[#0F172A] p-6 rounded border border-white/5">
                <div className="text-3xl font-bold text-[#38BDF8] mb-1">14.2k</div>
                <div className="text-[10px] uppercase tracking-widest font-bold text-[#94A3B8]">TPS</div>
              </div>
            </div>
          </div>
          <div className="relative aspect-square bg-[#0F172A] rounded-lg border border-white/10 overflow-hidden flex items-center justify-center p-12">
            <div className="absolute inset-0 opacity-20" style={{ 
              backgroundImage: `url('data:image/svg+xml,<svg width="40" height="40" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg"><path d="M0 0h40v40H0z" fill="none"/><path d="M0 20h40M20 0v40" stroke="%2338BDF8" stroke-width="0.5" opacity="0.5"/></svg>')`
            }} />
            <div className="relative z-10 text-center">
              <Globe2 className="w-48 h-48 text-[#38BDF8] mx-auto mb-8 opacity-50" />
              <div className="text-xl font-bold mb-2 uppercase tracking-wider">Aether Core</div>
              <p className="text-[#94A3B8] text-xs uppercase tracking-widest">
                Distributed Intelligence Layer
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architecture View */}
      <ArchitectureView />

      {/* Footer */}
      <footer className="border-t border-white/10 py-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <div className="text-2xl font-bold tracking-tighter text-white mb-4">AURA</div>
            <p className="text-white/40 max-w-xs text-sm">
              The future of travel is intelligent. Built for the next billion travelers.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Platform</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li><a href="#" className="hover:text-white">Flights</a></li>
                <li><a href="#" className="hover:text-white">Hotels</a></li>
                <li><a href="#" className="hover:text-white">Transport</a></li>
                <li><a href="#" className="hover:text-white">Aura AI</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Company</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li><a href="#" className="hover:text-white">About</a></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Press</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-widest">Legal</h4>
              <ul className="space-y-2 text-sm text-white/40">
                <li><a href="#" className="hover:text-white">Privacy</a></li>
                <li><a href="#" className="hover:text-white">Terms</a></li>
                <li><a href="#" className="hover:text-white">GDPR</a></li>
                <li><a href="#" className="hover:text-white">Cookies</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] text-white/20 uppercase tracking-[0.2em]">
          <div>© 2026 Aura Travel Intelligence Platform</div>
          <div>Designed by Aura Systems Architect</div>
        </div>
      </footer>

      <AuraAssistant />
    </div>
  );
}
