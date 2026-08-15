import React, { useState, useRef, useEffect } from 'react';
import { CubeFacelets, FaceName } from '../types';
import { COLOR_HEX, getStickerByFaceAndIndex } from '../lib/speffz';
import { Eye, EyeOff, RotateCcw, Sparkles, Volume2, Shield } from 'lucide-react';

interface Cube3DProps {
  cube: CubeFacelets;
  onMove?: (move: string) => void;
  showLetters?: boolean;
  highlightLetters?: string[];
  bufferLetters?: string[];
  targetLetters?: string[];
  blindfoldActive?: boolean;
  interactive?: boolean;
  size?: number; // width/height in px
}

export const Cube3D: React.FC<Cube3DProps> = ({
  cube,
  onMove,
  showLetters = true,
  highlightLetters = [],
  bufferLetters = ['A', 'U'], // Speffz UBL corner and DF edge
  targetLetters = [],
  blindfoldActive = false,
  interactive = true,
  size = 280,
}) => {
  const [rotX, setRotX] = useState<number>(-24);
  const [rotY, setRotY] = useState<number>(36);
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!interactive) return;
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastMousePosRef.current.x;
    const deltaY = e.clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };

    setRotY((prev) => prev + deltaX * 0.7);
    setRotX((prev) => Math.max(-85, Math.min(85, prev - deltaY * 0.7)));
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // Touch controls for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!interactive || e.touches.length !== 1) return;
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDraggingRef.current || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - lastMousePosRef.current.x;
    const deltaY = e.touches[0].clientY - lastMousePosRef.current.y;
    lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };

    setRotY((prev) => prev + deltaX * 0.7);
    setRotX((prev) => Math.max(-85, Math.min(85, prev - deltaY * 0.7)));
  };

  const handleTouchEnd = () => {
    isDraggingRef.current = false;
  };

  const resetView = (preset: 'iso' | 'front' | 'top' | 'back' | 'right') => {
    switch (preset) {
      case 'iso': setRotX(-24); setRotY(36); break;
      case 'front': setRotX(0); setRotY(0); break;
      case 'top': setRotX(-85); setRotY(0); break;
      case 'back': setRotX(0); setRotY(180); break;
      case 'right': setRotX(0); setRotY(-90); break;
    }
  };

  const half = size / 2;
  const stickerSize = size / 3 - 6;

  // Render a 3x3 face
  const renderFace = (face: FaceName, transform: string) => {
    const faceColors = cube[face];

    return (
      <div
        className="absolute inset-0 grid grid-cols-3 grid-rows-3 gap-[3px] p-[4px] bg-slate-900 rounded-xl select-none backface-visible shadow-2xl border border-slate-800"
        style={{
          width: `${size}px`,
          height: `${size}px`,
          transform,
          transformStyle: 'preserve-3d',
        }}
      >
        {faceColors.map((color, idx) => {
          const mapping = getStickerByFaceAndIndex(face, idx);
          const letter = mapping ? mapping.letter : '';
          const isBuffer = bufferLetters.includes(letter);
          const isTarget = targetLetters.includes(letter);
          const isHighlighted = highlightLetters.includes(letter);

          let borderClass = 'border-black/30';
          let ringClass = '';
          if (isBuffer) {
            ringClass = 'ring-3 ring-amber-400 ring-offset-1 ring-offset-slate-950 z-20 animate-pulse';
          } else if (isTarget) {
            ringClass = 'ring-3 ring-emerald-400 ring-offset-1 ring-offset-slate-950 z-20 animate-bounce';
          } else if (isHighlighted) {
            ringClass = 'ring-2 ring-blue-400 ring-offset-1 ring-offset-slate-950 z-10';
          }

          return (
            <div
              key={`${face}-${idx}`}
              className={`relative rounded-md flex flex-col items-center justify-center font-bold transition-all duration-200 shadow-inner ${ringClass} ${borderClass}`}
              style={{
                backgroundColor: blindfoldActive ? '#1E293B' : COLOR_HEX[color],
                color: color === 'white' || color === 'yellow' ? '#0F172A' : '#FFFFFF',
              }}
            >
              {/* Center indicator dot */}
              {idx === 4 && (
                <div className="absolute top-1 left-1.5 text-[9px] opacity-40 font-mono tracking-tighter">
                  {face}
                </div>
              )}

              {/* Speffz Letter Badge */}
              {showLetters && letter && !blindfoldActive && (
                <div className="flex flex-col items-center justify-center">
                  <span
                    className={`text-sm md:text-base font-black px-1.5 py-0.5 rounded leading-none ${
                      isBuffer
                        ? 'bg-amber-400 text-slate-950 shadow-md scale-110 font-extrabold'
                        : isTarget
                        ? 'bg-emerald-400 text-slate-950 shadow-md scale-110 font-extrabold'
                        : isHighlighted
                        ? 'bg-blue-600 text-white shadow'
                        : 'bg-black/25 text-inherit'
                    }`}
                  >
                    {letter}
                  </span>
                  {isBuffer && (
                    <span className="text-[8px] tracking-wider uppercase font-semibold text-amber-950 bg-amber-200 rounded px-1 mt-0.5 scale-90">
                      Buffer
                    </span>
                  )}
                  {isTarget && (
                    <span className="text-[8px] tracking-wider uppercase font-semibold text-emerald-950 bg-emerald-300 rounded px-1 mt-0.5 scale-90">
                      Target
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div className="flex flex-col items-center select-none w-full">
      {/* 3D Viewport */}
      <div
        ref={containerRef}
        id="cube-3d-viewport"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative flex items-center justify-center cursor-grab active:cursor-grabbing p-6 md:p-8 touch-none overflow-visible"
        style={{
          perspective: '1000px',
          width: `${size + 100}px`,
          height: `${size + 80}px`,
        }}
      >
        {/* Blindfold Mask Overlay */}
        {blindfoldActive && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-slate-950/85 backdrop-blur-md rounded-2xl border border-slate-800 pointer-events-none animate-fadeIn">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-blue-500/40 rounded-full text-blue-300 font-semibold shadow-2xl">
              <EyeOff className="w-5 h-5 text-blue-400 animate-pulse" />
              <span>Blindfold Mode Active (Cube Hidden)</span>
            </div>
            <p className="text-xs text-slate-400 mt-2">Execute your memorization without peeking!</p>
          </div>
        )}

        {/* CSS 3D Cube Cluster */}
        <div
          className="relative transition-transform duration-75 ease-out"
          style={{
            width: `${size}px`,
            height: `${size}px`,
            transformStyle: 'preserve-3d',
            transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          }}
        >
          {/* Front Face */}
          {renderFace('F', `translateZ(${half}px)`)}
          {/* Back Face */}
          {renderFace('B', `rotateY(180deg) translateZ(${half}px)`)}
          {/* Top (Up) Face */}
          {renderFace('U', `rotateX(90deg) translateZ(${half}px)`)}
          {/* Bottom (Down) Face */}
          {renderFace('D', `rotateX(-90deg) translateZ(${half}px)`)}
          {/* Left Face */}
          {renderFace('L', `rotateY(-90deg) translateZ(${half}px)`)}
          {/* Right Face */}
          {renderFace('R', `rotateY(90deg) translateZ(${half}px)`)}
        </div>
      </div>

      {/* Orbit Angle Presets & Controls */}
      <div className="flex flex-wrap items-center justify-center gap-1.5 mt-2 bg-slate-900/90 border border-slate-800 rounded-lg p-1.5 text-xs text-slate-300">
        <span className="text-[11px] text-slate-400 px-1 font-mono uppercase tracking-wider">Angle:</span>
        <button
          onClick={() => resetView('iso')}
          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors"
          title="Isometric View (U, F, R)"
        >
          Isometric
        </button>
        <button
          onClick={() => resetView('front')}
          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors"
          title="Front View (F face)"
        >
          Front
        </button>
        <button
          onClick={() => resetView('top')}
          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors"
          title="Top View (U face)"
        >
          Top (U)
        </button>
        <button
          onClick={() => resetView('right')}
          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors"
          title="Right View (R face)"
        >
          Right (R)
        </button>
        <button
          onClick={() => resetView('back')}
          className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors"
          title="Back View (B face)"
        >
          Back (B)
        </button>
      </div>
    </div>
  );
};
