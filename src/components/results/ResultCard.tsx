import React from 'react';
import { Star, Clock, MapPin, ExternalLink, ShieldCheck } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { TravelResult, CURRENCIES } from '@/src/types';
import { motion } from 'motion/react';

interface ResultCardProps {
  result: TravelResult;
  currencyCode: string;
}

export function ResultCard({ result, currencyCode }: ResultCardProps) {
  const currency = CURRENCIES.find(c => c.code === currencyCode) || CURRENCIES[0];
  const convertedPrice = (result.price * currency.rate).toLocaleString(undefined, {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <Card className="overflow-hidden bg-[#1E293B] border-white/10 hover:border-[#38BDF8]/50 transition-all group rounded">
        <div className="flex flex-col md:flex-row">
          <div className="relative w-full md:w-64 h-48 md:h-auto overflow-hidden">
            <img 
              src={result.image} 
              alt={result.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-2 left-2 flex gap-1">
              {result.tags.map(tag => (
                <Badge key={tag} className="bg-[#0F172A]/80 backdrop-blur-md border border-white/10 text-[9px] uppercase tracking-wider rounded-none">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <CardContent className="flex-1 p-6 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start mb-4">
                <div className="geo-border">
                  <h3 className="text-lg font-bold text-[#F1F5F9] mb-1 uppercase tracking-tight">{result.title}</h3>
                  <div className="flex items-center gap-2 text-[#94A3B8] text-[10px] uppercase tracking-widest">
                    {result.location && <><MapPin className="w-3 h-3" /> {result.location}</>}
                    {!result.location && <><ShieldCheck className="w-3 h-3" /> {result.provider}</>}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-[#F1F5F9]">
                    {currency.symbol}{convertedPrice}
                  </div>
                  <div className="text-[10px] text-[#94A3B8] uppercase tracking-[2px]">Market Rate</div>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 mt-4">
                {result.type === 'flight' && (
                  <div className="flex items-center gap-8 py-3 px-4 bg-[#0F172A] border border-white/5 rounded">
                    <div className="flex flex-col">
                      <span className="text-[10px] text-[#94A3B8] uppercase tracking-widest">Dep</span>
                      <span className="text-sm font-bold text-[#F1F5F9]">{result.departureTime}</span>
                    </div>
                    <div className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[9px] text-[#38BDF8] uppercase tracking-widest font-bold">{result.duration}</span>
                      <div className="w-full h-[1px] bg-white/10 relative">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1 h-1 bg-[#38BDF8]" />
                      </div>
                      <span className="text-[9px] text-[#94A3B8] uppercase tracking-widest">{result.stops === 0 ? 'Direct' : `${result.stops} Stop`}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-[10px] text-[#94A3B8] uppercase tracking-widest">Arr</span>
                      <span className="text-sm font-bold text-[#F1F5F9]">{result.arrivalTime}</span>
                    </div>
                  </div>
                )}
                
                <div className="flex flex-wrap gap-2">
                  {result.details.map(detail => (
                    <span key={detail} className="text-[10px] text-[#38BDF8] bg-[#38BDF8]/5 px-2 py-0.5 rounded-full border border-[#38BDF8]/20 uppercase tracking-widest">
                      {detail}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
              <div className="flex items-center gap-4">
                <div className="flex items-center text-[#38BDF8]">
                  <Star className="w-3 h-3 fill-current" />
                  <span className="ml-1 text-xs font-bold">{result.rating}</span>
                </div>
                <span className="text-[10px] text-[#94A3B8] uppercase tracking-widest">Match: 98.4%</span>
              </div>
              <Button className="bg-[#38BDF8] text-[#0F172A] hover:bg-[#38BDF8]/90 rounded px-6 font-bold uppercase tracking-widest text-[10px] h-9">
                View Intel
              </Button>
            </div>
          </CardContent>
        </div>
      </Card>
    </motion.div>
  );
}
