// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Tetris - Settings
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface TetrisSettingsProps {}

export function TetrisSettings(props: TetrisSettingsProps) {
  return (
    <>
      <header className="w-full px-container-padding h-20 flex items-center border-b-2 border-outline-variant bg-surface sticky top-0 z-50">
      <button className="group flex items-center gap-2 hover:bg-surface-container-highest px-4 py-2 transition-colors border-2 border-transparent hover:border-outline-variant">
      <span className="material-symbols-outlined text-primary group-hover:text-on-surface transition-colors" style={{fontVariationSettings: "'FILL' 0"}}>arrow_back</span>
      <span className="font-label-sm text-label-sm text-primary group-hover:text-on-surface transition-colors uppercase">Back to Arena</span>
      </button>
      <div className="flex-1 flex justify-center pr-24 md:pr-32">
      <h1 className="font-headline-lg text-headline-lg tracking-tighter text-on-surface">SETTINGS</h1>
      </div>
      </header>
      <main className="flex-1 w-full max-w-4xl mx-auto px-container-padding py-stack-lg flex flex-col gap-stack-lg">
      <section className="flex flex-col gap-stack-md">
      <div className="border-b-2 border-outline pb-2">
      <h2 className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Gameplay Parameters</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-stack-md">
      <div className="bg-surface-container border-2 border-outline-variant p-6 flex items-center justify-between hover:border-primary transition-colors group">
      <div className="flex flex-col gap-1">
      <span className="font-body-md text-body-md text-on-surface">Ghost Piece</span>
      <span className="font-label-sm text-label-sm text-on-surface-variant">Display landing projection</span>
      </div>
      <div className="w-14 h-8 border-2 border-primary bg-primary/10 relative cursor-pointer flex items-center px-1">
      <div className="w-5 h-5 bg-primary absolute right-1 transition-all shadow-[0_0_8px_rgba(190,198,224,0.4)]"></div>
      </div>
      </div>
      <div className="bg-surface-container border-2 border-outline-variant p-6 flex flex-col gap-4 hover:border-primary transition-colors">
      <div className="flex items-center justify-between">
      <span className="font-body-md text-body-md text-on-surface">Starting Level</span>
      <span className="font-stat-value text-stat-value text-primary">15</span>
      </div>
      <div className="w-full relative h-6 flex items-center">
      <div className="absolute w-full h-1 bg-surface-variant"></div>
      <div className="absolute w-full h-1 bg-primary border-r-2 border-background"></div>
      <div className="absolute right-0 w-3 h-6 bg-on-surface border-2 border-primary cursor-ew-resize hover:bg-primary transition-colors"></div>
      </div>
      <div className="flex justify-between w-full font-label-sm text-label-sm text-on-surface-variant">
      <span>1</span>
      <span>15</span>
      </div>
      </div>
      </div>
      </section>
      <section className="flex flex-col gap-stack-md">
      <div className="border-b-2 border-outline pb-2">
      <h2 className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Audio Mixer</h2>
      </div>
      <div className="bg-surface-container border-2 border-outline-variant p-6 flex flex-col gap-stack-lg">
      <div className="flex flex-col gap-3 group">
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
      <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">volume_up</span>
      <span className="font-body-md text-body-md text-on-surface">Master Volume</span>
      </div>
      <span className="font-stat-value text-stat-value text-primary">80%</span>
      </div>
      <div className="w-full relative h-6 flex items-center">
      <div className="absolute w-full h-1 bg-surface-variant"></div>
      <div className="absolute w-[80%] h-1 bg-primary"></div>
      <div className="absolute left-[80%] -translate-x-1/2 w-3 h-6 bg-on-surface border-2 border-primary cursor-ew-resize hover:bg-primary transition-colors"></div>
      </div>
      </div>
      <div className="flex flex-col gap-3 group">
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
      <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">music_note</span>
      <span className="font-body-md text-body-md text-on-surface">Music Volume</span>
      </div>
      <span className="font-stat-value text-stat-value text-primary">65%</span>
      </div>
      <div className="w-full relative h-6 flex items-center">
      <div className="absolute w-full h-1 bg-surface-variant"></div>
      <div className="absolute w-[65%] h-1 bg-primary"></div>
      <div className="absolute left-[65%] -translate-x-1/2 w-3 h-6 bg-on-surface border-2 border-primary cursor-ew-resize hover:bg-primary transition-colors"></div>
      </div>
      </div>
      <div className="flex flex-col gap-3 group">
      <div className="flex items-center justify-between">
      <div className="flex items-center gap-2">
      <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">graphic_eq</span>
      <span className="font-body-md text-body-md text-on-surface">SFX Volume</span>
      </div>
      <span className="font-stat-value text-stat-value text-primary">100%</span>
      </div>
      <div className="w-full relative h-6 flex items-center">
      <div className="absolute w-full h-1 bg-surface-variant"></div>
      <div className="absolute w-full h-1 bg-primary"></div>
      <div className="absolute right-0 w-3 h-6 bg-on-surface border-2 border-primary cursor-ew-resize hover:bg-primary transition-colors"></div>
      </div>
      </div>
      </div>
      </section>
      <section className="flex flex-col gap-stack-md pb-stack-lg">
      <div className="border-b-2 border-outline pb-2">
      <h2 className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Input Devices</h2>
      </div>
      <div className="bg-surface-container border-2 border-outline-variant p-6 flex flex-col gap-4 hover:border-primary transition-colors">
      <div className="flex items-center justify-between">
      <div className="flex flex-col gap-1">
      <span className="font-body-md text-body-md text-on-surface">Control Sensitivity (ARR/DAS)</span>
      <span className="font-label-sm text-label-sm text-on-surface-variant">Auto-Repeat Rate &amp; Delayed Auto-Shift</span>
      </div>
      <span className="font-stat-value text-stat-value text-primary">High</span>
      </div>
      <div className="w-full relative h-8 flex items-center mt-2">
      <div className="absolute w-full h-2 flex gap-1">
      <div className="flex-1 bg-primary border border-background"></div>
      <div className="flex-1 bg-primary border border-background"></div>
      <div className="flex-1 bg-primary border border-background shadow-[0_0_8px_rgba(190,198,224,0.4)]"></div>
      <div className="flex-1 bg-surface-variant border border-background"></div>
      <div className="flex-1 bg-surface-variant border border-background"></div>
      </div>
      <div className="absolute left-[60%] -translate-x-1/2 w-4 h-8 bg-on-surface border-2 border-primary cursor-ew-resize hover:bg-primary transition-colors z-10"></div>
      </div>
      <div className="flex justify-between w-full font-label-sm text-label-sm text-on-surface-variant mt-1">
      <span>Low</span>
      <span>Max</span>
      </div>
      </div>
      </section>
      </main>
    </>
  );
}
