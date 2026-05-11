// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Tetris - Controls Help
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface TetrisControlsHelpProps {}

export function TetrisControlsHelp(props: TetrisControlsHelpProps) {
  return (
    <>
      {/* Modal Canvas */}
      <div className="w-full max-w-4xl bg-surface-container border-2 border-outline-variant rounded-xl overflow-hidden shadow-2xl relative">
      {/* Modal Header */}
      <div className="px-8 py-6 border-b-2 border-outline-variant flex justify-between items-center bg-surface-container-high">
      <div>
      <h1 className="font-headline-lg text-headline-lg text-primary tracking-tighter">Controls Help</h1>
      <p className="font-body-md text-body-md text-on-surface-variant mt-1">Master the interface for elite performance.</p>
      </div>
      <button className="w-10 h-10 flex items-center justify-center rounded-DEFAULT border-2 border-outline-variant bg-surface-dim text-on-surface hover:bg-surface-tint hover:text-surface-dim transition-colors">
      <span className="material-symbols-outlined">close</span>
      </button>
      </div>
      {/* Content Area */}
      <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-stack-lg">
      {/* Keyboard Controls */}
      <div className="space-y-stack-md">
      <h2 className="font-stat-value text-stat-value text-tertiary border-b-2 border-outline-variant pb-2 inline-block">Keyboard Controls</h2>
      <div className="grid grid-cols-1 gap-unit">
      {/* Move / Rotate */}
      <div className="flex items-center justify-between p-4 bg-surface-container-low border-2 border-outline-variant rounded-lg">
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Navigation</span>
      <span className="font-body-md text-body-md text-on-surface">Move / Rotate</span>
      </div>
      <div className="flex gap-unit">
      <div className="w-10 h-10 flex items-center justify-center border-2 border-outline bg-surface-dim rounded text-on-surface shadow-[0_2px_0_0_#45464d]">
      <span className="material-symbols-outlined">arrow_back</span>
      </div>
      <div className="w-10 h-10 flex items-center justify-center border-2 border-outline bg-surface-dim rounded text-on-surface shadow-[0_2px_0_0_#45464d]">
      <span className="material-symbols-outlined">arrow_downward</span>
      </div>
      <div className="w-10 h-10 flex items-center justify-center border-2 border-outline bg-surface-dim rounded text-on-surface shadow-[0_2px_0_0_#45464d]">
      <span className="material-symbols-outlined">arrow_forward</span>
      </div>
      <div className="w-10 h-10 flex items-center justify-center border-2 border-outline bg-surface-dim rounded text-on-surface shadow-[0_2px_0_0_#45464d] ml-2">
      <span className="material-symbols-outlined">arrow_upward</span>
      </div>
      </div>
      </div>
      {/* Hard Drop */}
      <div className="flex items-center justify-between p-4 bg-surface-container-low border-2 border-outline-variant rounded-lg">
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Action</span>
      <span className="font-body-md text-body-md text-on-surface">Hard Drop</span>
      </div>
      <div className="h-10 px-6 min-w-[120px] flex items-center justify-center border-2 border-outline bg-surface-dim rounded text-on-surface font-label-sm text-label-sm shadow-[0_2px_0_0_#45464d]">
                                  SPACE
                              </div>
      </div>
      {/* Hold */}
      <div className="flex items-center justify-between p-4 bg-surface-container-low border-2 border-outline-variant rounded-lg">
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">Tactics</span>
      <span className="font-body-md text-body-md text-on-surface">Hold Piece</span>
      </div>
      <div className="w-10 h-10 flex items-center justify-center border-2 border-outline bg-surface-dim rounded text-on-surface font-label-sm text-label-sm shadow-[0_2px_0_0_#45464d]">
                                  C
                              </div>
      </div>
      {/* Pause */}
      <div className="flex items-center justify-between p-4 bg-surface-container-low border-2 border-outline-variant rounded-lg">
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase">System</span>
      <span className="font-body-md text-body-md text-on-surface">Pause Game</span>
      </div>
      <div className="w-10 h-10 flex items-center justify-center border-2 border-outline bg-surface-dim rounded text-on-surface font-label-sm text-label-sm shadow-[0_2px_0_0_#45464d]">
                                  P
                              </div>
      </div>
      </div>
      </div>
      {/* Touch Controls (Mobile Pattern) */}
      <div className="space-y-stack-md opacity-50 md:opacity-100 transition-opacity">
      <div className="flex items-center justify-between border-b-2 border-outline-variant pb-2">
      <h2 className="font-stat-value text-stat-value text-secondary">Touch Controls</h2>
      <span className="font-label-sm text-label-sm text-on-surface-variant bg-surface-container-highest px-2 py-1 rounded">Mobile Only</span>
      </div>
      <div className="grid grid-cols-2 gap-unit">
      {/* Swipe Move */}
      <div className="p-6 bg-surface-container-low border-2 border-outline-variant rounded-lg flex flex-col items-center text-center gap-stack-sm hover:border-secondary transition-colors">
      <div className="w-16 h-16 rounded-full border-2 border-outline border-dashed flex items-center justify-center relative bg-surface-container">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>swipe</span>
      <div className="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-1 bg-outline-variant"></div>
      <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-1 bg-outline-variant"></div>
      </div>
      <div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">Swipe L/R</div>
      <div className="font-body-md text-body-md text-on-surface font-bold">Move Piece</div>
      </div>
      </div>
      {/* Tap Rotate */}
      <div className="p-6 bg-surface-container-low border-2 border-outline-variant rounded-lg flex flex-col items-center text-center gap-stack-sm hover:border-secondary transition-colors">
      <div className="w-16 h-16 rounded-full border-2 border-outline border-dashed flex items-center justify-center bg-surface-container">
      <span className="material-symbols-outlined text-primary" style={{fontVariationSettings: "'FILL' 1"}}>touch_app</span>
      </div>
      <div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">Tap Matrix</div>
      <div className="font-body-md text-body-md text-on-surface font-bold">Rotate</div>
      </div>
      </div>
      {/* Swipe Down (Hard Drop) */}
      <div className="p-6 bg-surface-container-low border-2 border-outline-variant rounded-lg flex flex-col items-center text-center gap-stack-sm hover:border-secondary transition-colors">
      <div className="w-16 h-16 rounded-full border-2 border-outline border-dashed flex items-center justify-center relative bg-surface-container">
      <span className="material-symbols-outlined text-error" style={{fontVariationSettings: "'FILL' 1"}}>swipe_down</span>
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-4 bg-outline-variant"></div>
      </div>
      <div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">Swipe Down</div>
      <div className="font-body-md text-body-md text-on-surface font-bold">Hard Drop</div>
      </div>
      </div>
      {/* Tap Hold */}
      <div className="p-6 bg-surface-container-low border-2 border-outline-variant rounded-lg flex flex-col items-center text-center gap-stack-sm hover:border-secondary transition-colors">
      <div className="w-16 h-16 rounded border-2 border-outline border-dashed flex items-center justify-center bg-surface-container relative">
      <span className="material-symbols-outlined text-tertiary" style={{fontVariationSettings: "'FILL' 1"}}>touch_app</span>
      <div className="absolute top-1 left-1 font-label-sm text-[8px] text-on-surface-variant">HOLD</div>
      </div>
      <div>
      <div className="font-label-sm text-label-sm text-on-surface-variant uppercase">Tap Box</div>
      <div className="font-body-md text-body-md text-on-surface font-bold">Hold Piece</div>
      </div>
      </div>
      </div>
      </div>
      </div>
      </div>
    </>
  );
}
