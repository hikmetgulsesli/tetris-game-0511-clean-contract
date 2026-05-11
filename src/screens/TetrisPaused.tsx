// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Tetris - Paused
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface TetrisPausedProps {}

export function TetrisPaused(props: TetrisPausedProps) {
  return (
    <>
      {/* Faux Game Background (Blurred) */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none opacity-30 blur-sm">
      <div className="grid grid-cols-10 grid-rows-20 gap-matrix-gap bg-surface-container border-2 border-outline-variant p-1 w-[300px] h-[600px]">
      {/* Simulate some blocks */}
      <div className="col-start-4 row-start-19 bg-[#38bdf8] border border-outline-variant"></div>
      <div className="col-start-5 row-start-19 bg-[#38bdf8] border border-outline-variant"></div>
      <div className="col-start-6 row-start-19 bg-[#38bdf8] border border-outline-variant"></div>
      <div className="col-start-7 row-start-19 bg-[#38bdf8] border border-outline-variant"></div>
      <div className="col-start-5 row-start-18 bg-[#facc15] border border-outline-variant"></div>
      <div className="col-start-6 row-start-18 bg-[#facc15] border border-outline-variant"></div>
      <div className="col-start-5 row-start-17 bg-[#facc15] border border-outline-variant"></div>
      <div className="col-start-6 row-start-17 bg-[#facc15] border border-outline-variant"></div>
      </div>
      </div>
      {/* Pause Overlay Modal */}
      <div className="absolute inset-0 z-50 flex items-center justify-center bg-surface-dim/80 backdrop-blur-md px-container-padding">
      <div className="w-full max-w-md flex flex-col items-center">
      {/* Header */}
      <div className="mb-stack-lg text-center">
      <h1 className="font-display-score text-display-score text-primary mb-stack-sm tracking-tight">PAUSED</h1>
      <div className="flex items-center justify-center gap-stack-md text-on-surface-variant">
      <div className="flex flex-col items-center">
      <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline">Score</span>
      <span className="font-stat-value text-stat-value text-on-surface">14,200</span>
      </div>
      <div className="w-px h-8 bg-outline-variant"></div>
      <div className="flex flex-col items-center">
      <span className="font-label-sm text-label-sm uppercase tracking-widest text-outline">Lines</span>
      <span className="font-stat-value text-stat-value text-on-surface">42</span>
      </div>
      </div>
      </div>
      {/* Actions */}
      <div className="w-full flex flex-col gap-stack-md max-w-xs">
      {/* Primary Action: Resume */}
      <button className="w-full py-4 px-6 border-2 border-primary bg-primary-container text-primary font-headline-lg text-headline-lg flex items-center justify-center gap-stack-sm hover:bg-primary hover:text-surface-dim transition-colors group">
      <span className="material-symbols-outlined" data-icon="play_arrow">play_arrow</span>
                          Resume
                      </button>
      {/* Secondary Actions */}
      <button className="w-full py-3 px-6 border-2 border-outline-variant bg-surface text-on-surface font-body-md text-body-md flex items-center justify-center gap-stack-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors">
      <span className="material-symbols-outlined" data-icon="refresh">refresh</span>
                          Restart
                      </button>
      <button className="w-full py-3 px-6 border-2 border-outline-variant bg-surface text-on-surface font-body-md text-body-md flex items-center justify-center gap-stack-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors">
      <span className="material-symbols-outlined" data-icon="home">home</span>
                          Main Menu
                      </button>
      </div>
      {/* Settings Hint */}
      <div className="mt-stack-lg flex items-center justify-center">
      <button className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-unit font-label-sm text-label-sm">
      <span className="material-symbols-outlined text-sm" data-icon="settings">settings</span>
                          Quick Settings
                      </button>
      </div>
      </div>
      </div>
    </>
  );
}
