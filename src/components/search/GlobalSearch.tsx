import React, { useState } from 'react';
import { Calendar as CalendarIcon, MapPin, Plane, Hotel, Train, Search, ArrowRightLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { motion } from 'motion/react';

export function GlobalSearch() {
  const [date, setDate] = useState<Date>();
  const [activeTab, setActiveTab] = useState('flights');

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Tabs defaultValue="flights" className="w-full" onValueChange={setActiveTab}>
        <div className="flex justify-center mb-8">
          <TabsList className="bg-[#1E293B] border border-white/10 p-1 h-10 rounded">
            <TabsTrigger value="flights" className="rounded px-4 text-[10px] uppercase tracking-widest data-[state=active]:bg-[#38BDF8] data-[state=active]:text-[#0F172A]">
              Flights
            </TabsTrigger>
            <TabsTrigger value="hotels" className="rounded px-4 text-[10px] uppercase tracking-widest data-[state=active]:bg-[#38BDF8] data-[state=active]:text-[#0F172A]">
              Hotels
            </TabsTrigger>
            <TabsTrigger value="transport" className="rounded px-4 text-[10px] uppercase tracking-widest data-[state=active]:bg-[#38BDF8] data-[state=active]:text-[#0F172A]">
              Transport
            </TabsTrigger>
          </TabsList>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#1E293B]/50 border border-white/10 p-6 rounded-lg shadow-2xl"
        >
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative group">
                <label className="text-[10px] text-[#38BDF8] uppercase tracking-wider mb-2 block">Origin</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                  <Input 
                    placeholder="Enter city or airport" 
                    className="h-12 pl-12 bg-[#0F172A] border-white/10 text-[#F1F5F9] placeholder:text-[#94A3B8]/30 rounded focus:ring-1 focus:ring-[#38BDF8]/50 transition-all"
                  />
                </div>
              </div>
              <div className="relative group">
                <label className="text-[10px] text-[#38BDF8] uppercase tracking-wider mb-2 block">Destination</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
                  <Input 
                    placeholder="Where to?" 
                    className="h-12 pl-12 bg-[#0F172A] border-white/10 text-[#F1F5F9] placeholder:text-[#94A3B8]/30 rounded focus:ring-1 focus:ring-[#38BDF8]/50 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <label className="text-[10px] text-[#38BDF8] uppercase tracking-wider mb-2 block">Schedule</label>
                <Popover>
                  <PopoverTrigger
                    className={cn(
                      "h-12 w-full flex items-center justify-start px-4 text-left text-sm font-normal bg-[#0F172A] border border-white/10 text-[#F1F5F9] hover:bg-white/5 rounded cursor-pointer",
                      !date && "text-[#94A3B8]/30"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4 text-[#94A3B8]" />
                    {date ? format(date, "PPP") : <span>Select Date</span>}
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-[#1E293B] border-white/10" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      className="text-[#F1F5F9]"
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div className="flex items-end">
                <Button className="h-12 px-10 bg-[#38BDF8] text-[#0F172A] hover:bg-[#38BDF8]/90 rounded font-bold uppercase tracking-widest text-xs transition-all active:scale-95 w-full md:w-auto">
                  Execute Search
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </Tabs>
    </div>
  );
}
