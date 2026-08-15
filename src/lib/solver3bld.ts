import { CubeColor, CubeFacelets, FaceName, SetupAlgorithm, TraceResult, CycleTraceStep } from '../types';
import {
  ALL_SPEFFZ,
  getCornerByLetter,
  getEdgeByLetter,
  PHYSICAL_CORNERS,
  PHYSICAL_EDGES,
  SPEFFZ_CORNERS,
  SPEFFZ_EDGES,
  STANDARD_COLORS,
} from './speffz';

export const Y_PERM = "F R U' R' U' R U R' F' R U R' U' R' F R F'";
export const T_PERM = "R U R' U' R' F R2 U' R' U' R U R' F'";
export const JA_PERM = "x R2 F R F' R U2 r' U r U2 x'";
export const JB_PERM = "R U R' F' R U R' U' R' F R2 U' R'";
export const RA_PERM_PARITY = "R U R' F' R U2 R' U2 R' F R U R U2 R' U'";
export const OP_PARITY = "R U' R' U' F2 U' R U R' D R' D' F2";
export const M2_PARITY = "D' L2 D M2 D' L2 D";

export const OP_CORNER_SETUPS: Record<string, SetupAlgorithm> = {
  B: { targetLetter: 'B', pieceName: 'UBR', setupMove: '', algorithm: Y_PERM, undoMove: '', notes: 'Direct target for Y-perm swap' },
  C: { targetLetter: 'C', pieceName: 'UFR', setupMove: 'F2 D R2', algorithm: Y_PERM, undoMove: "R2 D' F2" },
  D: { targetLetter: 'D', pieceName: 'UFL', setupMove: "F R'", algorithm: Y_PERM, undoMove: "R F'" },
  E: { targetLetter: 'E', pieceName: 'LUB', setupMove: '', algorithm: '', undoMove: '', notes: 'Buffer piece sticker (UBL corner)' },
  F: { targetLetter: 'F', pieceName: 'LUF', setupMove: "F' D R", algorithm: Y_PERM, undoMove: "R' D' F" },
  G: { targetLetter: 'G', pieceName: 'LDF', setupMove: 'F2 R', algorithm: Y_PERM, undoMove: "R' F2" },
  H: { targetLetter: 'H', pieceName: 'LDB', setupMove: "D2 R", algorithm: Y_PERM, undoMove: "R' D2" },
  I: { targetLetter: 'I', pieceName: 'FUL', setupMove: "F' R", algorithm: Y_PERM, undoMove: "R' F" },
  J: { targetLetter: 'J', pieceName: 'FUR', setupMove: "R2 D' R2", algorithm: Y_PERM, undoMove: 'R2 D R2' },
  K: { targetLetter: 'K', pieceName: 'FDR', setupMove: 'F R', algorithm: Y_PERM, undoMove: "R' F'" },
  L: { targetLetter: 'L', pieceName: 'FDL', setupMove: 'D R', algorithm: Y_PERM, undoMove: "R' D'" },
  M: { targetLetter: 'M', pieceName: 'RUF', setupMove: "R' F", algorithm: Y_PERM, undoMove: "F' R" },
  N: { targetLetter: 'N', pieceName: 'RUB', setupMove: 'R2', algorithm: Y_PERM, undoMove: 'R2' },
  O: { targetLetter: 'O', pieceName: 'RDB', setupMove: 'R2 D R2', algorithm: Y_PERM, undoMove: "R2 D' R2" },
  P: { targetLetter: 'P', pieceName: 'RDF', setupMove: "R D'", algorithm: Y_PERM, undoMove: "D R'" },
  Q: { targetLetter: 'Q', pieceName: 'BUR', setupMove: "R' D' R2", algorithm: Y_PERM, undoMove: "R2 D R" },
  R: { targetLetter: 'R', pieceName: 'BUL', setupMove: '', algorithm: '', undoMove: '', notes: 'Buffer piece sticker (UBL corner)' },
  S: { targetLetter: 'S', pieceName: 'BDL', setupMove: "D' R", algorithm: Y_PERM, undoMove: "R' D" },
  T: { targetLetter: 'T', pieceName: 'BDR', setupMove: "D' R2", algorithm: Y_PERM, undoMove: 'R2 D' },
  U: { targetLetter: 'U', pieceName: 'DFL', setupMove: "F'", algorithm: Y_PERM, undoMove: 'F' },
  V: { targetLetter: 'V', pieceName: 'DFR', setupMove: "R2 D' F'", algorithm: Y_PERM, undoMove: 'F D R2' },
  W: { targetLetter: 'W', pieceName: 'DBR', setupMove: 'D2 R2', algorithm: Y_PERM, undoMove: 'R2 D2' },
  X: { targetLetter: 'X', pieceName: 'DBL', setupMove: "D F'", algorithm: Y_PERM, undoMove: "F D'" },
};

export const M2_EDGE_SETUPS: Record<string, SetupAlgorithm> = {
  A: { targetLetter: 'A', pieceName: 'UB', setupMove: 'M2', algorithm: '', undoMove: '', notes: 'Direct M2 swap with UB' },
  B: { targetLetter: 'B', pieceName: 'UR', setupMove: "R' U R U'", algorithm: 'M2', undoMove: "U R' U' R" },
  C: { targetLetter: 'C', pieceName: 'UF', setupMove: "U2 M' U2 M'", algorithm: '', undoMove: '', notes: 'M-slice special algorithm' },
  D: { targetLetter: 'D', pieceName: 'UL', setupMove: "L U' L' U", algorithm: 'M2', undoMove: "U' L U L'" },
  E: { targetLetter: 'E', pieceName: 'LU', setupMove: "B L' B'", algorithm: 'M2', undoMove: 'B L B\'' },
  F: { targetLetter: 'F', pieceName: 'LF', setupMove: "B L2 B'", algorithm: 'M2', undoMove: 'B L2 B\'' },
  G: { targetLetter: 'G', pieceName: 'LD', setupMove: "B L B'", algorithm: 'M2', undoMove: "B L' B'" },
  H: { targetLetter: 'H', pieceName: 'LB', setupMove: "L' B L B'", algorithm: 'M2', undoMove: "B L' B' L" },
  I: { targetLetter: 'I', pieceName: 'FU', setupMove: "D M' U R2 U' M U R2 U' D' M2", algorithm: '', undoMove: '', notes: 'M-slice FU special' },
  J: { targetLetter: 'J', pieceName: 'FR', setupMove: "U R U'", algorithm: 'M2', undoMove: "U R' U'" },
  K: { targetLetter: 'K', pieceName: 'FD', setupMove: '', algorithm: '', undoMove: '', notes: 'Buffer bottom sticker (DF piece)' },
  L: { targetLetter: 'L', pieceName: 'FL', setupMove: "U' L' U", algorithm: 'M2', undoMove: "U' L U" },
  M: { targetLetter: 'M', pieceName: 'RU', setupMove: "B' R B", algorithm: 'M2', undoMove: "B' R' B" },
  N: { targetLetter: 'N', pieceName: 'RB', setupMove: "R B' R' B", algorithm: 'M2', undoMove: "B' R B R'" },
  O: { targetLetter: 'O', pieceName: 'RD', setupMove: "B' R' B", algorithm: 'M2', undoMove: "B' R B" },
  P: { targetLetter: 'P', pieceName: 'RF', setupMove: "B' R2 B", algorithm: 'M2', undoMove: "B' R2 B" },
  Q: { targetLetter: 'Q', pieceName: 'BU', setupMove: "B' R B U R2 U' M2 U R2 U' B' R' B", algorithm: '', undoMove: '', notes: 'M-slice BU special' },
  R: { targetLetter: 'R', pieceName: 'BL', setupMove: "U' L U", algorithm: 'M2', undoMove: "U' L' U" },
  S: { targetLetter: 'S', pieceName: 'BD', setupMove: "M2 D R' F R D' M2 D R' F' R D'", algorithm: '', undoMove: '', notes: 'M-slice BD special' },
  T: { targetLetter: 'T', pieceName: 'BR', setupMove: "U R' U'", algorithm: 'M2', undoMove: "U R U'" },
  U: { targetLetter: 'U', pieceName: 'DF', setupMove: '', algorithm: '', undoMove: '', notes: 'M2 Buffer' },
  V: { targetLetter: 'V', pieceName: 'DR', setupMove: "U R2 U'", algorithm: 'M2', undoMove: "U R2 U'" },
  W: { targetLetter: 'W', pieceName: 'DB', setupMove: "M U2 M U2", algorithm: '', undoMove: '', notes: 'M-slice DB special' },
  X: { targetLetter: 'X', pieceName: 'DL', setupMove: "U' L2 U", algorithm: 'M2', undoMove: "U' L2 U" },
};

// Helper: Identify which solved corner matches a set of 3 colors
function identifyCorner(c1: CubeColor, c2: CubeColor, c3: CubeColor): string | null {
  const colors = [c1, c2, c3].sort();
  for (const cornerKey of Object.keys(PHYSICAL_CORNERS)) {
    const letters = PHYSICAL_CORNERS[cornerKey];
    const stdColors = letters.map((l) => getCornerByLetter(l)?.standardColor).sort();
    if (colors[0] === stdColors[0] && colors[1] === stdColors[1] && colors[2] === stdColors[2]) {
      return cornerKey;
    }
  }
  return null;
}

// Helper: Given 3 colors at a corner location (face1, face2, face3), find which Speffz letter is on face1
function getCornerTargetLetter(face1Color: CubeColor, face2Color: CubeColor, face3Color: CubeColor): string {
  const pieceKey = identifyCorner(face1Color, face2Color, face3Color);
  if (!pieceKey) return '';
  const candidateLetters = PHYSICAL_CORNERS[pieceKey] || [];
  for (const l of candidateLetters) {
    const mapping = getCornerByLetter(l);
    if (mapping && mapping.standardColor === face1Color) {
      return l;
    }
  }
  return candidateLetters[0] || '';
}

// Helper: Identify which solved edge matches a set of 2 colors
function identifyEdge(c1: CubeColor, c2: CubeColor): string | null {
  const colors = [c1, c2].sort();
  for (const edgeKey of Object.keys(PHYSICAL_EDGES)) {
    const letters = PHYSICAL_EDGES[edgeKey];
    const stdColors = letters.map((l) => getEdgeByLetter(l)?.standardColor).sort();
    if (colors[0] === stdColors[0] && colors[1] === stdColors[1]) {
      return edgeKey;
    }
  }
  return null;
}

// Helper: Given 2 colors at an edge location (stickerColor, pairedColor), find which Speffz letter corresponds to stickerColor
function getEdgeTargetLetter(stickerColor: CubeColor, pairedColor: CubeColor): string {
  const pieceKey = identifyEdge(stickerColor, pairedColor);
  if (!pieceKey) return '';
  const candidateLetters = PHYSICAL_EDGES[pieceKey] || [];
  for (const l of candidateLetters) {
    const mapping = getEdgeByLetter(l);
    if (mapping && mapping.standardColor === stickerColor) {
      return l;
    }
  }
  return candidateLetters[0] || '';
}

// Corner locations in CubeFacelets: [face1: {face, idx}, face2: {face, idx}, face3: {face, idx}]
// Order matches Speffz letters for that piece (e.g. UBL has A on U[0], E on L[0], R on B[2])
const CORNER_LOCATIONS: Record<string, { letter: string; face: FaceName; index: number }[]> = {
  UBL: [
    { letter: 'A', face: 'U', index: 0 },
    { letter: 'E', face: 'L', index: 0 },
    { letter: 'R', face: 'B', index: 2 },
  ],
  UBR: [
    { letter: 'B', face: 'U', index: 2 },
    { letter: 'N', face: 'R', index: 2 },
    { letter: 'Q', face: 'B', index: 0 },
  ],
  UFR: [
    { letter: 'C', face: 'U', index: 8 },
    { letter: 'J', face: 'F', index: 2 },
    { letter: 'M', face: 'R', index: 0 },
  ],
  UFL: [
    { letter: 'D', face: 'U', index: 6 },
    { letter: 'F', face: 'L', index: 2 },
    { letter: 'I', face: 'F', index: 0 },
  ],
  DFL: [
    { letter: 'U', face: 'D', index: 0 },
    { letter: 'G', face: 'L', index: 8 },
    { letter: 'L', face: 'F', index: 6 },
  ],
  DFR: [
    { letter: 'V', face: 'D', index: 2 },
    { letter: 'K', face: 'F', index: 8 },
    { letter: 'P', face: 'R', index: 6 },
  ],
  DBR: [
    { letter: 'W', face: 'D', index: 8 },
    { letter: 'O', face: 'R', index: 8 },
    { letter: 'T', face: 'B', index: 6 },
  ],
  DBL: [
    { letter: 'X', face: 'D', index: 6 },
    { letter: 'H', face: 'L', index: 6 },
    { letter: 'S', face: 'B', index: 8 },
  ],
};

const EDGE_LOCATIONS: Record<string, { letter: string; face: FaceName; index: number }[]> = {
  UB: [
    { letter: 'A', face: 'U', index: 1 },
    { letter: 'Q', face: 'B', index: 1 },
  ],
  UR: [
    { letter: 'B', face: 'U', index: 5 },
    { letter: 'M', face: 'R', index: 1 },
  ],
  UF: [
    { letter: 'C', face: 'U', index: 7 },
    { letter: 'I', face: 'F', index: 1 },
  ],
  UL: [
    { letter: 'D', face: 'U', index: 3 },
    { letter: 'E', face: 'L', index: 1 },
  ],
  LF: [
    { letter: 'F', face: 'L', index: 5 },
    { letter: 'L', face: 'F', index: 3 },
  ],
  LD: [
    { letter: 'G', face: 'L', index: 7 },
    { letter: 'X', face: 'D', index: 3 },
  ],
  LB: [
    { letter: 'H', face: 'L', index: 3 },
    { letter: 'R', face: 'B', index: 5 },
  ],
  FR: [
    { letter: 'J', face: 'F', index: 5 },
    { letter: 'P', face: 'R', index: 3 },
  ],
  FD: [
    { letter: 'K', face: 'F', index: 7 },
    { letter: 'U', face: 'D', index: 1 },
  ],
  RB: [
    { letter: 'N', face: 'R', index: 5 },
    { letter: 'T', face: 'B', index: 3 },
  ],
  RD: [
    { letter: 'O', face: 'R', index: 7 },
    { letter: 'V', face: 'D', index: 5 },
  ],
  BD: [
    { letter: 'S', face: 'B', index: 7 },
    { letter: 'W', face: 'D', index: 7 },
  ],
};

/**
 * Solves & Traces 3BLD memo for any Rubik's Cube state
 */
export function traceBlindfoldCube(cube: CubeFacelets): TraceResult {
  // 1. Trace Corners (Old Pochmann, Buffer = UBL / A)
  const cornerBufferPiece = 'UBL';
  const cornerBufferLetters = ['A', 'E', 'R'];
  const solvedCornerPieces = new Set<string>();
  const cornerLetters: string[] = [];
  const cornerSteps: CycleTraceStep[] = [];
  const twistedCorners: { piece: any; orientation: 'CW' | 'CCW'; letter: string }[] = [];

  // Simulated virtual corner piece positions during tracing
  // Track where each physical corner piece currently is
  const currentCornerState: Record<string, { pieceId: string; orientation: number }> = {};

  for (const [posKey, stickers] of Object.entries(CORNER_LOCATIONS)) {
    const c1 = cube[stickers[0].face][stickers[0].index];
    const c2 = cube[stickers[1].face][stickers[1].index];
    const c3 = cube[stickers[2].face][stickers[2].index];
    const actualPiece = identifyCorner(c1, c2, c3) || posKey;

    // Check orientation: which sticker of the actual piece is at stickers[0]
    const homeMapping0 = getCornerByLetter(stickers[0].letter);
    let orient = 0;
    if (homeMapping0) {
      if (c1 === homeMapping0.standardColor) orient = 0;
      else if (c2 === homeMapping0.standardColor) orient = 1;
      else orient = 2;
    }

    currentCornerState[posKey] = { pieceId: actualPiece, orientation: orient };

    // Check if solved in position
    if (actualPiece === posKey) {
      if (orient === 0) {
        solvedCornerPieces.add(posKey);
      }
    }
  }

  // Trace corner cycles
  let currentPos = cornerBufferPiece;
  let cycleStartPos: string | null = null;
  let stepCount = 1;

  while (solvedCornerPieces.size < 8) {
    // Look at piece currently in currentPos
    const item = currentCornerState[currentPos];
    if (!item) break;

    // If piece in buffer is the buffer piece itself (or cycle returned home)
    if (item.pieceId === cornerBufferPiece || (cycleStartPos && item.pieceId === cycleStartPos)) {
      solvedCornerPieces.add(currentPos);
      if (cycleStartPos) {
        // We reached the end of a broken cycle: target the cycle start letter
        const targetStickers = CORNER_LOCATIONS[cycleStartPos];
        const targetLetter = targetStickers[0].letter;
        cornerLetters.push(targetLetter);
        cornerSteps.push({
          stepNumber: stepCount++,
          letter: targetLetter,
          pieceType: 'corner',
          pieceName: cycleStartPos,
          faceletLocation: { face: targetStickers[0].face, index: targetStickers[0].index },
          isCycleBreak: false,
          isCycleEnd: true,
          explanation: `Cycle closed! Swapped piece back to complete the cycle at ${targetLetter} (${cycleStartPos}).`,
          targetSetupMove: OP_CORNER_SETUPS[targetLetter]?.setupMove,
          algorithmName: 'Y-Perm',
          algorithmMoves: Y_PERM,
          undoSetupMove: OP_CORNER_SETUPS[targetLetter]?.undoMove,
        });

        // Swap virtual pieces
        const temp = currentCornerState[cornerBufferPiece];
        currentCornerState[cornerBufferPiece] = currentCornerState[cycleStartPos];
        currentCornerState[cycleStartPos] = temp;
        cycleStartPos = null;
      }

      // Check if any corners are still unsolved
      const remainingUnsolved = Object.keys(CORNER_LOCATIONS).filter((k) => !solvedCornerPieces.has(k) && k !== cornerBufferPiece);
      if (remainingUnsolved.length === 0) {
        // All corners solved
        solvedCornerPieces.add(cornerBufferPiece);
        break;
      }

      // Pick the first unsolved corner as a new cycle break starter
      const nextStarter = remainingUnsolved[0];
      cycleStartPos = nextStarter;
      const starterStickers = CORNER_LOCATIONS[nextStarter];
      const starterLetter = starterStickers[0].letter;

      cornerLetters.push(starterLetter);
      cornerSteps.push({
        stepNumber: stepCount++,
        letter: starterLetter,
        pieceType: 'corner',
        pieceName: nextStarter,
        faceletLocation: { face: starterStickers[0].face, index: starterStickers[0].index },
        isCycleBreak: true,
        isCycleEnd: false,
        explanation: `Buffer is home but pieces remain! Starting new cycle at unsolved corner ${starterLetter} (${nextStarter}).`,
        targetSetupMove: OP_CORNER_SETUPS[starterLetter]?.setupMove,
        algorithmName: 'Y-Perm',
        algorithmMoves: Y_PERM,
        undoSetupMove: OP_CORNER_SETUPS[starterLetter]?.undoMove,
      });

      // Virtual swap
      const temp = currentCornerState[cornerBufferPiece];
      currentCornerState[cornerBufferPiece] = currentCornerState[nextStarter];
      currentCornerState[nextStarter] = temp;
      currentPos = cornerBufferPiece;
      continue;
    }

    // Normal tracing step
    const targetPiece = item.pieceId;
    // Determine which sticker is targeted based on current physical colors in buffer
    const stickersInBuff = CORNER_LOCATIONS[cornerBufferPiece];
    const c1 = cube[stickersInBuff[0].face][stickersInBuff[0].index];
    const c2 = cube[stickersInBuff[1].face][stickersInBuff[1].index];
    const c3 = cube[stickersInBuff[2].face][stickersInBuff[2].index];
    const targetLetter = getCornerTargetLetter(c1, c2, c3) || CORNER_LOCATIONS[targetPiece][0].letter;

    cornerLetters.push(targetLetter);
    const targetStickers = CORNER_LOCATIONS[targetPiece] || CORNER_LOCATIONS.UBR;
    const targetFacelet = targetStickers.find((s) => s.letter === targetLetter) || targetStickers[0];

    cornerSteps.push({
      stepNumber: stepCount++,
      letter: targetLetter,
      pieceType: 'corner',
      pieceName: targetPiece,
      faceletLocation: { face: targetFacelet.face, index: targetFacelet.index },
      isCycleBreak: false,
      isCycleEnd: false,
      explanation: `Piece in buffer belongs at ${targetLetter} (${targetPiece}). Swap it using setup & Y-perm.`,
      targetSetupMove: OP_CORNER_SETUPS[targetLetter]?.setupMove,
      algorithmName: 'Y-Perm',
      algorithmMoves: Y_PERM,
      undoSetupMove: OP_CORNER_SETUPS[targetLetter]?.undoMove,
    });

    solvedCornerPieces.add(targetPiece);

    // Virtual swap with buffer
    const temp = currentCornerState[cornerBufferPiece];
    currentCornerState[cornerBufferPiece] = currentCornerState[targetPiece];
    currentCornerState[targetPiece] = temp;
    currentPos = cornerBufferPiece;
  }

  // 2. Trace Edges (M2 Method, Buffer = DF / Speffz U)
  const edgeBufferPiece = 'FD'; // FD/DF
  const edgeBufferLetters = ['U', 'K'];
  const solvedEdgePieces = new Set<string>();
  const edgeLetters: string[] = [];
  const edgeSteps: CycleTraceStep[] = [];

  const currentEdgeState: Record<string, { pieceId: string; flipped: boolean }> = {};

  for (const [posKey, stickers] of Object.entries(EDGE_LOCATIONS)) {
    const c1 = cube[stickers[0].face][stickers[0].index];
    const c2 = cube[stickers[1].face][stickers[1].index];
    const actualPiece = identifyEdge(c1, c2) || posKey;

    const homeMapping0 = getEdgeByLetter(stickers[0].letter);
    const isFlipped = homeMapping0 ? c1 !== homeMapping0.standardColor : false;

    currentEdgeState[posKey] = { pieceId: actualPiece, flipped: isFlipped };

    if (actualPiece === posKey && !isFlipped) {
      solvedEdgePieces.add(posKey);
    }
  }

  let currentEdgePos = 'FD';
  let edgeCycleStartPos: string | null = null;
  let edgeStepCount = 1;

  while (solvedEdgePieces.size < 12) {
    const item = currentEdgeState[currentEdgePos];
    if (!item) break;

    // If piece in buffer is buffer piece itself or reached cycle start
    if (item.pieceId === 'FD' || item.pieceId === 'DF' || (edgeCycleStartPos && item.pieceId === edgeCycleStartPos)) {
      solvedEdgePieces.add(currentEdgePos);
      if (edgeCycleStartPos) {
        const targetStickers = EDGE_LOCATIONS[edgeCycleStartPos];
        const targetLetter = targetStickers[0].letter;
        edgeLetters.push(targetLetter);
        edgeSteps.push({
          stepNumber: edgeStepCount++,
          letter: targetLetter,
          pieceType: 'edge',
          pieceName: edgeCycleStartPos,
          faceletLocation: { face: targetStickers[0].face, index: targetStickers[0].index },
          isCycleBreak: false,
          isCycleEnd: true,
          explanation: `Edge cycle closed! Shooting back to cycle starter ${targetLetter} (${edgeCycleStartPos}).`,
          targetSetupMove: M2_EDGE_SETUPS[targetLetter]?.setupMove,
          algorithmName: 'M2',
          algorithmMoves: M2_EDGE_SETUPS[targetLetter]?.algorithm || 'M2',
          undoSetupMove: M2_EDGE_SETUPS[targetLetter]?.undoMove,
        });

        // Virtual swap
        const temp = currentEdgeState['FD'];
        currentEdgeState['FD'] = currentEdgeState[edgeCycleStartPos];
        currentEdgeState[edgeCycleStartPos] = temp;
        edgeCycleStartPos = null;
      }

      const remainingUnsolvedEdges = Object.keys(EDGE_LOCATIONS).filter((k) => !solvedEdgePieces.has(k) && k !== 'FD' && k !== 'DF');
      if (remainingUnsolvedEdges.length === 0) {
        solvedEdgePieces.add('FD');
        break;
      }

      const nextEdgeStarter = remainingUnsolvedEdges[0];
      edgeCycleStartPos = nextEdgeStarter;
      const starterStickers = EDGE_LOCATIONS[nextEdgeStarter];
      const starterLetter = starterStickers[0].letter;

      edgeLetters.push(starterLetter);
      edgeSteps.push({
        stepNumber: edgeStepCount++,
        letter: starterLetter,
        pieceType: 'edge',
        pieceName: nextEdgeStarter,
        faceletLocation: { face: starterStickers[0].face, index: starterStickers[0].index },
        isCycleBreak: true,
        isCycleEnd: false,
        explanation: `Edge buffer is home! Breaking into new cycle at unsolved edge ${starterLetter} (${nextEdgeStarter}).`,
        targetSetupMove: M2_EDGE_SETUPS[starterLetter]?.setupMove,
        algorithmName: 'M2',
        algorithmMoves: M2_EDGE_SETUPS[starterLetter]?.algorithm || 'M2',
        undoSetupMove: M2_EDGE_SETUPS[starterLetter]?.undoMove,
      });

      const temp = currentEdgeState['FD'];
      currentEdgeState['FD'] = currentEdgeState[nextEdgeStarter];
      currentEdgeState[nextEdgeStarter] = temp;
      currentEdgePos = 'FD';
      continue;
    }

    // Normal edge step
    const targetPiece = item.pieceId;
    const stickersInBuff = EDGE_LOCATIONS['FD'] || [
      { face: 'D' as FaceName, index: 1 },
      { face: 'F' as FaceName, index: 7 },
    ];
    const c1 = cube[stickersInBuff[0].face][stickersInBuff[0].index];
    const c2 = cube[stickersInBuff[1].face][stickersInBuff[1].index];
    const targetLetter = getEdgeTargetLetter(c1, c2) || EDGE_LOCATIONS[targetPiece]?.[0]?.letter || 'A';

    edgeLetters.push(targetLetter);
    const targetStickers = EDGE_LOCATIONS[targetPiece] || EDGE_LOCATIONS.UB;
    const targetFacelet = targetStickers.find((s) => s.letter === targetLetter) || targetStickers[0];

    edgeSteps.push({
      stepNumber: edgeStepCount++,
      letter: targetLetter,
      pieceType: 'edge',
      pieceName: targetPiece,
      faceletLocation: { face: targetFacelet.face, index: targetFacelet.index },
      isCycleBreak: false,
      isCycleEnd: false,
      explanation: `Buffer edge belongs at ${targetLetter} (${targetPiece}). Shoot with M2 setup.`,
      targetSetupMove: M2_EDGE_SETUPS[targetLetter]?.setupMove,
      algorithmName: 'M2',
      algorithmMoves: M2_EDGE_SETUPS[targetLetter]?.algorithm || 'M2',
      undoSetupMove: M2_EDGE_SETUPS[targetLetter]?.undoMove,
    });

    solvedEdgePieces.add(targetPiece);

    const temp = currentEdgeState['FD'];
    currentEdgeState['FD'] = currentEdgeState[targetPiece];
    currentEdgeState[targetPiece] = temp;
    currentEdgePos = 'FD';
  }

  // Format Letter Pairs (group by 2)
  const formatPairs = (arr: string[]): string[] => {
    const pairs: string[] = [];
    for (let i = 0; i < arr.length; i += 2) {
      if (i + 1 < arr.length) {
        pairs.push(`${arr[i]}${arr[i + 1]}`);
      } else {
        pairs.push(`${arr[i]} (single)`);
      }
    }
    return pairs;
  };

  const cornerPairs = formatPairs(cornerLetters);
  const edgePairs = formatPairs(edgeLetters);

  const cornerSwaps = cornerLetters.length;
  const edgeSwaps = edgeLetters.length;
  const hasParity = cornerSwaps % 2 !== 0; // Or edgeSwaps % 2 !== 0

  return {
    corners: {
      letters: cornerLetters,
      letterPairs: cornerPairs,
      steps: cornerSteps,
      twistedCorners,
      totalSwaps: cornerSwaps,
      hasParity: cornerSwaps % 2 !== 0,
    },
    edges: {
      letters: edgeLetters,
      letterPairs: edgePairs,
      steps: edgeSteps,
      flippedEdges: [],
      totalSwaps: edgeSwaps,
      hasParity: edgeSwaps % 2 !== 0,
    },
    hasParity,
    fullMemoString: `Corners: ${cornerLetters.join(' ') || 'None'} | Edges: ${edgeLetters.join(' ') || 'None'}${hasParity ? ' | [PARITY REQUIRED]' : ''}`,
  };
}
