// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Tetris - Main Menu
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface TetrisMainMenuProps {}

export function TetrisMainMenu(props: TetrisMainMenuProps) {
  return (
    <>
      {/* TopAppBar */}
      <nav className="bg-surface dark:bg-surface text-primary dark:text-primary fixed top-0 w-full z-50 border-b-2 border-outline-variant flex justify-between items-center px-container-padding h-16">
      <div className="font-headline-lg text-headline-lg font-bold tracking-tighter text-primary dark:text-primary">TETRIS PRO</div>
      <div className="hidden md:flex space-x-8 h-full items-end">
      <a className="text-primary border-b-2 border-primary pb-1 font-label-sm text-label-sm uppercase scale-95 transition-transform duration-100" href="#">Arena</a>
      <a className="text-on-surface-variant font-label-sm text-label-sm uppercase hover:bg-surface-container-highest hover:text-on-surface transition-colors pb-1 border-b-2 border-transparent" href="#">Sprint</a>
      <a className="text-on-surface-variant font-label-sm text-label-sm uppercase hover:bg-surface-container-highest hover:text-on-surface transition-colors pb-1 border-b-2 border-transparent" href="#">Marathon</a>
      </div>
      <div className="flex space-x-4 items-center">
      <button aria-label="settings" className="material-symbols-outlined text-on-surface-variant hover:text-on-surface transition-colors">settings</button>
      <button aria-label="pause" className="material-symbols-outlined text-on-surface-variant hover:text-on-surface transition-colors">pause</button>
      </div>
      </nav>
      <div className="flex flex-1 pt-16">
      {/* SideNavBar */}
      <aside className="bg-surface-container dark:bg-surface-container hidden md:flex flex-col h-screen fixed left-0 top-0 pt-20 w-64 border-r-2 border-outline-variant z-40">
      <div className="px-6 pb-6">
      <h2 className="font-headline-lg text-headline-lg text-primary">PRO CIRCUIT</h2>
      <p className="font-body-md text-body-md text-on-surface-variant mt-unit">Global Rank: #422</p>
      </div>
      <div className="flex flex-col flex-1">
      <a className="flex items-center px-6 py-4 bg-primary-container text-on-primary-container font-bold border-l-4 border-primary translate-x-1 transition-transform" href="#">
      <span className="material-symbols-outlined mr-4" style={{fontVariationSettings: "'FILL' 1"}}>grid_view</span>
      <span className="font-label-sm text-label-sm uppercase">Home</span>
      </a>
      <a className="flex items-center px-6 py-4 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all border-l-4 border-transparent" href="#">
      <span className="material-symbols-outlined mr-4">leaderboard</span>
      <span className="font-label-sm text-label-sm uppercase">Rankings</span>
      </a>
      <a className="flex items-center px-6 py-4 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all border-l-4 border-transparent" href="#">
      <span className="material-symbols-outlined mr-4">videocam</span>
      <span className="font-label-sm text-label-sm uppercase">Replays</span>
      </a>
      <a className="flex items-center px-6 py-4 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all border-l-4 border-transparent" href="#">
      <span className="material-symbols-outlined mr-4">settings</span>
      <span className="font-label-sm text-label-sm uppercase">Settings</span>
      </a>
      </div>
      <div className="p-6">
      <button className="w-full py-3 border-2 border-primary text-primary font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-surface-container transition-colors">UPGRADE PRO</button>
      </div>
      </aside>
      {/* Main Canvas */}
      <main className="flex-1 md:ml-64 bg-primary-container relative flex flex-col items-center justify-center min-h-[calc(100vh-4rem)] overflow-hidden matrix-bg pb-24 md:pb-0">
      {/* Subtle Background Tetromino Accents */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
      <div className="absolute top-1/4 left-1/4 w-[32px] h-[128px] border-2 border-primary shadow-[0_0_8px_rgba(190,198,224,0.5)] transform -rotate-90"></div>
      <div className="absolute bottom-1/3 right-1/4 w-[64px] h-[64px] border-2 border-tertiary shadow-[0_0_8px_rgba(185,199,224,0.5)]"></div>
      </div>
      <div className="relative z-10 flex flex-col items-center w-full max-w-md px-container-padding">
      {/* Title */}
      <h1 className="font-display-score text-display-score text-on-surface mb-stack-lg text-center drop-shadow-md">TETRIS PRO</h1>
      {/* High Score Card */}
      <div className="w-full flex flex-col items-center mb-stack-lg border-2 border-outline-variant bg-surface-container/80 backdrop-blur-md p-6">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase mb-unit">High Score</span>
      <span className="font-stat-value text-stat-value text-on-surface tracking-widest">1,042,990</span>
      </div>
      {/* Primary Actions */}
      <div className="w-full flex flex-col gap-stack-sm">
      <button className="w-full py-4 border-2 border-outline-variant bg-surface-container-lowest text-on-surface font-label-sm text-label-sm uppercase tracking-widest hover:bg-on-surface hover:text-surface-container-lowest transition-colors">Start Game</button>
      <button className="w-full py-4 border-2 border-outline-variant bg-surface-container-lowest text-on-surface font-label-sm text-label-sm uppercase tracking-widest hover:bg-on-surface hover:text-surface-container-lowest transition-colors">Controls</button>
      <button className="w-full py-4 border-2 border-outline-variant bg-surface-container-lowest text-on-surface font-label-sm text-label-sm uppercase tracking-widest hover:bg-on-surface hover:text-surface-container-lowest transition-colors">Settings</button>
      </div>
      </div>
      </main>
      </div>
      {/* BottomNavBar */}
      <nav className="bg-surface-container-highest dark:bg-surface-container-highest md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe border-t-2 border-outline-variant rounded-t-xl">
      <a className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-lg px-6 py-1 scale-90 transition-transform" href="#">
      <span className="material-symbols-outlined" style={{fontVariationSettings: "'FILL' 1"}}>play_arrow</span>
      <span className="font-label-sm text-label-sm uppercase mt-1">Play</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors" href="#">
      <span className="material-symbols-outlined">group</span>
      <span className="font-label-sm text-label-sm uppercase mt-1">Social</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors" href="#">
      <span className="material-symbols-outlined">inventory_2</span>
      <span className="font-label-sm text-label-sm uppercase mt-1">Vault</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface transition-colors" href="#">
      <span className="material-symbols-outlined">person</span>
      <span className="font-label-sm text-label-sm uppercase mt-1">Profile</span>
      </a>
      </nav>
    </>
  );
}
