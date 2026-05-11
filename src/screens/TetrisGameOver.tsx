// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Tetris - Game Over
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface TetrisGameOverProps {}

export function TetrisGameOver(props: TetrisGameOverProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="bg-surface dark:bg-surface text-primary dark:text-primary border-b-2 border-outline-variant flex justify-between items-center w-full px-container-padding h-16 docked full-width top-0 z-50">
      <div className="font-headline-lg text-headline-lg font-bold tracking-tighter text-primary dark:text-primary">
                  TETRIS PRO
              </div>
      <nav className="hidden md:flex space-x-6">
      <a className="text-on-surface-variant font-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors" href="#">Arena</a>
      <a className="text-on-surface-variant font-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors" href="#">Sprint</a>
      <a className="text-on-surface-variant font-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors" href="#">Marathon</a>
      </nav>
      <div className="flex space-x-4">
      <button className="hover:bg-surface-container-highest hover:text-on-surface transition-colors p-2 rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">settings</span>
      </button>
      <button className="hover:bg-surface-container-highest hover:text-on-surface transition-colors p-2 rounded-full flex items-center justify-center">
      <span className="material-symbols-outlined">pause</span>
      </button>
      </div>
      </header>
      <div className="flex flex-1 pt-16">
      {/* SideNavBar */}
      <aside className="bg-surface-container dark:bg-surface-container text-primary dark:text-primary border-r-2 border-outline-variant hidden md:flex flex-col h-screen fixed left-0 top-0 pt-20 docked h-full left-0 w-64 z-40">
      <div className="px-container-padding pb-stack-lg border-b-2 border-outline-variant mb-stack-md">
      <h2 className="font-headline-lg text-headline-lg text-primary truncate">PRO CIRCUIT</h2>
      <p className="font-body-md text-body-md text-on-surface-variant truncate">Global Rank: #422</p>
      </div>
      <nav className="flex-1 px-stack-sm space-y-stack-sm overflow-y-auto">
      <a className="flex items-center space-x-4 p-3 rounded-DEFAULT text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined">grid_view</span>
      <span className="font-label-sm text-label-sm">Home</span>
      </a>
      <a className="flex items-center space-x-4 p-3 rounded-DEFAULT text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined">leaderboard</span>
      <span className="font-label-sm text-label-sm">Rankings</span>
      </a>
      <a className="flex items-center space-x-4 p-3 rounded-DEFAULT text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined">videocam</span>
      <span className="font-label-sm text-label-sm">Replays</span>
      </a>
      <a className="flex items-center space-x-4 p-3 rounded-DEFAULT text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined">settings</span>
      <span className="font-label-sm text-label-sm">Settings</span>
      </a>
      </nav>
      <div className="p-container-padding mt-auto border-t-2 border-outline-variant">
      <button className="w-full bg-primary-container text-on-primary-container border-2 border-outline-variant hover:bg-on-surface hover:text-primary-container transition-colors py-3 font-label-sm text-label-sm uppercase tracking-widest flex justify-center items-center">
                          UPGRADE PRO
                      </button>
      </div>
      </aside>
      {/* Main Content Canvas (Game Over Screen) */}
      <main className="flex-1 md:ml-64 flex items-center justify-center p-container-padding min-h-full">
      <div className="max-w-2xl w-full flex flex-col items-center">
      {/* Game Over Headline */}
      <div className="mb-stack-lg text-center">
      <h1 className="font-display-score text-display-score text-error uppercase tracking-tighter" style={{textShadow: "0 0 16px rgba(255, 180, 171, 0.2)"}}>
                              GAME OVER
                          </h1>
      <p className="font-body-md text-body-md text-on-surface-variant mt-stack-sm">
                              Matrix breached. Protocol terminated.
                          </p>
      </div>
      {/* High Score Notification Toast */}
      <div className="w-full bg-secondary-container text-on-secondary-container border-2 border-outline-variant px-container-padding py-stack-md mb-stack-lg flex items-center justify-between" style={{boxShadow: "0 0 12px rgba(182, 185, 187, 0.1)"}}>
      <div className="flex items-center space-x-3">
      <span className="material-symbols-outlined text-secondary" style={{fontVariationSettings: "'FILL' 1"}}>workspace_premium</span>
      <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface">New Personal Best!</span>
      </div>
      <span className="font-stat-value text-stat-value text-secondary">+1,250 PTS</span>
      </div>
      {/* Stats Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md w-full mb-stack-lg">
      {/* Final Score */}
      <div className="bg-surface-container text-center py-stack-lg px-stack-md border-2 border-outline-variant flex flex-col justify-center items-center md:col-span-3">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-stack-sm">Final Score</span>
      <span className="font-display-score text-display-score text-on-surface">1,452,890</span>
      </div>
      {/* Lines Cleared */}
      <div className="bg-surface-container py-stack-md px-stack-md border-2 border-outline-variant flex flex-col justify-center items-center md:col-span-1">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-stack-sm">Lines Cleared</span>
      <span className="font-stat-value text-stat-value text-on-surface">142</span>
      </div>
      {/* Level Reached */}
      <div className="bg-surface-container py-stack-md px-stack-md border-2 border-outline-variant flex flex-col justify-center items-center md:col-span-1">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-stack-sm">Level Reached</span>
      <span className="font-stat-value text-stat-value text-on-surface">15</span>
      </div>
      {/* Max Combo */}
      <div className="bg-surface-container py-stack-md px-stack-md border-2 border-outline-variant flex flex-col justify-center items-center md:col-span-1">
      <span className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest mb-stack-sm">Max Combo</span>
      <span className="font-stat-value text-stat-value text-on-surface">x8</span>
      </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-stack-md w-full md:w-auto">
      <button className="bg-primary-container text-on-surface border-2 border-outline-variant hover:bg-on-surface hover:text-primary-container transition-colors py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest flex justify-center items-center flex-1 sm:flex-none">
      <span className="material-symbols-outlined mr-2">replay</span>
                              Play Again
                          </button>
      <button className="bg-surface text-on-surface-variant border-2 border-outline-variant hover:bg-surface-container-highest hover:text-on-surface transition-colors py-4 px-8 font-label-sm text-label-sm uppercase tracking-widest flex justify-center items-center flex-1 sm:flex-none">
                              Back to Menu
                          </button>
      </div>
      </div>
      </main>
      </div>
      {/* BottomNavBar */}
      <nav className="bg-surface-container-highest dark:bg-surface-container-highest text-primary dark:text-primary border-t-2 border-outline-variant md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe docked full-width bottom-0 rounded-t-xl">
      <a className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-lg px-6 py-1 hover:text-on-surface transition-transform scale-90" href="#">
      <span className="material-symbols-outlined">play_arrow</span>
      <span className="font-label-sm text-label-sm mt-1">Play</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface" href="#">
      <span className="material-symbols-outlined">group</span>
      <span className="font-label-sm text-label-sm mt-1">Social</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface" href="#">
      <span className="material-symbols-outlined">inventory_2</span>
      <span className="font-label-sm text-label-sm mt-1">Vault</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface" href="#">
      <span className="material-symbols-outlined">person</span>
      <span className="font-label-sm text-label-sm mt-1">Profile</span>
      </a>
      </nav>
    </>
  );
}
