/**
 * Core types for 3BLD (Blindfolded Rubik's Cube Solving)
 */

export type FaceName = 'U' | 'L' | 'F' | 'R' | 'B' | 'D';

export type CubeColor = 'white' | 'yellow' | 'green' | 'blue' | 'red' | 'orange';

export interface Facelet {
  face: FaceName;
  index: number; // 0-8 (row-major: top-left to bottom-right)
  color: CubeColor;
  letter: string; // Speffz letter A-X
  isBuffer?: boolean;
  isTarget?: boolean;
  isCurrentCycle?: boolean;
  isSolved?: boolean;
}

export type CubeFacelets = Record<FaceName, CubeColor[]>;

export type CornerId = 'UBL' | 'UBR' | 'UFR' | 'UFL' | 'DFL' | 'DFR' | 'DBR' | 'DBL';
export type EdgeId = 'UB' | 'UR' | 'UF' | 'UL' | 'LU' | 'LF' | 'LD' | 'LB' | 'FU' | 'FR' | 'FD' | 'FL' | 'RU' | 'RB' | 'RD' | 'RF' | 'BU' | 'BL' | 'BD' | 'BR' | 'DF' | 'DR' | 'DB' | 'DL';

export interface StickerMapping {
  letter: string;
  face: FaceName;
  index: number; // 0-8
  pieceId: string;
  pieceType: 'corner' | 'edge';
  standardColor: CubeColor;
  homeLetter: string;
  description: string;
}

export interface CycleTraceStep {
  stepNumber: number;
  letter: string;
  pieceType: 'corner' | 'edge';
  pieceName: string;
  faceletLocation: { face: FaceName; index: number };
  isCycleBreak: boolean;
  isCycleEnd: boolean;
  explanation: string;
  targetSetupMove?: string;
  algorithmName?: string;
  algorithmMoves?: string;
  undoSetupMove?: string;
}

export interface TraceResult {
  corners: {
    letters: string[];
    letterPairs: string[];
    steps: CycleTraceStep[];
    twistedCorners: { piece: CornerId; orientation: 'CW' | 'CCW'; letter: string }[];
    totalSwaps: number;
    hasParity: boolean;
  };
  edges: {
    letters: string[];
    letterPairs: string[];
    steps: CycleTraceStep[];
    flippedEdges: { piece: string; letters: string[] }[];
    totalSwaps: number;
    hasParity: boolean;
  };
  hasParity: boolean;
  fullMemoString: string;
}

export interface SetupAlgorithm {
  targetLetter: string;
  letter?: string;
  pieceName: string;
  setupMove: string;
  algorithm: string;
  undoMove: string;
  notes?: string;
}

export interface SolveSession {
  id: string;
  timestamp: number;
  scramble: string;
  memoTime: number;
  execTime: number;
  totalTime: number;
  success: boolean;
}

export interface LetterPairEntry {
  pair: string;
  word: string;
  imageDescription: string;
  category?: 'person' | 'object' | 'action' | 'food' | 'animal' | 'other';
  isCustom?: boolean;
}

export interface BlindfoldSolveSession {
  id: string;
  timestamp: number;
  scramble: string;
  memoTimeMs: number;
  execTimeMs: number;
  totalTimeMs: number;
  success: boolean;
  memoExpected: {
    corners: string[];
    edges: string[];
  };
  userMemoInput?: {
    corners: string;
    edges: string;
  };
  errors?: string[];
  method: 'OP/OP' | 'OP/M2';
}

export type AppTab = 
  | 'tutorials' 
  | 'tracing-practice' 
  | 'pair-trainer' 
  | 'blind-simulator' 
  | 'alg-sheet' 
  | 'customizer';
