import { CubeColor, CubeFacelets, FaceName } from '../types';
import { STANDARD_COLORS } from './speffz';

export function getSolvedCube(): CubeFacelets {
  return {
    U: Array(9).fill(STANDARD_COLORS.U),
    L: Array(9).fill(STANDARD_COLORS.L),
    F: Array(9).fill(STANDARD_COLORS.F),
    R: Array(9).fill(STANDARD_COLORS.R),
    B: Array(9).fill(STANDARD_COLORS.B),
    D: Array(9).fill(STANDARD_COLORS.D),
  };
}

export function cloneCube(cube: CubeFacelets): CubeFacelets {
  return {
    U: [...cube.U],
    L: [...cube.L],
    F: [...cube.F],
    R: [...cube.R],
    B: [...cube.B],
    D: [...cube.D],
  };
}

// Rotate a 3x3 face clockwise
function rotateFaceCW(face: CubeColor[]): CubeColor[] {
  return [
    face[6], face[3], face[0],
    face[7], face[4], face[1],
    face[8], face[5], face[2],
  ];
}

// Rotate a 3x3 face counter-clockwise
function rotateFaceCCW(face: CubeColor[]): CubeColor[] {
  return [
    face[2], face[5], face[8],
    face[1], face[4], face[7],
    face[0], face[3], face[6],
  ];
}

export function applyMove(cube: CubeFacelets, move: string): CubeFacelets {
  const next = cloneCube(cube);
  const m = move.trim();

  // Basic face moves
  switch (m) {
    case 'U': {
      next.U = rotateFaceCW(next.U);
      const temp = [next.F[0], next.F[1], next.F[2]];
      next.F[0] = next.R[0]; next.F[1] = next.R[1]; next.F[2] = next.R[2];
      next.R[0] = next.B[0]; next.R[1] = next.B[1]; next.R[2] = next.B[2];
      next.B[0] = next.L[0]; next.B[1] = next.L[1]; next.B[2] = next.L[2];
      next.L[0] = temp[0];   next.L[1] = temp[1];   next.L[2] = temp[2];
      break;
    }
    case "U'": {
      next.U = rotateFaceCCW(next.U);
      const temp = [next.F[0], next.F[1], next.F[2]];
      next.F[0] = next.L[0]; next.F[1] = next.L[1]; next.F[2] = next.L[2];
      next.L[0] = next.B[0]; next.L[1] = next.B[1]; next.L[2] = next.B[2];
      next.B[0] = next.R[0]; next.B[1] = next.R[1]; next.B[2] = next.R[2];
      next.R[0] = temp[0];   next.R[1] = temp[1];   next.R[2] = temp[2];
      break;
    }
    case 'U2':
      return applyMove(applyMove(cube, 'U'), 'U');

    case 'D': {
      next.D = rotateFaceCW(next.D);
      const temp = [next.F[6], next.F[7], next.F[8]];
      next.F[6] = next.L[6]; next.F[7] = next.L[7]; next.F[8] = next.L[8];
      next.L[6] = next.B[6]; next.L[7] = next.B[7]; next.L[8] = next.B[8];
      next.B[6] = next.R[6]; next.B[7] = next.R[7]; next.B[8] = next.R[8];
      next.R[6] = temp[0];   next.R[7] = temp[1];   next.R[8] = temp[2];
      break;
    }
    case "D'": {
      next.D = rotateFaceCCW(next.D);
      const temp = [next.F[6], next.F[7], next.F[8]];
      next.F[6] = next.R[6]; next.F[7] = next.R[7]; next.F[8] = next.R[8];
      next.R[6] = next.B[6]; next.R[7] = next.B[7]; next.R[8] = next.B[8];
      next.B[6] = next.L[6]; next.B[7] = next.L[7]; next.B[8] = next.L[8];
      next.L[6] = temp[0];   next.L[7] = temp[1];   next.L[8] = temp[2];
      break;
    }
    case 'D2':
      return applyMove(applyMove(cube, 'D'), 'D');

    case 'F': {
      next.F = rotateFaceCW(next.F);
      const temp = [next.U[6], next.U[7], next.U[8]];
      next.U[6] = next.L[8]; next.U[7] = next.L[5]; next.U[8] = next.L[2];
      next.L[8] = next.D[2]; next.L[5] = next.D[1]; next.L[2] = next.D[0];
      next.D[2] = next.R[0]; next.D[1] = next.R[3]; next.D[0] = next.R[6];
      next.R[0] = temp[0];   next.R[3] = temp[1];   next.R[6] = temp[2];
      break;
    }
    case "F'": {
      next.F = rotateFaceCCW(next.F);
      const temp = [next.U[6], next.U[7], next.U[8]];
      next.U[6] = next.R[0]; next.U[7] = next.R[3]; next.U[8] = next.R[6];
      next.R[0] = next.D[2]; next.R[3] = next.D[1]; next.R[6] = next.D[0];
      next.D[2] = next.L[8]; next.D[1] = next.L[5]; next.D[0] = next.L[2];
      next.L[8] = temp[0];   next.L[5] = temp[1];   next.L[2] = temp[2];
      break;
    }
    case 'F2':
      return applyMove(applyMove(cube, 'F'), 'F');

    case 'B': {
      next.B = rotateFaceCW(next.B);
      const temp = [next.U[2], next.U[1], next.U[0]];
      next.U[2] = next.R[8]; next.U[1] = next.R[5]; next.U[0] = next.R[2];
      next.R[8] = next.D[6]; next.R[5] = next.D[7]; next.R[2] = next.D[8];
      next.D[6] = next.L[0]; next.D[7] = next.L[3]; next.D[8] = next.L[6];
      next.L[0] = temp[0];   next.L[3] = temp[1];   next.L[6] = temp[2];
      break;
    }
    case "B'": {
      next.B = rotateFaceCCW(next.B);
      const temp = [next.U[2], next.U[1], next.U[0]];
      next.U[2] = next.L[0]; next.U[1] = next.L[3]; next.U[0] = next.L[6];
      next.L[0] = next.D[6]; next.L[3] = next.D[7]; next.L[6] = next.D[8];
      next.D[6] = next.R[8]; next.D[7] = next.R[5]; next.D[8] = next.R[2];
      next.R[8] = temp[0];   next.R[5] = temp[1];   next.R[2] = temp[2];
      break;
    }
    case 'B2':
      return applyMove(applyMove(cube, 'B'), 'B');

    case 'L': {
      next.L = rotateFaceCW(next.L);
      const temp = [next.U[0], next.U[3], next.U[6]];
      next.U[0] = next.B[8]; next.U[3] = next.B[5]; next.U[6] = next.B[2];
      next.B[8] = next.D[0]; next.B[5] = next.D[3]; next.B[2] = next.D[6];
      next.D[0] = next.F[0]; next.D[3] = next.F[3]; next.D[6] = next.F[6];
      next.F[0] = temp[0];   next.F[3] = temp[1];   next.F[6] = temp[2];
      break;
    }
    case "L'": {
      next.L = rotateFaceCCW(next.L);
      const temp = [next.U[0], next.U[3], next.U[6]];
      next.U[0] = next.F[0]; next.U[3] = next.F[3]; next.U[6] = next.F[6];
      next.F[0] = next.D[0]; next.F[3] = next.D[3]; next.F[6] = next.D[6];
      next.D[0] = next.B[8]; next.D[3] = next.B[5]; next.D[6] = next.B[2];
      next.B[8] = temp[0];   next.B[5] = temp[1];   next.B[2] = temp[2];
      break;
    }
    case 'L2':
      return applyMove(applyMove(cube, 'L'), 'L');

    case 'R': {
      next.R = rotateFaceCW(next.R);
      const temp = [next.U[2], next.U[5], next.U[8]];
      next.U[2] = next.F[2]; next.U[5] = next.F[5]; next.U[8] = next.F[8];
      next.F[2] = next.D[2]; next.F[5] = next.D[5]; next.F[8] = next.D[8];
      next.D[2] = next.B[6]; next.D[5] = next.B[3]; next.D[8] = next.B[0];
      next.B[6] = temp[0];   next.B[3] = temp[1];   next.B[0] = temp[2];
      break;
    }
    case "R'": {
      next.R = rotateFaceCCW(next.R);
      const temp = [next.U[2], next.U[5], next.U[8]];
      next.U[2] = next.B[6]; next.U[5] = next.B[3]; next.U[8] = next.B[0];
      next.B[6] = next.D[2]; next.B[3] = next.D[5]; next.B[0] = next.D[8];
      next.D[2] = next.F[2]; next.D[5] = next.F[5]; next.D[8] = next.F[8];
      next.F[2] = temp[0];   next.F[5] = temp[1];   next.F[8] = temp[2];
      break;
    }
    case 'R2':
      return applyMove(applyMove(cube, 'R'), 'R');

    // Slice moves
    case 'M': {
      // M follows L direction (U -> F -> D -> B)
      const temp = [next.U[1], next.U[4], next.U[7]];
      next.U[1] = next.B[7]; next.U[4] = next.B[4]; next.U[7] = next.B[1];
      next.B[7] = next.D[1]; next.B[4] = next.D[4]; next.B[1] = next.D[7];
      next.D[1] = next.F[1]; next.D[4] = next.F[4]; next.D[7] = next.F[7];
      next.F[1] = temp[0];   next.F[4] = temp[1];   next.F[7] = temp[2];
      break;
    }
    case "M'": {
      // M' follows R direction (U -> B -> D -> F)
      const temp = [next.U[1], next.U[4], next.U[7]];
      next.U[1] = next.F[1]; next.U[4] = next.F[4]; next.U[7] = next.F[7];
      next.F[1] = next.D[1]; next.F[4] = next.D[4]; next.F[7] = next.D[7];
      next.D[1] = next.B[7]; next.D[4] = next.B[4]; next.D[7] = next.B[1];
      next.B[7] = temp[0];   next.B[4] = temp[1];   next.B[1] = temp[2];
      break;
    }
    case 'M2':
      return applyMove(applyMove(cube, 'M'), 'M');

    // S slice (follows F)
    case 'S': {
      const temp = [next.U[3], next.U[4], next.U[5]];
      next.U[3] = next.L[7]; next.U[4] = next.L[4]; next.U[5] = next.L[1];
      next.L[7] = next.D[5]; next.L[4] = next.D[4]; next.L[1] = next.D[3];
      next.D[5] = next.R[1]; next.D[4] = next.R[4]; next.D[3] = next.R[7];
      next.R[1] = temp[0];   next.R[4] = temp[1];   next.R[7] = temp[2];
      break;
    }
    case "S'":
      return applyMove(applyMove(applyMove(cube, 'S'), 'S'), 'S');
    case 'S2':
      return applyMove(applyMove(cube, 'S'), 'S');

    // E slice (follows D)
    case 'E': {
      const temp = [next.F[3], next.F[4], next.F[5]];
      next.F[3] = next.L[3]; next.F[4] = next.L[4]; next.F[5] = next.L[5];
      next.L[3] = next.B[3]; next.L[4] = next.B[4]; next.L[5] = next.B[5];
      next.B[3] = next.R[3]; next.B[4] = next.R[4]; next.B[5] = next.R[5];
      next.R[3] = temp[0];   next.R[4] = temp[1];   next.R[5] = temp[2];
      break;
    }
    case "E'":
      return applyMove(applyMove(applyMove(cube, 'E'), 'E'), 'E');
    case 'E2':
      return applyMove(applyMove(cube, 'E'), 'E');

    // Whole cube rotations
    case 'x':
      // x = R L' M'
      return applyMove(applyMove(applyMove(cube, 'R'), "L'"), "M'");
    case "x'":
      return applyMove(applyMove(applyMove(cube, "R'"), 'L'), 'M');
    case 'x2':
      return applyMove(applyMove(cube, 'x'), 'x');

    case 'y':
      // y = U D' E'
      return applyMove(applyMove(applyMove(cube, 'U'), "D'"), "E'");
    case "y'":
      return applyMove(applyMove(applyMove(cube, "U'"), 'D'), 'E');
    case 'y2':
      return applyMove(applyMove(cube, 'y'), 'y');

    case 'z':
      // z = F B' S
      return applyMove(applyMove(applyMove(cube, 'F'), "B'"), 'S');
    case "z'":
      return applyMove(applyMove(applyMove(cube, "F'"), 'B'), "S'");
    case 'z2':
      return applyMove(applyMove(cube, 'z'), 'z');

    // Wide moves (e.g. Rw, Uw, etc.)
    case 'Rw': case 'r':
      return applyMove(applyMove(cube, 'R'), "M'");
    case "Rw'": case "r'":
      return applyMove(applyMove(cube, "R'"), 'M');
    case 'Rw2': case 'r2':
      return applyMove(applyMove(cube, 'Rw'), 'Rw');

    case 'Lw': case 'l':
      return applyMove(applyMove(cube, 'L'), 'M');
    case "Lw'": case "l'":
      return applyMove(applyMove(cube, "L'"), "M'");

    case 'Uw': case 'u':
      return applyMove(applyMove(cube, 'U'), "E'");
    case "Uw'": case "u'":
      return applyMove(applyMove(cube, "U'"), 'E');

    case 'Dw': case 'd':
      return applyMove(applyMove(cube, 'D'), 'E');
    case "Dw'": case "d'":
      return applyMove(applyMove(cube, "D'"), "E'");

    default:
      return next;
  }

  return next;
}

export function applyAlgorithm(cube: CubeFacelets, alg: string): CubeFacelets {
  if (!alg || !alg.trim()) return cube;
  const tokens = alg.trim().split(/\s+/);
  let current = cloneCube(cube);
  for (const token of tokens) {
    if (token) {
      current = applyMove(current, token);
    }
  }
  return current;
}

export function isCubeSolved(cube: CubeFacelets): boolean {
  const faces: FaceName[] = ['U', 'L', 'F', 'R', 'B', 'D'];
  for (const face of faces) {
    const centerColor = cube[face][4];
    for (let i = 0; i < 9; i++) {
      if (cube[face][i] !== centerColor) {
        return false;
      }
    }
  }
  return true;
}

const MOVE_FACES = ['U', 'D', 'L', 'R', 'F', 'B'];
const MOVE_MODS = ['', "'", '2'];

export function generateScramble(length = 21): string {
  const moves: string[] = [];
  let lastFace = '';
  let secondLastFace = '';

  const opposites: Record<string, string> = {
    U: 'D', D: 'U',
    L: 'R', R: 'L',
    F: 'B', B: 'F',
  };

  while (moves.length < length) {
    const face = MOVE_FACES[Math.floor(Math.random() * MOVE_FACES.length)];
    if (face === lastFace) continue;
    if (opposites[face] === lastFace && face === secondLastFace) continue;

    const mod = MOVE_MODS[Math.floor(Math.random() * MOVE_MODS.length)];
    moves.push(`${face}${mod}`);
    secondLastFace = lastFace;
    lastFace = face;
  }

  return moves.join(' ');
}

export function generateShortScramble(targetCount = 4): string {
  // Generates an easier, shorter scramble ideal for beginners learning cycle tracing
  return generateScramble(targetCount * 2 + 3);
}

export function invertAlgorithm(alg: string): string {
  if (!alg) return '';
  const tokens = alg.trim().split(/\s+/).filter(Boolean);
  const inverted = tokens.reverse().map((t) => {
    if (t.endsWith('2')) return t;
    if (t.endsWith("'")) return t.slice(0, -1);
    return `${t}'`;
  });
  return inverted.join(' ');
}
