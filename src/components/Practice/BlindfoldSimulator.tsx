import React, { useState, useEffect, useRef } from 'react';
import { CubeFacelets, SolveSession } from '../../types';
import { Cube3D } from '../Cube3D';
import { applyAlgorithm, applyMove, generateScramble, generateShortScramble, getSolvedCube, isCubeSolved } from '../../lib/cubeEngine';
import { M2_EDGE_SETUPS, OP_CORNER_SETUPS, traceBlindfoldCube, Y_PERM } from '../../lib/solver3bld';
import confetti from 'canvas-confetti';
import {
  EyeOff,
  Eye,
  Play,
  Square,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  XCircle,
  Timer,
  Award,
  History,
  Shuffle,
  Zap,
} from 'lucide-react';

export const BlindfoldSimulator: React.FC = () => {
  const [phase, setPhase] = useState<'idle' | 'memo' | 'blind' | 'result'>('idle');
  const [scramble, setScramble] = useState<string>('');
  const [scrambledCube, setScrambledCube] = useState<CubeFacelets>(getSolvedCube());
  const [currentCube, setCurrentCube] = useState<CubeFacelets>(getSolvedCube());

  // Timers
  const [memoSeconds, setMemoSeconds] = useState<number>(0);
  const [execSeconds, setExecSeconds] = useState<number>(0);
  const memoTimerRef = useRef<NodeJS.Timeout | null>(null);
  const execTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Target solve helper triggers
  const [moveHistory, setMoveHistory] = useState<string[]>([]);
  const [sessions, setSessions] = useState<SolveSession[]>(() => {
    try {
      const saved = localStorage.getItem('3bld_solve_history');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [difficulty, setDifficulty] = useState<'short' | 'medium' | 'full'>('short');

  const startNewSolve = (diff = difficulty) => {
    let sc = '';
    if (diff === 'short') sc = generateShortScramble(2);
    else if (diff === 'medium') sc = generateShortScramble(4);
    else sc = generateScramble(21);

    const initial = applyAlgorithm(getSolvedCube(), sc);
    setScramble(sc);
    setScrambledCube(initial);
    setCurrentCube(initial);
    setMoveHistory([]);
    setMemoSeconds(0);
    setExecSeconds(0);
    setPhase('memo');

    if (memoTimerRef.current) clearInterval(memoTimerRef.current);
    if (execTimerRef.current) clearInterval(execTimerRef.current);

    memoTimerRef.current = setInterval(() => {
      setMemoSeconds((prev) => prev + 0.1);
    }, 100);
  };

  const handleDropBlindfold = () => {
    if (memoTimerRef.current) clearInterval(memoTimerRef.current);
    setPhase('blind');

    execTimerRef.current = setInterval(() => {
      setExecSeconds((prev) => prev + 0.1);
    }, 100);
  };

  const handleFinishSolve = () => {
    if (execTimerRef.current) clearInterval(execTimerRef.current);
    setPhase('result');

    const solved = isCubeSolved(currentCube);
    const session: SolveSession = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      scramble,
      memoTime: memoSeconds,
      execTime: execSeconds,
      totalTime: memoSeconds + execSeconds,
      success: solved,
    };

    const updated = [session, ...sessions].slice(0, 30);
    setSessions(updated);
    try {
      localStorage.setItem('3bld_solve_history', JSON.stringify(updated));
    } catch {}

    if (solved) {
      confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
    }
  };

  // Target execution helpers
  const executeCornerTarget = (letter: string) => {
    const setup = OP_CORNER_SETUPS[letter];
    if (!setup) return;
    let c = currentCube;
    if (setup.setupMove) c = applyAlgorithm(c, setup.setupMove);
    c = applyAlgorithm(c, Y_PERM);
    if (setup.undoMove) c = applyAlgorithm(c, setup.undoMove);
    setCurrentCube(c);
    setMoveHistory((prev) => [...prev, `Corner ${letter}`]);
  };

  const executeEdgeTarget = (letter: string) => {
    const setup = M2_EDGE_SETUPS[letter];
    if (!setup) return;
    let c = currentCube;
    if (setup.setupMove) c = applyAlgorithm(c, setup.setupMove);
    if (setup.algorithm) c = applyAlgorithm(c, setup.algorithm);
    if (setup.undoMove) c = applyAlgorithm(c, setup.undoMove);
    setCurrentCube(c);
    setMoveHistory((prev) => [...prev, `Edge ${letter}`]);
  };

  const handleManualMove = (move: string) => {
    setCurrentCube((prev) => applyMove(prev, move));
    setMoveHistory((prev) => [...prev, move]);
  };

  useEffect(() => {
    return () => {
      if (memoTimerRef.current) clearInterval(memoTimerRef.current);
      if (execTimerRef.current) clearInterval(execTimerRef.current);
    };
  }, []);

  const isSolved = isCubeSolved(currentCube);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      {/* Top Simulator Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-black text-slate-100 tracking-tight">Full 3BLD Solve Simulator</h2>
            <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/30">
              Competition Mode
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulate a real competition solve: Memorize cube &rarr; Drop blindfold mask &rarr; Execute from memory &rarr; Reveal result!
          </p>
        </div>

        {/* Start buttons */}
        <div className="flex items-center gap-2">
          <select
            value={difficulty}
            onChange={(e: any) => setDifficulty(e.target.value)}
            disabled={phase === 'memo' || phase === 'blind'}
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200"
          >
            <option value="short">Short Scramble (2-3 swaps)</option>
            <option value="medium">Medium Scramble (5-6 swaps)</option>
            <option value="full">Full WCA Scramble (21 moves)</option>
          </select>
          <button
            onClick={() => startNewSolve()}
            disabled={phase === 'memo' || phase === 'blind'}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md shadow-blue-600/30 flex items-center gap-1.5 transition-all active:scale-95 disabled:opacity-50"
          >
            <Play className="w-4 h-4" />
            <span>New Attempt</span>
          </button>
        </div>
      </div>

      {/* Timer Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 text-center">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-widest font-mono">Phase</div>
          <div className="text-sm font-bold mt-1 text-blue-400 uppercase">
            {phase === 'idle' && 'Ready'}
            {phase === 'memo' && 'Memorization (Inspecting)'}
            {phase === 'blind' && 'Blindfold Execution'}
            {phase === 'result' && 'Solve Complete'}
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 text-center">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-widest font-mono">Memo Time</div>
          <div className="text-xl font-black font-mono mt-1 text-amber-400">
            {memoSeconds.toFixed(1)}s
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 text-center">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-widest font-mono">Exec Time</div>
          <div className="text-xl font-black font-mono mt-1 text-blue-400">
            {execSeconds.toFixed(1)}s
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-xl p-3.5 text-center">
          <div className="text-[11px] text-slate-400 font-semibold uppercase tracking-widest font-mono">Total Time</div>
          <div className="text-xl font-black font-mono mt-1 text-white">
            {(memoSeconds + execSeconds).toFixed(1)}s
          </div>
        </div>
      </div>

      {/* Main Solve Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 3D Viewport with Blindfold Mask */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col items-center relative">
            <Cube3D
              cube={currentCube}
              size={240}
              blindfoldActive={phase === 'blind'}
              bufferLetters={['A', 'U']}
            />

            {/* Phase Action Control Center */}
            <div className="w-full mt-4 pt-4 border-t border-slate-800 flex items-center justify-center gap-3">
              {phase === 'memo' && (
                <button
                  onClick={handleDropBlindfold}
                  className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-black text-sm shadow-xl shadow-blue-600/30 flex items-center gap-2 transition-all active:scale-95"
                >
                  <EyeOff className="w-5 h-5" />
                  <span>DON BLINDFOLD (START EXECUTION)</span>
                </button>
              )}

              {phase === 'blind' && (
                <button
                  onClick={handleFinishSolve}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-sm shadow-xl shadow-emerald-600/30 flex items-center gap-2 transition-all active:scale-95"
                >
                  <Eye className="w-5 h-5" />
                  <span>REMOVE BLINDFOLD (STOP TIMER)</span>
                </button>
              )}

              {phase === 'result' && (
                <div className="text-center space-y-3 w-full">
                  <div
                    className={`p-4 rounded-xl font-bold flex items-center justify-center gap-2 text-base ${
                      isSolved
                        ? 'bg-emerald-950/70 border border-emerald-700 text-emerald-300'
                        : 'bg-rose-950/70 border border-rose-700 text-rose-300'
                    }`}
                  >
                    {isSolved ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />}
                    <span>{isSolved ? 'SUCCESS! CUBE SOLVED BLINDFOLDED!' : 'DNF (Did Not Finish) - Pieces Unsolved'}</span>
                  </div>
                  <button
                    onClick={() => startNewSolve()}
                    className="px-6 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-colors shadow-md shadow-blue-600/30"
                  >
                    Try Another Solve
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Execution Pad */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Zap className="w-4 h-4 text-blue-400" />
              1-Click Target Execution Triggers
            </h3>
            <p className="text-xs text-slate-400">
              Trigger your memorized target swaps step-by-step from memory while blindfolded:
            </p>

            {/* Corner targets quick pad */}
            <div className="space-y-1.5">
              <span className="text-[11px] font-semibold text-amber-300">OP Corner Swaps (A-X):</span>
              <div className="flex flex-wrap gap-1">
                {['C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X'].map((l) => (
                  <button
                    key={l}
                    onClick={() => executeCornerTarget(l)}
                    disabled={phase !== 'blind' && phase !== 'memo'}
                    className="w-7 h-7 rounded bg-slate-800 hover:bg-amber-500 hover:text-slate-950 text-slate-300 font-mono font-bold text-xs transition-all disabled:opacity-40 border border-slate-700"
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Edge targets quick pad */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <span className="text-[11px] font-semibold text-emerald-300">M2 Edge Swaps (A-X):</span>
              <div className="flex flex-wrap gap-1">
                {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'V', 'W', 'X'].map((l) => (
                  <button
                    key={l}
                    onClick={() => executeEdgeTarget(l)}
                    disabled={phase !== 'blind' && phase !== 'memo'}
                    className="w-7 h-7 rounded bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 font-mono font-bold text-xs transition-all disabled:opacity-40 border border-slate-700"
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Manual Turns */}
            <div className="space-y-1.5 pt-2 border-t border-slate-800">
              <span className="text-[11px] font-semibold text-slate-400">Manual Turns:</span>
              <div className="flex flex-wrap gap-1 font-mono text-xs">
                {['U', "U'", 'R', "R'", 'F', "F'", 'L', "L'", 'D', "D'", 'M2'].map((m) => (
                  <button
                    key={m}
                    onClick={() => handleManualMove(m)}
                    disabled={phase !== 'blind' && phase !== 'memo'}
                    className="px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 border border-slate-700"
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

            {/* Move History */}
            {moveHistory.length > 0 && (
              <div className="pt-2 border-t border-slate-800 text-xs">
                <span className="text-slate-400">Moves Executed ({moveHistory.length}):</span>
                <div className="font-mono text-blue-300 text-[11px] mt-1 bg-slate-950 p-2 rounded-lg border border-slate-800 max-h-20 overflow-y-auto">
                  {moveHistory.join(' &rarr; ')}
                </div>
              </div>
            )}
          </div>

          {/* Solve History Table */}
          {sessions.length > 0 && (
            <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
              <h4 className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <History className="w-3.5 h-3.5 text-slate-400" />
                Recent Solve Attempts
              </h4>
              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1 text-xs font-mono">
                {sessions.map((s) => (
                  <div
                    key={s.id}
                    className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-800"
                  >
                    <span className={s.success ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                      {s.success ? 'SOLVED' : 'DNF'}
                    </span>
                    <span className="text-slate-400 text-[11px]">
                      Memo: {s.memoTime.toFixed(1)}s | Exec: {s.execTime.toFixed(1)}s
                    </span>
                    <span className="text-slate-100 font-bold">{s.totalTime.toFixed(1)}s</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
