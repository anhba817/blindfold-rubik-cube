import React, { useState, useEffect } from 'react';
import { LetterPairEntry } from '../../types';
import {
  DEFAULT_LETTER_PAIRS,
  getAllSavedLetterPairs,
  getLetterPairData,
  saveCustomLetterPair,
} from '../../lib/letterPairsData';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  Shuffle,
  Search,
  BookOpen,
  Bot,
  RotateCcw,
  CheckCircle2,
  Edit3,
  Save,
  Volume2,
  Clock,
  Zap,
  Layers,
} from 'lucide-react';

export const LetterPairTrainer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'ai-story' | 'dictionary'>('flashcards');

  // Flashcards state
  const [currentPair, setCurrentPair] = useState<string>('DK');
  const [isRevealed, setIsRevealed] = useState<boolean>(false);
  const [userInput, setUserInput] = useState<string>('');
  const [score, setScore] = useState<{ correct: number; total: number }>({ correct: 0, total: 0 });
  const [streak, setStreak] = useState<number>(0);

  // AI Story Generator state
  const [storyInputPairs, setStoryInputPairs] = useState<string>('DK RO MA GS');
  const [storyTheme, setStoryTheme] = useState<string>('Humorous & Action-Packed');
  const [aiStoryResult, setAiStoryResult] = useState<{ pairs: any[]; chainedStory: string } | null>(null);
  const [isGeneratingStory, setIsGeneratingStory] = useState<boolean>(false);
  const [storyError, setStoryError] = useState<string | null>(null);

  // Dictionary state
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [editingPair, setEditingPair] = useState<LetterPairEntry | null>(null);
  const [dictionary, setDictionary] = useState<Record<string, LetterPairEntry>>(getAllSavedLetterPairs());

  const letters = 'ABCDEFGHIJKLMNOPQRSTUVWX'.split('');

  const generateRandomPair = () => {
    const l1 = letters[Math.floor(Math.random() * letters.length)];
    let l2 = letters[Math.floor(Math.random() * letters.length)];
    while (l2 === l1) {
      l2 = letters[Math.floor(Math.random() * letters.length)];
    }
    const pair = `${l1}${l2}`;
    setCurrentPair(pair);
    setIsRevealed(false);
    setUserInput('');
  };

  useEffect(() => {
    generateRandomPair();
  }, []);

  const handleReveal = () => {
    setIsRevealed(true);
  };

  const handleNextCard = (wasCorrect?: boolean) => {
    if (wasCorrect !== undefined) {
      setScore((prev) => ({
        correct: prev.correct + (wasCorrect ? 1 : 0),
        total: prev.total + 1,
      }));
      if (wasCorrect) {
        setStreak((prev) => prev + 1);
        if ((streak + 1) % 5 === 0) {
          confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
        }
      } else {
        setStreak(0);
      }
    }
    generateRandomPair();
  };

  const handleGenerateAiStory = async () => {
    setIsGeneratingStory(true);
    setStoryError(null);
    setAiStoryResult(null);

    try {
      const rawTokens = storyInputPairs.toUpperCase().trim().split(/\s+/).filter(Boolean);
      const formattedPairs: string[] = [];

      for (const token of rawTokens) {
        if (token.length === 2) {
          formattedPairs.push(token);
        } else if (token.length > 2) {
          // split into pairs
          for (let i = 0; i < token.length; i += 2) {
            if (i + 1 < token.length) formattedPairs.push(token.slice(i, i + 2));
            else formattedPairs.push(token.slice(i, i + 1));
          }
        } else {
          formattedPairs.push(token);
        }
      }

      if (formattedPairs.length === 0) {
        setStoryError('Please enter at least 1 letter pair (e.g. DK RO MA)');
        setIsGeneratingStory(false);
        return;
      }

      const res = await fetch('/api/gemini/mnemonic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          letterPairs: formattedPairs,
          theme: storyTheme,
        }),
      });

      if (!res.ok) {
        throw new Error('Failed to reach AI service');
      }

      const data = await res.json();
      setAiStoryResult(data);
    } catch (err: any) {
      console.error(err);
      setStoryError(err.message || 'Error generating story');
    } finally {
      setIsGeneratingStory(false);
    }
  };

  const handleSaveEdit = () => {
    if (!editingPair) return;
    saveCustomLetterPair(editingPair);
    setDictionary(getAllSavedLetterPairs());
    setEditingPair(null);
  };

  const currentPairData = getLetterPairData(currentPair);

  // Filter dictionary
  const filteredDictEntries: LetterPairEntry[] = (Object.values(dictionary) as LetterPairEntry[]).filter(
    (e: LetterPairEntry) =>
      e.pair.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.imageDescription.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Header & Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-slate-100 tracking-tight">
              Letter Pair Memorization Trainer
            </h2>
            <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
              Speffz Memory
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Build rapid recall for 2-letter pairs and generate vivid AI story mnemonics for complete solves.
          </p>
        </div>

        {/* Sub tabs */}
        <div className="flex items-center bg-slate-950 p-1.5 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded font-medium transition-all ${
              activeTab === 'flashcards' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Speed Flashcards</span>
          </button>
          <button
            onClick={() => setActiveTab('ai-story')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded font-medium transition-all ${
              activeTab === 'ai-story' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Bot className="w-3.5 h-3.5" />
            <span>AI Story Generator</span>
          </button>
          <button
            onClick={() => setActiveTab('dictionary')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded font-medium transition-all ${
              activeTab === 'dictionary' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Pair Dictionary</span>
          </button>
        </div>
      </div>

      {/* Tab 1: Flashcards Mode */}
      {activeTab === 'flashcards' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Flashcard Card */}
          <div className="md:col-span-8 space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-8 shadow-xl flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[360px]">
              {/* Card top badge */}
              <div className="absolute top-4 left-4 text-xs font-mono text-slate-500 uppercase tracking-widest">
                Letter Pair Card
              </div>
              <div className="absolute top-4 right-4 flex items-center gap-2">
                <span className="text-xs px-2.5 py-1 rounded bg-slate-800 border border-slate-700 font-mono font-bold text-blue-400">
                  Streak: {streak} 🔥
                </span>
              </div>

              {/* Pair Large Display */}
              <div className="my-6">
                <div className="text-7xl sm:text-8xl font-black font-mono tracking-widest text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-200 to-blue-400 drop-shadow-md">
                  {currentPair}
                </div>
              </div>

              {/* Reveal Section */}
              {isRevealed ? (
                <div className="space-y-3 max-w-md animate-fadeIn">
                  <div className="inline-block px-4 py-1.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-300 font-bold text-lg">
                    {currentPairData.word}
                  </div>
                  <p className="text-sm text-slate-300 italic bg-slate-950/80 p-3 rounded-xl border border-slate-800">
                    "{currentPairData.imageDescription}"
                  </p>
                  <div className="flex items-center justify-center gap-3 pt-3">
                    <button
                      onClick={() => handleNextCard(true)}
                      className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/20 transition-all active:scale-95"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Got It Right!</span>
                    </button>
                    <button
                      onClick={() => handleNextCard(false)}
                      className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium text-xs transition-colors border border-slate-700"
                    >
                      Missed It
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-w-sm w-full">
                  <p className="text-xs text-slate-400">
                    Picture the image in your mind, then reveal to check:
                  </p>
                  <button
                    onClick={handleReveal}
                    className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md shadow-blue-600/30 transition-all active:scale-98"
                  >
                    Reveal Word & Image
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Stats Sidebar */}
          <div className="md:col-span-4 space-y-4">
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                Session Accuracy
              </h3>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-center">
                  <div className="text-2xl font-black text-emerald-400 font-mono">{score.correct}</div>
                  <div className="text-[11px] text-slate-400 font-medium">Correct</div>
                </div>
                <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-center">
                  <div className="text-2xl font-black text-blue-400 font-mono">
                    {score.total > 0 ? `${Math.round((score.correct / score.total) * 100)}%` : '0%'}
                  </div>
                  <div className="text-[11px] text-slate-400 font-medium">Accuracy</div>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-xs text-slate-400 space-y-2">
                <p>
                  <strong>Pro Tip:</strong> High-speed 3BLD solvers spend under 0.5s per pair by visualizing concrete, absurd interactions rather than abstract words!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: AI Story Generator */}
      {activeTab === 'ai-story' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div>
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Bot className="w-5 h-5 text-blue-400" />
              AI Mnemonic & Story Generator (Powered by Gemini)
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Enter any sequence of letter pairs (e.g. from your cube scramble memo). The AI will generate vivid characters, actions, and a connected memory story!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Letter Pairs Sequence</label>
              <input
                type="text"
                value={storyInputPairs}
                onChange={(e) => setStoryInputPairs(e.target.value.toUpperCase())}
                placeholder="e.g. DK RO MA GS (or DKRO MAGS)"
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-2.5 text-sm font-mono text-slate-100 uppercase tracking-wider"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-300">Story Theme / Style</label>
              <select
                value={storyTheme}
                onChange={(e) => setStoryTheme(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl px-4 py-2.5 text-sm text-slate-200"
              >
                <option value="Humorous & Action-Packed">Humorous & Action-Packed</option>
                <option value="Sci-Fi & Cyberpunk">Sci-Fi & Cyberpunk</option>
                <option value="Fantasy & Medieval">Fantasy & Medieval</option>
                <option value="Absurd & Surreal">Absurd & Surreal Cartoon</option>
              </select>
            </div>
          </div>

          <button
            onClick={handleGenerateAiStory}
            disabled={isGeneratingStory}
            className="w-full py-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md shadow-blue-600/30 transition-all active:scale-98 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {isGeneratingStory ? (
              <>
                <Sparkles className="w-4 h-4 animate-spin" />
                <span>Crafting Vivid Story with Gemini...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Memorable Story</span>
              </>
            )}
          </button>

          {/* AI Result Card */}
          {aiStoryResult && (
            <div className="p-5 bg-blue-500/10 border border-blue-500/30 rounded-2xl space-y-4 animate-fadeIn">
              <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-400" />
                Chained Memorization Story
              </h4>
              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 text-sm text-slate-200 leading-relaxed italic">
                "{aiStoryResult.chainedStory}"
              </div>

              {/* Pair breakdowns */}
              {aiStoryResult.pairs && aiStoryResult.pairs.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 pt-2">
                  {aiStoryResult.pairs.map((p, idx) => (
                    <div key={idx} className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 space-y-1">
                      <div className="flex items-center justify-between font-mono font-bold">
                        <span className="text-blue-400 text-sm">{p.pair}</span>
                        <span className="text-slate-200 text-xs font-sans">{p.word}</span>
                      </div>
                      <p className="text-[11px] text-slate-400">{p.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Tab 3: Dictionary & Editor */}
      {activeTab === 'dictionary' && (
        <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-400" />
                Speffz Letter Pair Dictionary (500+ Words)
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Browse, search, or customize any letter pair image to match your personal memory palace.
              </p>
            </div>
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search pair (e.g. DK, Robot)..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100"
              />
            </div>
          </div>

          {/* Dictionary Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[480px] overflow-y-auto pr-1 scrollbar-thin">
            {filteredDictEntries.map((item) => (
              <div
                key={item.pair}
                className="p-3.5 bg-slate-950/70 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors flex items-start justify-between gap-2"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-blue-500/10 border border-blue-500/30 text-blue-300 font-mono font-bold text-xs">
                      {item.pair}
                    </span>
                    <strong className="text-xs text-slate-200">{item.word}</strong>
                    {item.isCustom && (
                      <span className="text-[9px] px-1 rounded bg-blue-900/60 text-blue-300">Custom</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-2">{item.imageDescription}</p>
                </div>
                <button
                  onClick={() => setEditingPair(item)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 shrink-0 transition-colors border border-slate-700"
                  title="Edit custom word for this pair"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingPair && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h4 className="font-bold text-slate-100 flex items-center gap-2">
              <Edit3 className="w-4 h-4 text-blue-400" />
              Customize Letter Pair {editingPair.pair}
            </h4>
            <div className="space-y-3 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Word / Character Name</label>
                <input
                  type="text"
                  value={editingPair.word}
                  onChange={(e) => setEditingPair({ ...editingPair, word: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100"
                />
              </div>
              <div className="space-y-1">
                <label className="text-slate-300 font-semibold">Sensory Image Description</label>
                <textarea
                  value={editingPair.imageDescription}
                  onChange={(e) => setEditingPair({ ...editingPair, imageDescription: e.target.value })}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-slate-100"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setEditingPair(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveEdit}
                className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-md shadow-blue-600/30"
              >
                <Save className="w-3.5 h-3.5" /> Save Pair
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
