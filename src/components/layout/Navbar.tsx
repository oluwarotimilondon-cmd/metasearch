import React from 'react';
import { Globe, Menu, Search, User, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { CURRENCIES, LANGUAGES } from '@/src/types';

interface NavbarProps {
  onCurrencyChange: (code: string) => void;
  onLanguageChange: (code: string) => void;
  currentCurrency: string;
  currentLanguage: string;
}

export function Navbar({ onCurrencyChange, onLanguageChange, currentCurrency, currentLanguage }: NavbarProps) {
  const currency = CURRENCIES.find(c => c.code === currentCurrency);
  const language = LANGUAGES.find(l => l.code === currentLanguage);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A]/80 backdrop-blur-md border-b border-white/10 px-10 h-[60px] flex items-center">
      <div className="w-full flex items-center justify-between">
        <div className="flex items-center gap-10">
          <a href="/" className="text-xl font-extrabold tracking-[2px] text-[#38BDF8] uppercase">
            AETHER / SYS
          </a>
          
          <div className="hidden lg:flex items-center gap-6 text-[11px] uppercase tracking-[1px] text-[#94A3B8]">
            <div className="flex items-center gap-1">
              <span className="text-[#10B981]">●</span> Global Latency: 42ms
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#10B981]">●</span> Nodes: 192/194 Online
            </div>
            <div className="flex items-center gap-1">
              <span className="text-[#10B981]">●</span> TPS: 14.2k
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center rounded px-3 py-1 text-[11px] font-bold text-[#F1F5F9] hover:bg-white/5 transition-colors cursor-pointer uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 mr-2" />
              {language?.code.toUpperCase()}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#1E293B] border-white/10 text-[#F1F5F9]">
              {LANGUAGES.map((lang) => (
                <DropdownMenuItem 
                  key={lang.code} 
                  onClick={() => onLanguageChange(lang.code)}
                  className="hover:bg-white/5 cursor-pointer text-xs"
                >
                  <span className="mr-2">{lang.flag}</span> {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger className="inline-flex items-center justify-center rounded px-3 py-1 text-[11px] font-bold text-[#F1F5F9] hover:bg-white/5 transition-colors cursor-pointer uppercase tracking-wider">
              <Wallet className="w-3.5 h-3.5 mr-2" />
              {currency?.code}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="bg-[#1E293B] border-white/10 text-[#F1F5F9]">
              {CURRENCIES.map((curr) => (
                <DropdownMenuItem 
                  key={curr.code} 
                  onClick={() => onCurrencyChange(curr.code)}
                  className="hover:bg-white/5 cursor-pointer text-xs"
                >
                  {curr.code} - {curr.symbol}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="sm" className="hidden sm:flex text-[11px] font-bold text-[#F1F5F9] hover:bg-white/5 uppercase tracking-wider">
            Sign In
          </Button>
          
          <Button variant="ghost" size="icon" className="md:hidden text-[#F1F5F9]">
            <Menu className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
