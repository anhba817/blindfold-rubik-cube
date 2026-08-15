import React, { useState } from 'react';
import { CubeFacelets, FaceName } from '../../types';
import { Cube3D } from '../Cube3D';
import { CubeNet2D } from '../CubeNet2D';
import { applyAlgorithm, applyMove, getSolvedCube } from '../../lib/cubeEngine';
import {
  ALL_SPEFFZ,
  COLOR_HEX,
  FACE_NAMES,
  SPEFFZ_CORNERS,
  SPEFFZ_EDGES,
} from '../../lib/speffz';
import {
  M2_EDGE_SETUPS,
  M2_PARITY,
  OP_CORNER_SETUPS,
  OP_PARITY,
  T_PERM,
  Y_PERM,
} from '../../lib/solver3bld';
import {
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Play,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  HelpCircle,
  ArrowRight,
  Layers,
  Award,
  Zap,
} from 'lucide-react';

interface TutorialModule {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
}

const MODULES: TutorialModule[] = [
  { id: 'concept', title: '1. The 3BLD Secret: Buffer & Swap', subtitle: 'How blindfolded solving works without lookahead', badge: 'Core Concept' },
  { id: 'speffz', title: '2. The Speffz Lettering Scheme', subtitle: 'Labeling all 24 edges & 24 corners with letters A-X', badge: 'The Alphabet' },
  { id: 'cycles', title: '3. Tracing Cycles & Cycle Breaks', subtitle: 'Following the piece journey and solving closed loops', badge: 'Tracing' },
  { id: 'op-corners', title: '4. Old Pochmann Corners (Y-Perm)', subtitle: 'Buffer UBL, Target UBR, and setup moves', badge: 'Corners' },
  { id: 'm2-edges', title: '5. M2 Edges Method', subtitle: 'Buffer DF, M2 turn mechanics, and M-slice targets', badge: 'Edges' },
  { id: 'parity', title: '6. Parity: The Odd Swap Case', subtitle: 'Detecting and resolving parity between corners & edges', badge: 'Parity' },
  { id: 'memorization', title: '7. Memory Palace & Letter Pairs', subtitle: 'Encoding letters into vivid mental stories', badge: 'Memorization' },
];

export const TutorialContainer: React.FC = () => {
  const [activeModuleIndex, setActiveModuleIndex] = useState<number>(0);
  const [demoCube, setDemoCube] = useState<CubeFacelets>(getSolvedCube());
  const [selectedLetter, setSelectedLetter] = useState<string>('C');
  const [viewMode, setViewMode] = useState<'3d' | '2d'>('3d');
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const currentModule = MODULES[activeModuleIndex];

  const handleResetCube = () => {
    setDemoCube(getSolvedCube());
    setStepIndex(0);
  };

  const handleApplyAlg = (alg: string) => {
    setDemoCube((prev) => applyAlgorithm(prev, alg));
  };

  // Preset demonstrations
  const runCornerSwapDemo = (letter: string) => {
    const setup = OP_CORNER_SETUPS[letter];
    if (!setup) return;
    let c = getSolvedCube();
    // 1. Setup
    if (setup.setupMove) c = applyAlgorithm(c, setup.setupMove);
    // 2. Y-perm swap
    c = applyAlgorithm(c, Y_PERM);
    // 3. Undo
    if (setup.undoMove) c = applyAlgorithm(c, setup.undoMove);
    setDemoCube(c);
  };

  const runM2SwapDemo = (letter: string) => {
    const setup = M2_EDGE_SETUPS[letter];
    if (!setup) return;
    let c = getSolvedCube();
    if (setup.setupMove) c = applyAlgorithm(c, setup.setupMove);
    if (setup.algorithm) c = applyAlgorithm(c, setup.algorithm);
    if (setup.undoMove) c = applyAlgorithm(c, setup.undoMove);
    setDemoCube(c);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Module Navigation Tabs */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-3 shadow-lg">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {MODULES.map((mod, idx) => {
            const isActive = idx === activeModuleIndex;
            return (
              <button
                key={mod.id}
                onClick={() => {
                  setActiveModuleIndex(idx);
                  handleResetCube();
                  setQuizAnswer(null);
                }}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <span className="w-5 h-5 rounded-full bg-black/30 flex items-center justify-center text-[10px] font-mono">
                  {idx + 1}
                </span>
                <span>{mod.title.split(':')[1]?.trim() || mod.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Interactive Tutorial Layout: Left Lesson, Right Interactive Cube */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Lesson Content */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
                    {currentModule.badge}
                  </span>
                  <span className="text-xs text-slate-400 font-mono">
                    Module {activeModuleIndex + 1} of {MODULES.length}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-100 tracking-tight">
                  {currentModule.title}
                </h2>
                <p className="text-sm text-slate-400 mt-1">{currentModule.subtitle}</p>
              </div>
            </div>

            {/* Content Based on Module */}
            {activeModuleIndex === 0 && (
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl space-y-2">
                  <h3 className="font-bold text-blue-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-blue-400" />
                    How Blindfolded Solving Really Works
                  </h3>
                  <p className="text-xs text-slate-300">
                    You do <strong>NOT</strong> memorize all 54 colored stickers or visualize moves while blindfolded. Instead, you use a clever principle called <strong>Buffer Swapping</strong>:
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 bg-slate-800/60 rounded-xl border border-slate-700/60">
                    <span className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0">
                      1
                    </span>
                    <div>
                      <strong className="text-slate-100">The Buffer Piece:</strong> A designated holding slot (e.g. <strong>UBL</strong> for corners, <strong>DF</strong> for edges).
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-slate-800/60 rounded-xl border border-slate-700/60">
                    <span className="w-6 h-6 rounded-full bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center shrink-0">
                      2
                    </span>
                    <div>
                      <strong className="text-slate-100">The Target Piece:</strong> Look at the piece in the buffer. Where does it belong in a solved cube? That is your next target!
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 bg-slate-800/60 rounded-xl border border-slate-700/60">
                    <span className="w-6 h-6 rounded-full bg-blue-500 text-white font-bold text-xs flex items-center justify-center shrink-0">
                      3
                    </span>
                    <div>
                      <strong className="text-slate-100">The Swap Algorithm:</strong> You execute a 3-step sequence: <em>Setup Move &rarr; Swap Algorithm (Y-Perm or M2) &rarr; Undo Setup Move</em>.
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-slate-800/40 rounded-xl border border-slate-700/50 space-y-2">
                  <h4 className="font-semibold text-slate-200 text-xs uppercase tracking-widest font-mono">Try It on the 3D Cube Right Now</h4>
                  <p className="text-xs text-slate-400">
                    Click below to apply a Y-Perm on a solved cube. Notice how only two corners (UBL & UBR) and two edges swap, while everything else stays pristine!
                  </p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      onClick={() => handleApplyAlg(Y_PERM)}
                      className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5" /> Execute Y-Perm
                    </button>
                    <button
                      onClick={handleResetCube}
                      className="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors border border-slate-700"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Reset Cube
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeModuleIndex === 1 && (
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  To convert piece targets into letters you can memorize, the world standard is the <strong>Speffz Lettering Scheme</strong>. It labels the 24 edge stickers and 24 corner stickers with letters <strong>A through X</strong>.
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700">
                    <strong className="text-white">U Face (White):</strong> Letters <strong>A, B, C, D</strong> (Clockwise from top-left)
                  </div>
                  <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700">
                    <strong className="text-orange-400">L Face (Orange):</strong> Letters <strong>E, F, G, H</strong>
                  </div>
                  <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700">
                    <strong className="text-green-400">F Face (Green):</strong> Letters <strong>I, J, K, L</strong>
                  </div>
                  <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700">
                    <strong className="text-red-400">R Face (Red):</strong> Letters <strong>M, N, O, P</strong>
                  </div>
                  <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700">
                    <strong className="text-blue-400">B Face (Blue):</strong> Letters <strong>Q, R, S, T</strong>
                  </div>
                  <div className="p-2.5 bg-slate-800/80 rounded-lg border border-slate-700">
                    <strong className="text-yellow-400">D Face (Yellow):</strong> Letters <strong>U, V, W, X</strong>
                  </div>
                </div>

                {/* Interactive Letter Explorer */}
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-3">
                  <h4 className="font-semibold text-xs text-blue-400 uppercase tracking-widest font-mono">
                    Interactive Sticker Explorer
                  </h4>
                  <p className="text-xs text-slate-400">
                    Select any letter to highlight its location on the 3D and 2D cube:
                  </p>
                  <div className="flex flex-wrap gap-1">
                    {ALL_SPEFFZ.slice(0, 24).map((s) => (
                      <button
                        key={s.letter}
                        onClick={() => setSelectedLetter(s.letter)}
                        className={`w-7 h-7 rounded text-xs font-bold transition-all ${
                          selectedLetter === s.letter
                            ? 'bg-blue-600 text-white scale-110 shadow-md ring-2 ring-blue-300'
                            : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                        }`}
                      >
                        {s.letter}
                      </button>
                    ))}
                  </div>
                  {selectedLetter && (
                    <div className="text-xs bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-slate-300">
                      <strong>Letter {selectedLetter}:</strong> Edge on {FACE_NAMES[SPEFFZ_EDGES.find(e => e.letter === selectedLetter)?.face || 'U']} & Corner on {FACE_NAMES[SPEFFZ_CORNERS.find(c => c.letter === selectedLetter)?.face || 'U']}.
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeModuleIndex === 2 && (
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  <strong>Cycle Tracing</strong> is how you find the exact sequence of letters to memorize.
                </p>

                <div className="space-y-2">
                  <div className="p-3 bg-slate-800/70 rounded-xl border border-slate-700">
                    <strong className="text-slate-100">Step 1: Inspect the Buffer</strong>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Look at the piece currently sitting in the buffer position. Where should it go? Record that letter!
                    </p>
                  </div>
                  <div className="p-3 bg-slate-800/70 rounded-xl border border-slate-700">
                    <strong className="text-slate-100">Step 2: Follow the Chain</strong>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Look at that target location on the scrambled cube. Where does that piece belong? Record that letter next!
                    </p>
                  </div>
                  <div className="p-3 bg-slate-800/70 rounded-xl border border-slate-700">
                    <strong className="text-slate-100">Step 3: Closing the Cycle</strong>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Eventually, you will hit a piece that belongs back in the buffer. The cycle is now closed!
                    </p>
                  </div>
                  <div className="p-3 bg-amber-950/30 border border-amber-800/60 rounded-xl">
                    <strong className="text-amber-200">What about Cycle Breaks?</strong>
                    <p className="text-xs text-amber-100/90 mt-0.5">
                      If the buffer piece returns home, but some pieces are still unsolved, you pick <em>any unsolved piece</em> (e.g. letter <strong>C</strong>), add it to your memo, and follow its cycle until it returns to <strong>C</strong>!
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeModuleIndex === 3 && (
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  For corners, we use the legendary <strong>Old Pochmann (OP)</strong> method:
                </p>

                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-100 text-xs">Buffer Position:</strong>
                    <span className="font-mono text-amber-400 font-bold text-xs">UBL (Letter A / E / R)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-100 text-xs">Target Position:</strong>
                    <span className="font-mono text-emerald-400 font-bold text-xs">UBR (Letter B / N / Q)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-100 text-xs">Swap Algorithm:</strong>
                    <span className="font-mono text-blue-400 font-bold text-xs">Modified Y-Perm</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-blue-300 break-all">
                  Y-Perm: {Y_PERM}
                </div>

                {/* Interactive Setup Move Player */}
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-3">
                  <h4 className="font-semibold text-xs text-slate-200 uppercase tracking-widest font-mono">
                    Interactive Setup Moves Playground
                  </h4>
                  <p className="text-xs text-slate-400">
                    Pick a corner target letter and watch how the setup move brings it to UBR, applies the Y-Perm, and undos the setup:
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {['C', 'D', 'F', 'J', 'P', 'U', 'W'].map((lettr) => (
                      <button
                        key={lettr}
                        onClick={() => runCornerSwapDemo(lettr)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg text-xs font-bold transition-all border border-slate-700"
                      >
                        Target {lettr} ({OP_CORNER_SETUPS[lettr]?.pieceName})
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={handleResetCube}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 mt-2"
                  >
                    <RotateCcw className="w-3 h-3" /> Reset Cube
                  </button>
                </div>
              </div>
            )}

            {activeModuleIndex === 4 && (
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  For edges, the <strong>M2 Method</strong> is the fastest and most intuitive beginner-to-advanced blindfold system:
                </p>

                <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-100 text-xs">Edge Buffer:</strong>
                    <span className="font-mono text-amber-400 font-bold text-xs">DF (Letter U / K)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-100 text-xs">Default Target:</strong>
                    <span className="font-mono text-emerald-400 font-bold text-xs">UB (Letter A)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <strong className="text-slate-100 text-xs">Primary Move:</strong>
                    <span className="font-mono text-blue-400 font-bold text-xs">M2</span>
                  </div>
                </div>

                <div className="p-3 bg-slate-800/40 rounded-xl border border-slate-700/60 text-xs space-y-2">
                  <strong className="text-blue-400 font-mono uppercase tracking-wider">Special M-Slice Targets:</strong>
                  <p className="text-slate-400">
                    Pieces in the M-slice (like C = UF, I = FU, W = DB, S = BD) cannot use normal setup moves because M2 moves the M-slice. They have dedicated short algorithms:
                  </p>
                  <ul className="space-y-1 font-mono text-slate-300 text-[11px]">
                    <li>Target C (UF): <span className="text-amber-300">U2 M' U2 M'</span></li>
                    <li>Target W (DB): <span className="text-amber-300">M U2 M U2</span></li>
                    <li>Target I (FU): <span className="text-amber-300">D M' U R2 U' M U R2 U' D' M2</span></li>
                  </ul>
                </div>

                {/* M2 interactive player */}
                <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700 space-y-2">
                  <h4 className="font-semibold text-xs text-slate-200 uppercase tracking-widest font-mono">
                    Test M2 Targets Live on 3D Cube
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {['A', 'B', 'C', 'D', 'J', 'W'].map((lettr) => (
                      <button
                        key={lettr}
                        onClick={() => runM2SwapDemo(lettr)}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-emerald-600 hover:text-white rounded-lg text-xs font-bold transition-all border border-slate-700"
                      >
                        Edge {lettr} ({M2_EDGE_SETUPS[lettr]?.pieceName})
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeModuleIndex === 5 && (
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl space-y-2">
                  <h3 className="font-bold text-blue-400">What is Parity in 3BLD?</h3>
                  <p className="text-xs text-slate-300">
                    Every swap algorithm swaps <strong>two corners</strong> and <strong>two edges</strong> simultaneously. If you have an <strong>odd number of target swaps</strong> (e.g. 7 corners and 11 edges), the cube will be left with two swapped corners and two swapped edges!
                  </p>
                </div>

                <div className="space-y-2">
                  <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                    <strong className="text-slate-100 text-xs">How to Detect Parity:</strong>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Count your memo letters. If you have an odd number of corner letters (or edge letters), you have parity!
                    </p>
                  </div>
                  <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                    <strong className="text-slate-100 text-xs">Solving Parity in M2/OP:</strong>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Solve corners first &rarr; apply parity algorithm &rarr; solve edges!
                    </p>
                    <div className="font-mono text-xs text-blue-300 mt-1.5 p-2 bg-slate-950 rounded border border-slate-800">
                      M2 Parity: {M2_PARITY}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeModuleIndex === 6 && (
              <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
                <p>
                  The secret to high-speed blindfold memorization is grouping your letters into <strong>Letter Pairs</strong>:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
                    <strong className="text-blue-400">1. Pair up letters:</strong>
                    <p className="text-slate-400">
                      If your edge memo is <strong>D K R O M A</strong>, group them into pairs: <strong>[DK] [RO] [MA]</strong>.
                    </p>
                  </div>
                  <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1">
                    <strong className="text-blue-400">2. Convert to Images:</strong>
                    <p className="text-slate-400">
                      <strong>DK</strong> &rarr; Donkey Kong<br />
                      <strong>RO</strong> &rarr; Rocket<br />
                      <strong>MA</strong> &rarr; Mario
                    </p>
                  </div>
                </div>

                <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-xl text-xs space-y-1">
                  <strong className="text-blue-400">3. Connect into a Vivid Story:</strong>
                  <p className="text-slate-200">
                    <em>"Donkey Kong strapped a giant flaming Rocket onto Mario's back!"</em>
                  </p>
                  <p className="text-slate-400 text-[11px] pt-1">
                    You can remember one ridiculous story for hours, but a random sequence of letters will fade in seconds!
                  </p>
                </div>
              </div>
            )}

            {/* Navigation Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <button
                onClick={() => {
                  setActiveModuleIndex((prev) => Math.max(0, prev - 1));
                  handleResetCube();
                }}
                disabled={activeModuleIndex === 0}
                className="flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-40 disabled:pointer-events-none transition-colors border border-slate-700"
              >
                <ChevronLeft className="w-4 h-4" /> Previous
              </button>
              <button
                onClick={() => {
                  setActiveModuleIndex((prev) => Math.min(MODULES.length - 1, prev + 1));
                  handleResetCube();
                }}
                disabled={activeModuleIndex === MODULES.length - 1}
                className="flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-semibold bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 disabled:pointer-events-none transition-colors shadow-md shadow-blue-600/30"
              >
                Next Module <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Live Interactive 3D Cube & 2D Net Display */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col items-center">
            {/* View Switcher: 3D vs 2D Net */}
            <div className="flex items-center justify-between w-full mb-3 pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-200 uppercase tracking-wider font-mono">Interactive Cube</span>
                <span className="text-[10px] text-slate-500 font-mono">Drag to Rotate</span>
              </div>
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

            {/* Cube View */}
            {viewMode === '3d' ? (
              <Cube3D
                cube={demoCube}
                size={220}
                highlightLetters={selectedLetter ? [selectedLetter] : []}
                bufferLetters={['A', 'U']}
              />
            ) : (
              <CubeNet2D
                cube={demoCube}
                selectedLetter={selectedLetter}
                onStickerClick={(letter) => setSelectedLetter(letter)}
              />
            )}

            {/* Cube Action Buttons */}
            <div className="w-full mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setDemoCube((c) => applyMove(c, 'U'))}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono border border-slate-700"
                >
                  U
                </button>
                <button
                  onClick={() => setDemoCube((c) => applyMove(c, 'R'))}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono border border-slate-700"
                >
                  R
                </button>
                <button
                  onClick={() => setDemoCube((c) => applyMove(c, 'F'))}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono border border-slate-700"
                >
                  F
                </button>
                <button
                  onClick={() => setDemoCube((c) => applyMove(c, 'M2'))}
                  className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono border border-slate-700"
                >
                  M2
                </button>
              </div>
              <button
                onClick={handleResetCube}
                className="flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
