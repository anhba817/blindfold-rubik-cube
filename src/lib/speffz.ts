import { CubeColor, FaceName, StickerMapping } from '../types';

export const STANDARD_COLORS: Record<FaceName, CubeColor> = {
  U: 'white',
  L: 'orange',
  F: 'green',
  R: 'red',
  B: 'blue',
  D: 'yellow',
};

export const COLOR_HEX: Record<CubeColor, string> = {
  white: '#F8FAFC',
  yellow: '#FACC15',
  green: '#22C55E',
  blue: '#3B82F6',
  red: '#EF4444',
  orange: '#F97316',
};

export const FACE_NAMES: Record<FaceName, string> = {
  U: 'Up (White)',
  L: 'Left (Orange)',
  F: 'Front (Green)',
  R: 'Right (Red)',
  B: 'Back (Blue)',
  D: 'Down (Yellow)',
};

/**
 * Standard Speffz Lettering Scheme
 */
export const SPEFFZ_EDGES: StickerMapping[] = [
  // U Face
  { letter: 'A', face: 'U', index: 1, pieceId: 'UB', pieceType: 'edge', standardColor: 'white', homeLetter: 'A', description: 'Up-Back' },
  { letter: 'B', face: 'U', index: 5, pieceId: 'UR', pieceType: 'edge', standardColor: 'white', homeLetter: 'B', description: 'Up-Right' },
  { letter: 'C', face: 'U', index: 7, pieceId: 'UF', pieceType: 'edge', standardColor: 'white', homeLetter: 'C', description: 'Up-Front' },
  { letter: 'D', face: 'U', index: 3, pieceId: 'UL', pieceType: 'edge', standardColor: 'white', homeLetter: 'D', description: 'Up-Left' },
  // L Face
  { letter: 'E', face: 'L', index: 1, pieceId: 'LU', pieceType: 'edge', standardColor: 'orange', homeLetter: 'E', description: 'Left-Up' },
  { letter: 'F', face: 'L', index: 5, pieceId: 'LF', pieceType: 'edge', standardColor: 'orange', homeLetter: 'F', description: 'Left-Front' },
  { letter: 'G', face: 'L', index: 7, pieceId: 'LD', pieceType: 'edge', standardColor: 'orange', homeLetter: 'G', description: 'Left-Down' },
  { letter: 'H', face: 'L', index: 3, pieceId: 'LB', pieceType: 'edge', standardColor: 'orange', homeLetter: 'H', description: 'Left-Back' },
  // F Face
  { letter: 'I', face: 'F', index: 1, pieceId: 'FU', pieceType: 'edge', standardColor: 'green', homeLetter: 'I', description: 'Front-Up' },
  { letter: 'J', face: 'F', index: 5, pieceId: 'FR', pieceType: 'edge', standardColor: 'green', homeLetter: 'J', description: 'Front-Right' },
  { letter: 'K', face: 'F', index: 7, pieceId: 'FD', pieceType: 'edge', standardColor: 'green', homeLetter: 'K', description: 'Front-Down' },
  { letter: 'L', face: 'F', index: 3, pieceId: 'FL', pieceType: 'edge', standardColor: 'green', homeLetter: 'L', description: 'Front-Left' },
  // R Face
  { letter: 'M', face: 'R', index: 1, pieceId: 'RU', pieceType: 'edge', standardColor: 'red', homeLetter: 'M', description: 'Right-Up' },
  { letter: 'N', face: 'R', index: 5, pieceId: 'RB', pieceType: 'edge', standardColor: 'red', homeLetter: 'N', description: 'Right-Back' },
  { letter: 'O', face: 'R', index: 7, pieceId: 'RD', pieceType: 'edge', standardColor: 'red', homeLetter: 'O', description: 'Right-Down' },
  { letter: 'P', face: 'R', index: 3, pieceId: 'RF', pieceType: 'edge', standardColor: 'red', homeLetter: 'P', description: 'Right-Front' },
  // B Face
  { letter: 'Q', face: 'B', index: 1, pieceId: 'BU', pieceType: 'edge', standardColor: 'blue', homeLetter: 'Q', description: 'Back-Up' },
  { letter: 'R', face: 'B', index: 5, pieceId: 'BL', pieceType: 'edge', standardColor: 'blue', homeLetter: 'R', description: 'Back-Left' },
  { letter: 'S', face: 'B', index: 7, pieceId: 'BD', pieceType: 'edge', standardColor: 'blue', homeLetter: 'S', description: 'Back-Down' },
  { letter: 'T', face: 'B', index: 3, pieceId: 'BR', pieceType: 'edge', standardColor: 'blue', homeLetter: 'T', description: 'Back-Right' },
  // D Face
  { letter: 'U', face: 'D', index: 1, pieceId: 'DF', pieceType: 'edge', standardColor: 'yellow', homeLetter: 'U', description: 'Down-Front (M2 Buffer)' },
  { letter: 'V', face: 'D', index: 5, pieceId: 'DR', pieceType: 'edge', standardColor: 'yellow', homeLetter: 'V', description: 'Down-Right' },
  { letter: 'W', face: 'D', index: 7, pieceId: 'DB', pieceType: 'edge', standardColor: 'yellow', homeLetter: 'W', description: 'Down-Back' },
  { letter: 'X', face: 'D', index: 3, pieceId: 'DL', pieceType: 'edge', standardColor: 'yellow', homeLetter: 'X', description: 'Down-Left' },
];

export const SPEFFZ_CORNERS: StickerMapping[] = [
  // U Face
  { letter: 'A', face: 'U', index: 0, pieceId: 'UBL', pieceType: 'corner', standardColor: 'white', homeLetter: 'A', description: 'Up-Back-Left (OP Buffer)' },
  { letter: 'B', face: 'U', index: 2, pieceId: 'UBR', pieceType: 'corner', standardColor: 'white', homeLetter: 'B', description: 'Up-Back-Right (OP Target)' },
  { letter: 'C', face: 'U', index: 8, pieceId: 'UFR', pieceType: 'corner', standardColor: 'white', homeLetter: 'C', description: 'Up-Front-Right' },
  { letter: 'D', face: 'U', index: 6, pieceId: 'UFL', pieceType: 'corner', standardColor: 'white', homeLetter: 'D', description: 'Up-Front-Left' },
  // L Face
  { letter: 'E', face: 'L', index: 0, pieceId: 'LUB', pieceType: 'corner', standardColor: 'orange', homeLetter: 'E', description: 'Left-Up-Back' },
  { letter: 'F', face: 'L', index: 2, pieceId: 'LUF', pieceType: 'corner', standardColor: 'orange', homeLetter: 'F', description: 'Left-Up-Front' },
  { letter: 'G', face: 'L', index: 8, pieceId: 'LDF', pieceType: 'corner', standardColor: 'orange', homeLetter: 'G', description: 'Left-Down-Front' },
  { letter: 'H', face: 'L', index: 6, pieceId: 'LDB', pieceType: 'corner', standardColor: 'orange', homeLetter: 'H', description: 'Left-Down-Back' },
  // F Face
  { letter: 'I', face: 'F', index: 0, pieceId: 'FUL', pieceType: 'corner', standardColor: 'green', homeLetter: 'I', description: 'Front-Up-Left' },
  { letter: 'J', face: 'F', index: 2, pieceId: 'FUR', pieceType: 'corner', standardColor: 'green', homeLetter: 'J', description: 'Front-Up-Right' },
  { letter: 'K', face: 'F', index: 8, pieceId: 'FDR', pieceType: 'corner', standardColor: 'green', homeLetter: 'K', description: 'Front-Down-Right' },
  { letter: 'L', face: 'F', index: 6, pieceId: 'FDL', pieceType: 'corner', standardColor: 'green', homeLetter: 'L', description: 'Front-Down-Left' },
  // R Face
  { letter: 'M', face: 'R', index: 0, pieceId: 'RUF', pieceType: 'corner', standardColor: 'red', homeLetter: 'M', description: 'Right-Up-Front' },
  { letter: 'N', face: 'R', index: 2, pieceId: 'RUB', pieceType: 'corner', standardColor: 'red', homeLetter: 'N', description: 'Right-Up-Back' },
  { letter: 'O', face: 'R', index: 8, pieceId: 'RDB', pieceType: 'corner', standardColor: 'red', homeLetter: 'O', description: 'Right-Down-Back' },
  { letter: 'P', face: 'R', index: 6, pieceId: 'RDF', pieceType: 'corner', standardColor: 'red', homeLetter: 'P', description: 'Right-Down-Front' },
  // B Face
  { letter: 'Q', face: 'B', index: 0, pieceId: 'BUR', pieceType: 'corner', standardColor: 'blue', homeLetter: 'Q', description: 'Back-Up-Right' },
  { letter: 'R', face: 'B', index: 2, pieceId: 'BUL', pieceType: 'corner', standardColor: 'blue', homeLetter: 'R', description: 'Back-Up-Left' },
  { letter: 'S', face: 'B', index: 8, pieceId: 'BDL', pieceType: 'corner', standardColor: 'blue', homeLetter: 'S', description: 'Back-Down-Left' },
  { letter: 'T', face: 'B', index: 6, pieceId: 'BDR', pieceType: 'corner', standardColor: 'blue', homeLetter: 'T', description: 'Back-Down-Right' },
  // D Face
  { letter: 'U', face: 'D', index: 0, pieceId: 'DFL', pieceType: 'corner', standardColor: 'yellow', homeLetter: 'U', description: 'Down-Front-Left' },
  { letter: 'V', face: 'D', index: 2, pieceId: 'DFR', pieceType: 'corner', standardColor: 'yellow', homeLetter: 'V', description: 'Down-Front-Right' },
  { letter: 'W', face: 'D', index: 8, pieceId: 'DBR', pieceType: 'corner', standardColor: 'yellow', homeLetter: 'W', description: 'Down-Back-Right' },
  { letter: 'X', face: 'D', index: 6, pieceId: 'DBL', pieceType: 'corner', standardColor: 'yellow', homeLetter: 'X', description: 'Down-Back-Left' },
];

export const ALL_SPEFFZ = [...SPEFFZ_EDGES, ...SPEFFZ_CORNERS];

export function getEdgeByLetter(letter: string): StickerMapping | undefined {
  return SPEFFZ_EDGES.find((e) => e.letter.toUpperCase() === letter.toUpperCase());
}

export function getCornerByLetter(letter: string): StickerMapping | undefined {
  return SPEFFZ_CORNERS.find((c) => c.letter.toUpperCase() === letter.toUpperCase());
}

export function getStickerByFaceAndIndex(face: FaceName, index: number): StickerMapping | undefined {
  return ALL_SPEFFZ.find((s) => s.face === face && s.index === index);
}

// Physical piece groupings (which letters share the same physical piece)
export const PHYSICAL_EDGES: Record<string, string[]> = {
  UB: ['A', 'Q'],
  UR: ['B', 'M'],
  UF: ['C', 'I'],
  UL: ['D', 'E'],
  LU: ['E', 'D'],
  LF: ['F', 'L'],
  LD: ['G', 'X'],
  LB: ['H', 'R'],
  FU: ['I', 'C'],
  FR: ['J', 'P'],
  FD: ['K', 'U'],
  FL: ['L', 'F'],
  RU: ['M', 'B'],
  RB: ['N', 'T'],
  RD: ['O', 'V'],
  RF: ['P', 'J'],
  BU: ['Q', 'A'],
  BL: ['R', 'H'],
  BD: ['S', 'W'],
  BR: ['T', 'N'],
  DF: ['U', 'K'],
  DR: ['V', 'O'],
  DB: ['W', 'S'],
  DL: ['X', 'G'],
};

export const PHYSICAL_CORNERS: Record<string, string[]> = {
  UBL: ['A', 'E', 'R'],
  UBR: ['B', 'N', 'Q'],
  UFR: ['C', 'J', 'M'],
  UFL: ['D', 'F', 'I'],
  DFL: ['U', 'G', 'L'],
  DFR: ['V', 'K', 'P'],
  DBR: ['W', 'O', 'T'],
  DBL: ['X', 'H', 'S'],
};
