import React from 'react';
import { CubeFacelets, FaceName } from '../types';
import { COLOR_HEX, getStickerByFaceAndIndex } from '../lib/speffz';

interface CubeNet2DProps {
  cube: CubeFacelets;
  showLetters?: boolean;
  highlightLetters?: string[];
  bufferLetters?: string[];
  targetLetters?: string[];
  onStickerClick?: (letter: string, face: FaceName, index: number) => void;
  selectedLetter?: string;
}

export const CubeNet2D: React.FC<CubeNet2DProps> = ({
  cube,
  showLetters = true,
  highlightLetters = [],
  bufferLetters = ['A', 'U'],
  targetLetters = [],
  onStickerClick,
  selectedLetter,
}) => {
  const renderFaceGrid = (face: FaceName, label: string) => {
    const faceColors = cube[face];

    return (
      <div className="flex flex-col items-center">
        <span className="text-[11px] font-bold text-slate-400 mb-1 tracking-widest uppercase font-mono">
          {face} - {label}
        </span>
        <div className="grid grid-cols-3 grid-rows-3 gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800 shadow-md">
          {faceColors.map((color, idx) => {
            const mapping = getStickerByFaceAndIndex(face, idx);
            const letter = mapping ? mapping.letter : '';
            const isBuffer = bufferLetters.includes(letter);
            const isTarget = targetLetters.includes(letter);
            const isHighlighted = highlightLetters.includes(letter);
            const isSelected = selectedLetter === letter;

            let ringClass = '';
            if (isSelected) {
              ringClass = 'ring-2 ring-blue-400 z-20';
            } else if (isBuffer) {
              ringClass = 'ring-2 ring-amber-400 z-10';
            } else if (isTarget) {
              ringClass = 'ring-2 ring-emerald-400 z-10';
            } else if (isHighlighted) {
              ringClass = 'ring-2 ring-blue-500';
            }

            return (
              <button
                key={`${face}-${idx}`}
                type="button"
                onClick={() => letter && onStickerClick?.(letter, face, idx)}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded flex items-center justify-center font-bold text-xs transition-all relative ${ringClass} hover:brightness-110 active:scale-95`}
                style={{
                  backgroundColor: COLOR_HEX[color],
                  color: color === 'white' || color === 'yellow' ? '#0F172A' : '#FFFFFF',
                }}
              >
                {/* Center marker */}
                {idx === 4 && (
                  <span className="text-[9px] opacity-40 font-mono">
                    {face}
                  </span>
                )}

                {/* Letter */}
                {showLetters && letter && (
                  <span
                    className={`px-1 py-0.2 rounded font-black text-[11px] leading-none ${
                      isBuffer
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : isTarget
                        ? 'bg-emerald-400 text-slate-950 shadow-sm'
                        : isHighlighted
                        ? 'bg-blue-600 text-white shadow-sm'
                        : isSelected
                        ? 'bg-blue-500 text-white shadow-sm'
                        : 'bg-black/30'
                    }`}
                  >
                    {letter}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center gap-2 p-3 bg-slate-950/80 rounded-xl border border-slate-800 overflow-x-auto max-w-full">
      {/* Top row: Up (U) face */}
      <div className="flex justify-center">
        {renderFaceGrid('U', 'Up (White)')}
      </div>

      {/* Middle row: Left (L), Front (F), Right (R), Back (B) faces */}
      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {renderFaceGrid('L', 'Left (Orange)')}
        {renderFaceGrid('F', 'Front (Green)')}
        {renderFaceGrid('R', 'Right (Red)')}
        {renderFaceGrid('B', 'Back (Blue)')}
      </div>

      {/* Bottom row: Down (D) face */}
      <div className="flex justify-center">
        {renderFaceGrid('D', 'Down (Yellow)')}
      </div>
    </div>
  );
};
