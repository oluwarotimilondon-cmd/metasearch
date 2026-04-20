import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Server, Globe, Database, Zap, Shield, Cpu } from 'lucide-react';

export function ArchitectureView() {
  const diagram = `
[USER_REQUEST]
   │
   ▼
[API_GATEWAY_V3]
   │
   ├─► [AI_PARSER] ──┐
   │                 ▼
   ├─► [REDIS_MESH] ◄─► [GDS_AGGR]
   │                 ▲
   └─► [PRICE_PRED] ─┘
   │
   ▼
[RANKING_ENGINE]
  `;

  return (
    <div className="w-full max-w-7xl mx-auto py-24 px-6">
      <div className="mb-16 geo-border">
        <h2 className="text-xs font-bold text-[#94A3B8] uppercase tracking-[2px] mb-4">System Architecture</h2>
        <h3 className="text-4xl md:text-6xl font-extrabold text-[#F1F5F9] tracking-tighter mb-4 uppercase">
          GLOBAL INTEL OS.
        </h3>
        <p className="text-[#94A3B8] max-w-2xl text-sm leading-relaxed">
          Aether's core engine is designed for sub-42ms latency across our global edge mesh, 
          leveraging neural parsing and distributed supply aggregation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-1 mb-1 bg-white/10 border border-white/10 rounded overflow-hidden">
        <div className="bg-[#0F172A] p-8">
          <Zap className="w-6 h-6 text-[#38BDF8] mb-4" />
          <h4 className="text-[#F1F5F9] font-bold uppercase tracking-widest text-xs mb-2">Latency Control</h4>
          <p className="text-[#94A3B8] text-xs leading-relaxed">
            Edge-cached results and predictive pre-fetching ensure instant results even in low-bandwidth environments.
          </p>
        </div>
        <div className="bg-[#0F172A] p-8">
          <Globe className="w-6 h-6 text-[#38BDF8] mb-4" />
          <h4 className="text-[#F1F5F9] font-bold uppercase tracking-widest text-xs mb-2">Supply Mesh</h4>
          <p className="text-[#94A3B8] text-xs leading-relaxed">
            Normalization engine for 840+ pipelines, handling everything from GDS to local bus operators.
          </p>
        </div>
        <div className="bg-[#0F172A] p-8">
          <Cpu className="w-6 h-6 text-[#38BDF8] mb-4" />
          <h4 className="text-[#F1F5F9] font-bold uppercase tracking-widest text-xs mb-2">Neural Layer</h4>
          <p className="text-[#94A3B8] text-xs leading-relaxed">
            LLM-powered personalization and price forecasting models trained on billions of historical data points.
          </p>
        </div>
      </div>

      <div className="bg-black border border-white/10 rounded p-8 overflow-x-auto my-12">
        <pre className="text-[#94A3B8] font-mono text-[10px] leading-tight">
          {diagram}
        </pre>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="geo-border">
          <h3 className="text-xs font-bold text-[#94A3B8] uppercase tracking-[2px] mb-6">Technical Stack</h3>
          <ul className="space-y-6">
            <li className="flex items-center gap-4 text-[#94A3B8]">
              <div className="w-10 h-10 rounded bg-[#1E293B] flex items-center justify-center text-[#38BDF8] border border-white/5">
                <Server className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[#F1F5F9] text-xs font-bold uppercase tracking-widest">Backend: Go / Node.js</p>
                <p className="text-[10px] uppercase tracking-wider opacity-60">High-concurrency microservices mesh.</p>
              </div>
            </li>
            <li className="flex items-center gap-4 text-[#94A3B8]">
              <div className="w-10 h-10 rounded bg-[#1E293B] flex items-center justify-center text-[#38BDF8] border border-white/5">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[#F1F5F9] text-xs font-bold uppercase tracking-widest">Data: PostgreSQL + Redis</p>
                <p className="text-[10px] uppercase tracking-wider opacity-60">ACID compliance for bookings, sub-ms cache.</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="bg-[#1E293B] p-8 border border-white/10 rounded">
          <h3 className="text-xs font-bold text-[#38BDF8] uppercase tracking-[2px] mb-4">Monetization Hub</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-[#0F172A] p-4 rounded">
              <div className="text-xl font-bold text-[#F1F5F9]">$0.42</div>
              <div className="text-[9px] text-[#94A3B8] uppercase tracking-widest">Avg CPC</div>
            </div>
            <div className="bg-[#0F172A] p-4 rounded">
              <div className="text-xl font-bold text-[#F1F5F9]">4.8%</div>
              <div className="text-[9px] text-[#94A3B8] uppercase tracking-widest">Conv. Rate</div>
            </div>
          </div>
          <div className="space-y-2">
            {['CPC Auction System', 'CPA Direct Pipelines', 'Neural Ad Layer', 'B2B API Mesh'].map(item => (
              <div key={item} className="flex items-center gap-2 text-[#94A3B8] text-[10px] uppercase tracking-widest">
                <div className="w-1 h-1 bg-[#38BDF8]" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
