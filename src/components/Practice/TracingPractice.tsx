import React, { useState, useEffect } from 'react';
import { CubeFacelets, TraceResult } from '../../types';
import { Cube3D } from '../Cube3D';
import { CubeNet2D } from '../CubeNet2D';
import { applyAlgorithm, generateScramble, generateShortScramble, getSolvedCube } from '../../lib/cubeEngine';
import { traceBlindfoldCube } from '../../lib/solver3bld';
import confetti from 'canvas-confetti';
import {
  RotateCcw,
  Sparkles,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Play,
  ChevronRight,
  ChevronLeft,
  Flame,
  Shuffle,
  Eye,
  AlertTriangle,
  Lightbulb,
} from 'lucide-react';

export const TracingPractice: React.FC = () => {
  const [scramble, setScramble] = useState<string>('');
  const [cube, setCube] = useState<CubeFacelets>(getSolvedCube());
  const [solution, setSolution] = useState<TraceResult | null>(null);

  // User input
  const [userCorners, setUserCorners] = useState<string>('');
  const [userEdges, setUserEdges] = useState<string>('');
  const [hasSubmitted, setHasSubmitted] = useState<boolean>(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'full'>('easy');

  // Step-by-step playback state
  const [activeStepIndex, setActiveStepIndex] = useState<number>(-1);
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [showHint, setShowHint] = useState<boolean>(false);

  // Setup a new scramble
  const setupNewScramble = (diff = difficulty) => {
    let sc = '';
    if (diff === 'easy') {
      sc = generateShortScramble(2);
    } else if (diff === 'medium') {
      sc = generateShortScramble(4);
    } else {
      sc = generateScramble(21);
    }

    const scrambled = applyAlgorithm(getSolvedCube(), sc);
    const sol = traceBlindfoldCube(scrambled);

    setScramble(sc);
    setCube(scrambled);
    setSolution(sol);
    setUserCorners('');
    setUserEdges('');
    setHasSubmitted(false);
    setActiveStepIndex(-1);
    setShowHint(false);
  };

  useEffect(() => {
    setupNewScramble('easy');
  }, []);

  const handleCustomScramble = (customStr: string) => {
    try {
      const scrambled = applyAlgorithm(getSolvedCube(), customStr);
      const sol = traceBlindfoldCube(scrambled);
      setScramble(customStr);
      setCube(scrambled);
      setSolution(sol);
      setHasSubmitted(false);
      setActiveStepIndex(-1);
    } catch (e) {
      console.error(e);
    }
  };

  const handleVerify = () => {
    setHasSubmitted(true);

    if (!solution) return;

    const normalizedUserCorners = userCorners.toUpperCase().replace(/[^A-X]/g, '');
    const normalizedSolCorners = solution.corners.letters.join('');

    const normalizedUserEdges = userEdges.toUpperCase().replace(/[^A-X]/g, '');
    const normalizedSolEdges = solution.edges.letters.join('');

    const isCornersCorrect = normalizedUserCorners === normalizedSolCorners;
    const isEdgesCorrect = normalizedUserEdges === normalizedSolEdges;

    if (isCornersCorrect && isEdgesCorrect) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  };

  // Check correctness
  const normalizedUserCorners = userCorners.toUpperCase().replace(/[^A-X]/g, '');
  const normalizedSolCorners = solution ? solution.corners.letters.join('') : '';
  const isCornersCorrect = normalizedUserCorners === normalizedSolCorners;

  const normalizedUserEdges = userEdges.toUpperCase().replace(/[^A-X]/g, '');
  const normalizedSolEdges = solution ? solution.edges.letters.join('') : '';
  const isEdgesCorrect = normalizedUserEdges === normalizedSolEdges;

  const allSteps = solution ? [...solution.corners.steps, ...solution.edges.steps] : [];
  const currentStep = activeStepIndex >= 0 && activeStepIndex < allSteps.length ? allSteps[activeStepIndex] : null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Top Banner & Difficulty Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-slate-100 tracking-tight">Cycle Tracing Quiz & Trainer</h2>
            <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              Interactive Practice
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Trace the corners (Buffer UBL) and edges (Buffer DF). Enter your Speffz letter sequence and verify!
          </p>
        </div>

        {/* Difficulty buttons */}
        <div className="flex items-center gap-1.5 bg-slate-950 p-1.5 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => {
              setDifficulty('easy');
              setupNewScramble('easy');
            }}
            className={`px-3 py-1.5 rounded font-medium transition-all ${
              difficulty === 'easy' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Easy (Short)
          </button>
          <button
            onClick={() => {
              setDifficulty('medium');
              setupNewScramble('medium');
            }}
            className={`px-3 py-1.5 rounded font-medium transition-all ${
              difficulty === 'medium' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Medium
          </button>
          <button
            onClick={() => {
              setDifficulty('full');
              setupNewScramble('full');
            }}
            className={`px-3 py-1.5 rounded font-medium transition-all ${
              difficulty === 'full' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Full WCA
          </button>
          <button
            onClick={() => setupNewScramble()}
            className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 ml-1 transition-colors border border-slate-700"
            title="Generate new scramble"
          >
            <Shuffle className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scramble Display Bar */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
          <span className="font-bold text-slate-400 uppercase tracking-wider font-mono whitespace-nowrap">Scramble:</span>
          <span className="font-mono text-blue-300 font-semibold bg-slate-950 px-3 py-1 rounded border border-slate-800 select-all">
            {scramble}
          </span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowHint((prev) => !prev)}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 transition-colors border border-slate-700"
          >
            <Lightbulb className="w-3.5 h-3.5" />
            <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
          </button>
          <button
            onClick={() => setupNewScramble()}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors shadow-sm"
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span>New Scramble</span>
          </button>
        </div>
      </div>

      {/* Hint Alert */}
      {showHint && solution && (
        <div className="p-3.5 bg-amber-950/30 border border-amber-800/60 rounded-xl text-xs text-amber-200 flex items-start gap-2.5">
          <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div>
            <strong>Hint:</strong> First corner target is{' '}
            <span className="font-bold underline text-amber-100">
              {solution.corners.letters[0] || 'Buffer Solved'}
            </span>
            . First edge target is{' '}
            <span className="font-bold underline text-amber-100">
              {solution.edges.letters[0] || 'Buffer Solved'}
            </span>
            . Total corner targets: {solution.corners.letters.length}, Edge targets: {solution.edges.letters.length}.
          </div>
        </div>
      )}

      {/* Main Grid: Left Tracing Input & Verification, Right 3D Cube */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Tracing Memo Form & Verification Details */}
        <div className="lg:col-span-7 space-y-5">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-400" />
              Enter Your Memorization Letters
            </h3>

            {/* Corner Memo Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
                  Corner Memo (Buffer: UBL / A)
                </label>
                {hasSubmitted && (
                  <span className={`text-xs font-bold flex items-center gap-1 ${isCornersCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {isCornersCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {isCornersCorrect ? 'Correct!' : 'Mismatch'}
                  </span>
                )}
              </div>
              <input
                type="text"
                value={userCorners}
                onChange={(e) => setUserCorners(e.target.value.toUpperCase())}
                placeholder="e.g. C J M G (or leave blank if solved)"
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-2.5 text-sm font-mono text-slate-100 placeholder:text-slate-600 transition-colors uppercase tracking-widest"
              />
              {hasSubmitted && !isCornersCorrect && solution && (
                <div className="text-xs text-rose-300 font-mono bg-rose-950/30 p-2 rounded-lg border border-rose-900/50">
                  Expected: <strong>{solution.corners.letters.join(' ') || '(None / Solved)'}</strong>
                </div>
              )}
            </div>

            {/* Edge Memo Input */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-slate-300 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
                  Edge Memo (Buffer: DF / U)
                </label>
                {hasSubmitted && (
                  <span className={`text-xs font-bold flex items-center gap-1 ${isEdgesCorrect ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {isEdgesCorrect ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
                    {isEdgesCorrect ? 'Correct!' : 'Mismatch'}
                  </span>
                )}
              </div>
              <input
                type="text"
                value={userEdges}
                onChange={(e) => setUserEdges(e.target.value.toUpperCase())}
                placeholder="e.g. A B C D (or leave blank if solved)"
                className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 rounded-xl px-4 py-2.5 text-sm font-mono text-slate-100 placeholder:text-slate-600 transition-colors uppercase tracking-widest"
              />
              {hasSubmitted && !isEdgesCorrect && solution && (
                <div className="text-xs text-rose-300 font-mono bg-rose-950/30 p-2 rounded-lg border border-rose-900/50">
                  Expected: <strong>{solution.edges.letters.join(' ') || '(None / Solved)'}</strong>
                </div>
              )}
            </div>

            {/* Submit & Verify Button */}
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={handleVerify}
                className="flex-1 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-md shadow-blue-600/30 transition-all active:scale-98 flex items-center justify-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify My Tracing</span>
              </button>
              <button
                onClick={() => setupNewScramble()}
                className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-sm transition-colors flex items-center gap-1.5 border border-slate-700"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Next</span>
              </button>
            </div>

            {/* Parity Notice */}
            {hasSubmitted && solution && solution.hasParity && (
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-xs text-blue-300 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-blue-400 shrink-0" />
                <span>
                  <strong>Parity Detected!</strong> Total corner swaps ({solution.corners.letters.length}) is odd. Remember to execute the Parity algorithm between corners & edges.
                </span>
              </div>
            )}

            {/* Step-by-Step Interactive Tracing Walkthrough */}
            {hasSubmitted && solution && (
              <div className="mt-6 pt-5 border-t border-slate-800 space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-200 uppercase tracking-widest font-mono flex items-center gap-1.5">
                    <Play className="w-3.5 h-3.5 text-blue-400" />
                    Interactive Step-by-Step Solution Breakdown
                  </h4>
                  <span className="text-[11px] text-slate-400 font-mono">
                    Step {activeStepIndex + 1} of {allSteps.length}
                  </span>
                </div>

                {/* Step navigation */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
                    disabled={activeStepIndex <= 0}
                    className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 transition-colors border border-slate-700"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <div className="flex-1 bg-slate-950 p-2.5 rounded-xl border border-slate-800 text-xs">
                    {currentStep ? (
                      <div className="space-y-1">
                        <div className="flex items-center justify-between font-bold">
                          <span className="text-blue-300">
                            Target Letter: {currentStep.letter} ({currentStep.pieceType.toUpperCase()} {currentStep.pieceName})
                          </span>
                          {currentStep.isCycleBreak && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">
                              Cycle Break Starter
                            </span>
                          )}
                          {currentStep.isCycleEnd && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">
                              Cycle End
                            </span>
                          )}
                        </div>
                        <p className="text-slate-400 text-[11px]">{currentStep.explanation}</p>
                        {currentStep.targetSetupMove && (
                          <div className="text-[11px] font-mono text-slate-300 pt-1">
                            Setup: <span className="text-amber-300">{currentStep.targetSetupMove}</span> &rarr; Swap: <span className="text-blue-300">{currentStep.algorithmName}</span> &rarr; Undo: <span className="text-emerald-300">{currentStep.undoSetupMove}</span>
                          </div>
                        )}
                      </div>
                    ) : (
                      <span className="text-slate-500">Click "Step Forward" to step through the solve</span>
                    )}
                  </div>
                  <button
                    onClick={() => setActiveStepIndex((prev) => Math.min(allSteps.length - 1, prev + 1))}
                    disabled={activeStepIndex >= allSteps.length - 1}
                    className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 text-white transition-colors shadow-sm"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: 3D Cube View */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col items-center">
            {/* View switcher */}
            <div className="flex items-center justify-between w-full mb-3 pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">Scrambled Cube</span>
              <div className="flex items-center bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs">
                <button
                  onClick={() => setViewMode('3d')}
                  className={`px-2.5 py-1 rounded font-medium transition-all ${
                    viewMode === '3d' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  3D View
                </button>
                <button
                  onClick={() => setViewMode('2d')}
                  className={`px-2.5 py-1 rounded font-medium transition-all ${
                    viewMode === '2d' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  2D Net
                </button>
              </div>
            </div>

            {/* View */}
            {viewMode === '3d' ? (
              <Cube3D
                cube={cube}
                size={230}
                bufferLetters={['A', 'U']}
                targetLetters={currentStep ? [currentStep.letter] : []}
              />
            ) : (
              <CubeNet2D
                cube={cube}
                targetLetters={currentStep ? [currentStep.letter] : []}
              />
            )}

            <div className="text-xs text-slate-400 text-center mt-3 font-mono">
              <span className="text-amber-400 font-bold">Gold Ring:</span> Buffer Piece &nbsp;|&nbsp;{' '}
              <span className="text-emerald-400 font-bold">Green Ring:</span> Current Target
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
