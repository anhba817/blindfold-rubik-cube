import React, { useState } from 'react';
import { CubeFacelets } from '../../types';
import { Cube3D } from '../Cube3D';
import { applyAlgorithm, getSolvedCube } from '../../lib/cubeEngine';
import {
  M2_EDGE_SETUPS,
  M2_PARITY,
  OP_CORNER_SETUPS,
  OP_PARITY,
  T_PERM,
  Y_PERM,
} from '../../lib/solver3bld';
import {
  ListOrdered,
  Play,
  RotateCcw,
  Sparkles,
  Search,
  CheckCircle2,
  HelpCircle,
  Zap,
} from 'lucide-react';

export const AlgorithmTrainer: React.FC = () => {
  const [activeType, setActiveType] = useState<'corners' | 'edges' | 'parity'>('corners');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [demoCube, setDemoCube] = useState<CubeFacelets>(getSolvedCube());
  const [selectedTarget, setSelectedTarget] = useState<string | null>('C');

  // Interactive Playback
  const testCornerSetup = (letter: string) => {
    const s = OP_CORNER_SETUPS[letter];
    if (!s) return;
    setSelectedTarget(letter);
    let c = getSolvedCube();
    if (s.setupMove) c = applyAlgorithm(c, s.setupMove);
    c = applyAlgorithm(c, Y_PERM);
    if (s.undoMove) c = applyAlgorithm(c, s.undoMove);
    setDemoCube(c);
  };

  const testEdgeSetup = (letter: string) => {
    const s = M2_EDGE_SETUPS[letter];
    if (!s) return;
    setSelectedTarget(letter);
    let c = getSolvedCube();
    if (s.setupMove) c = applyAlgorithm(c, s.setupMove);
    if (s.algorithm) c = applyAlgorithm(c, s.algorithm);
    if (s.undoMove) c = applyAlgorithm(c, s.undoMove);
    setDemoCube(c);
  };

  const testParity = (type: 'm2' | 'op') => {
    let c = getSolvedCube();
    if (type === 'm2') c = applyAlgorithm(c, M2_PARITY);
    else c = applyAlgorithm(c, OP_PARITY);
    setDemoCube(c);
  };

  const cornerEntries = Object.values(OP_CORNER_SETUPS).filter(
    (e) =>
      e.targetLetter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.pieceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.setupMove && e.setupMove.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const edgeEntries = Object.values(M2_EDGE_SETUPS).filter(
    (e) =>
      e.targetLetter.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.pieceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (e.setupMove && e.setupMove.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-slate-100 tracking-tight">
              3BLD Algorithms & Setup Moves Reference
            </h2>
            <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
              Cheat Sheet & Drill
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Complete setup move tables for Old Pochmann (Y-Perm) and M2 with 1-click live 3D execution.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center bg-slate-950 p-1.5 rounded-lg border border-slate-800 text-xs">
          <button
            onClick={() => setActiveType('corners')}
            className={`px-3 py-1.5 rounded font-medium transition-all ${
              activeType === 'corners' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            OP Corners (21 Setups)
          </button>
          <button
            onClick={() => setActiveType('edges')}
            className={`px-3 py-1.5 rounded font-medium transition-all ${
              activeType === 'edges' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            M2 Edges (22 Setups)
          </button>
          <button
            onClick={() => setActiveType('parity')}
            className={`px-3 py-1.5 rounded font-medium transition-all ${
              activeType === 'parity' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            Parity Algorithms
          </button>
        </div>
      </div>

      {/* Main Grid: Tables Left, 3D Sandbox Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Algorithm Tables */}
        <div className="lg:col-span-7 space-y-4">
          {/* Search bar */}
          {activeType !== 'parity' && (
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search target letter or piece name..."
                className="w-full bg-slate-900 border border-slate-800 focus:border-blue-500 rounded-xl pl-9 pr-4 py-2.5 text-xs text-slate-100"
              />
            </div>
          )}

          {/* Corners Table */}
          {activeType === 'corners' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs text-slate-400 font-mono">
                <span className="font-semibold text-slate-200">
                  Buffer: <strong className="text-amber-400">UBL (Letter A)</strong> | Target: <strong className="text-emerald-400">UBR (Letter B)</strong>
                </span>
                <span className="text-blue-400">Swap Alg: Y-Perm</span>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
                {cornerEntries.map((item) => (
                  <div
                    key={item.targetLetter}
                    className="p-3 bg-slate-950/70 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30 flex items-center justify-center font-mono font-black text-sm">
                        {item.targetLetter}
                      </span>
                      <div>
                        <strong className="text-slate-200">{item.pieceName}</strong>
                        <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                          Setup: <span className="text-blue-400 font-bold">{item.setupMove || '(None / Direct Target)'}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => testCornerSetup(item.targetLetter)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-blue-600 hover:text-white rounded-lg font-semibold text-xs transition-colors flex items-center gap-1 shrink-0 border border-slate-700"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Test on Cube</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Edges Table */}
          {activeType === 'edges' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800 text-xs text-slate-400 font-mono">
                <span className="font-semibold text-slate-200">
                  Buffer: <strong className="text-amber-400">DF (Letter U)</strong> | Default Target: <strong className="text-emerald-400">UB (Letter A)</strong>
                </span>
                <span className="text-blue-400">Base Move: M2</span>
              </div>

              <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
                {edgeEntries.map((item) => (
                  <div
                    key={item.targetLetter}
                    className="p-3 bg-slate-950/70 border border-slate-800 hover:border-slate-700 rounded-xl flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30 flex items-center justify-center font-mono font-black text-sm">
                        {item.targetLetter}
                      </span>
                      <div>
                        <strong className="text-slate-200">{item.pieceName}</strong>
                        <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                          {item.algorithm ? (
                            <span>Alg: <span className="text-amber-300 font-bold">{item.algorithm}</span></span>
                          ) : (
                            <span>Setup: <span className="text-blue-400 font-bold">{item.setupMove || '(None / Direct M2)'}</span></span>
                          )}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => testEdgeSetup(item.targetLetter)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-emerald-600 hover:text-white rounded-lg font-semibold text-xs transition-colors flex items-center gap-1 shrink-0 border border-slate-700"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Test on Cube</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Parity Section */}
          {activeType === 'parity' && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
              <h3 className="font-bold text-slate-100 flex items-center gap-2">
                <Zap className="w-4 h-4 text-blue-400" />
                Parity Correction Algorithms
              </h3>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <strong className="text-blue-400 text-sm">M2 Method Parity:</strong>
                  <button
                    onClick={() => testParity('m2')}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-md shadow-blue-600/30"
                  >
                    <Play className="w-3.5 h-3.5" /> Test Parity
                  </button>
                </div>
                <div className="font-mono text-xs text-blue-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800 break-all">
                  {M2_PARITY}
                </div>
                <p className="text-xs text-slate-400">
                  Execute this algorithm when you have an odd number of target swaps before starting edges!
                </p>
              </div>

              <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <strong className="text-blue-400 text-sm">Classic OP Parity (Ra-Perm):</strong>
                  <button
                    onClick={() => testParity('op')}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 shadow-md shadow-blue-600/30"
                  >
                    <Play className="w-3.5 h-3.5" /> Test Parity
                  </button>
                </div>
                <div className="font-mono text-xs text-blue-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800 break-all">
                  {OP_PARITY}
                </div>
                <p className="text-xs text-slate-400">
                  Swaps the UBL-UBR corners and UB-UL edges cleanly.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Live 3D Sandbox */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col items-center">
            <div className="flex items-center justify-between w-full mb-3 pb-3 border-b border-slate-800">
              <span className="text-xs font-bold text-slate-300">Live 3D Cube Sandbox</span>
              <button
                onClick={() => setDemoCube(getSolvedCube())}
                className="flex items-center gap-1 text-xs text-slate-400 hover:text-white px-2 py-1 bg-slate-800 rounded border border-slate-700"
              >
                <RotateCcw className="w-3 h-3" /> Reset
              </button>
            </div>

            <Cube3D
              cube={demoCube}
              size={230}
              bufferLetters={['A', 'U']}
              targetLetters={selectedTarget ? [selectedTarget] : []}
            />

            <div className="w-full mt-4 p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-slate-400 space-y-1">
              <div>
                Selected Target: <strong className="text-emerald-300">{selectedTarget || 'None'}</strong>
              </div>
              <p className="text-[11px]">
                Click "Test on Cube" next to any setup to watch the swap execute live on the 3D model!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
