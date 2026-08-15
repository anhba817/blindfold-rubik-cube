import React, { useState } from 'react';
import { AppTab } from './types';
import { Navbar } from './components/Navbar';
import { TutorialContainer } from './components/Tutorials/TutorialContainer';
import { TracingPractice } from './components/Practice/TracingPractice';
import { LetterPairTrainer } from './components/Practice/LetterPairTrainer';
import { BlindfoldSimulator } from './components/Practice/BlindfoldSimulator';
import { AlgorithmTrainer } from './components/Practice/AlgorithmTrainer';
import { AiCoachModal } from './components/AiCoachModal';
import { BookOpen, Sparkles, Target, EyeOff, ListOrdered, Bot } from 'lucide-react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<AppTab>('tutorials');
  const [showCoach, setShowCoach] = useState<boolean>(false);
  const [showLetters, setShowLetters] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-sans selection:bg-blue-600 selection:text-white">
      {/* Top Navbar */}
      <Navbar
        currentTab={currentTab}
        onTabChange={(tab) => setCurrentTab(tab)}
        onOpenCoach={() => setShowCoach(true)}
        showLetters={showLetters}
        onToggleLetters={() => setShowLetters((prev) => !prev)}
      />

      {/* Main App Content Viewport with Geometric Dot Grid Layer */}
      <main className="flex-1 w-full pb-16 relative">
        <div className="absolute inset-0 geometric-dots-bg opacity-40 pointer-events-none" />
        <div className="relative z-10">
          {currentTab === 'tutorials' && <TutorialContainer />}
          {currentTab === 'tracing-practice' && <TracingPractice />}
          {currentTab === 'pair-trainer' && <LetterPairTrainer />}
          {currentTab === 'blind-simulator' && <BlindfoldSimulator />}
          {currentTab === 'alg-sheet' && <AlgorithmTrainer />}
        </div>
      </main>

      {/* AI Coach Dialog Modal */}
      <AiCoachModal isOpen={showCoach} onClose={() => setShowCoach(false)} />

      {/* Geometric Balance Styled Footer */}
      <footer className="border-t border-slate-800 bg-slate-900/90 backdrop-blur py-6 px-6 text-center text-xs text-slate-400 space-y-3 z-10 relative">
        <div className="flex flex-wrap items-center justify-center gap-4 text-slate-400 font-medium">
          <button onClick={() => setCurrentTab('tutorials')} className="hover:text-blue-400 transition-colors">
            Tutorial Mode
          </button>
          <span className="text-slate-700">&bull;</span>
          <button onClick={() => setCurrentTab('tracing-practice')} className="hover:text-blue-400 transition-colors">
            Tracing Quiz
          </button>
          <span className="text-slate-700">&bull;</span>
          <button onClick={() => setCurrentTab('pair-trainer')} className="hover:text-blue-400 transition-colors">
            Memo Practice & Pairs
          </button>
          <span className="text-slate-700">&bull;</span>
          <button onClick={() => setCurrentTab('blind-simulator')} className="hover:text-blue-400 transition-colors">
            3BLD Simulator
          </button>
          <span className="text-slate-700">&bull;</span>
          <button onClick={() => setCurrentTab('alg-sheet')} className="hover:text-blue-400 transition-colors">
            Algorithms
          </button>
        </div>
        <div className="flex items-center justify-center gap-3 text-[11px] text-slate-500 uppercase tracking-widest font-mono">
          <span>BLND.SOLVE</span>
          <span>&bull;</span>
          <span>Old Pochmann & M2 Engine</span>
        </div>
      </footer>
    </div>
  );
}
