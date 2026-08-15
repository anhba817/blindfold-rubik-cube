import React from 'react';
import { AppTab } from '../types';
import { BookOpen, Target, Sparkles, EyeOff, ListOrdered, Bot, RotateCcw } from 'lucide-react';

interface NavbarProps {
  currentTab: AppTab;
  onTabChange: (tab: AppTab) => void;
  onOpenCoach: () => void;
  showLetters: boolean;
  onToggleLetters: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onTabChange,
  onOpenCoach,
  showLetters,
  onToggleLetters,
}) => {
  const navItems: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: 'tutorials', label: 'Interactive Tutorials', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'tracing-practice', label: 'Cycle Tracing Quiz', icon: <Target className="w-4 h-4" /> },
    { id: 'pair-trainer', label: 'Letter Pair Trainer', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'blind-simulator', label: '3BLD Simulator', icon: <EyeOff className="w-4 h-4" /> },
    { id: 'alg-sheet', label: 'Algorithms & Setups', icon: <ListOrdered className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-slate-900/95 backdrop-blur border-b border-slate-800 text-slate-100 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* App Branding - Geometric Balance 4-Color Grid */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange('tutorials')}>
          <div className="grid grid-cols-2 gap-0.5 w-8 h-8 p-0.5 bg-slate-950 rounded border border-slate-800 shrink-0">
            <div className="bg-blue-500 rounded-[2px]"></div>
            <div className="bg-red-500 rounded-[2px]"></div>
            <div className="bg-green-500 rounded-[2px]"></div>
            <div className="bg-yellow-400 rounded-[2px]"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-base sm:text-lg font-bold tracking-tight text-white font-mono">
                BLND.SOLVE
              </span>
              <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
                3BLD
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block font-medium">Old Pochmann & M2 Method</p>
          </div>
        </div>

        {/* Center Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-950/80 p-1 rounded-lg border border-slate-800">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-md text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          {/* Toggle Speffz Letters */}
          <button
            onClick={onToggleLetters}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
              showLetters
                ? 'bg-blue-500/10 text-blue-300 border-blue-500/40 hover:bg-blue-500/20'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
            }`}
            title="Toggle Speffz Letter badges on cube stickers"
          >
            <span className="font-mono font-bold text-xs">A-X</span>
            <span className="hidden sm:inline text-[11px]">Letters {showLetters ? 'ON' : 'OFF'}</span>
          </button>

          {/* AI 3BLD Coach */}
          <button
            onClick={onOpenCoach}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white shadow-md shadow-blue-500/20 transition-all active:scale-95 border border-blue-400/30"
          >
            <Bot className="w-4 h-4 text-blue-200" />
            <span className="hidden sm:inline">AI 3BLD Coach</span>
            <span className="sm:hidden">Coach</span>
          </button>
        </div>
      </div>

      {/* Mobile Secondary Navigation Row */}
      <div className="lg:hidden flex items-center gap-1 px-3 py-2 border-t border-slate-800 overflow-x-auto scrollbar-none bg-slate-950/70">
        {navItems.map((item) => {
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
