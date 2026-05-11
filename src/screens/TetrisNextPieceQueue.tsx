// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Tetris - Next Piece Queue
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface TetrisNextPieceQueueProps {}

export function TetrisNextPieceQueue(props: TetrisNextPieceQueueProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="flex justify-between items-center w-full px-container-padding h-16 bg-surface dark:bg-surface border-b-2 border-outline-variant full-width top-0 z-10">
      <div className="font-headline-lg text-headline-lg font-bold tracking-tighter text-primary dark:text-primary">
                  TETRIS PRO
              </div>
      <nav className="hidden md:flex gap-8">
      <a className="text-on-surface-variant font-label-sm font-label-sm text-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors py-1 px-2 rounded" href="#">Arena</a>
      <a className="text-primary border-b-2 border-primary pb-1 font-label-sm text-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors py-1 px-2" href="#">Sprint</a>
      <a className="text-on-surface-variant font-label-sm font-label-sm text-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors py-1 px-2 rounded" href="#">Marathon</a>
      </nav>
      <div className="flex items-center gap-4 text-primary dark:text-primary">
      <button className="hover:bg-surface-container-highest hover:text-on-surface transition-colors p-2 rounded-full">
      <span className="material-symbols-outlined" data-icon="settings">settings</span>
      </button>
      <button className="hover:bg-surface-container-highest hover:text-on-surface transition-colors p-2 rounded-full">
      <span className="material-symbols-outlined" data-icon="pause">pause</span>
      </button>
      </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
      {/* SideNavBar */}
      <nav className="hidden md:flex flex-col h-screen fixed left-0 top-0 pt-20 bg-surface-container dark:bg-surface-container docked h-full left-0 w-64 border-r-2 border-outline-variant z-0">
      <div className="px-6 mb-8">
      <h2 className="font-headline-lg text-headline-lg text-primary">PRO CIRCUIT</h2>
      <p className="font-body-md text-body-md text-on-surface-variant">Global Rank: #422</p>
      </div>
      <div className="flex-1 px-2 space-y-2">
      <a className="flex items-center gap-4 px-4 py-3 rounded-lg bg-primary-container text-on-primary-container font-bold border-l-4 border-primary font-label-sm text-label-sm hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined" data-icon="grid_view">grid_view</span>
                          Home
                      </a>
      <a className="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined" data-icon="leaderboard">leaderboard</span>
                          Rankings
                      </a>
      <a className="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined" data-icon="videocam">videocam</span>
                          Replays
                      </a>
      <a className="flex items-center gap-4 px-4 py-3 rounded-lg text-on-surface-variant hover:text-on-surface font-label-sm text-label-sm hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined" data-icon="settings">settings</span>
                          Settings
                      </a>
      </div>
      <div className="p-4">
      <button className="w-full py-3 bg-primary text-on-primary font-label-sm text-label-sm rounded-DEFAULT border-2 border-[#334155] bg-[#111827] text-[#F8FAFC] hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors">
                          UPGRADE PRO
                      </button>
      </div>
      </nav>
      {/* Main Content Canvas */}
      <main className="flex-1 md:ml-64 p-container-padding overflow-y-auto">
      <div className="max-w-4xl mx-auto space-y-stack-lg">
      {/* Header */}
      <div className="flex flex-col gap-stack-sm">
      <h1 className="font-headline-lg text-headline-lg text-on-surface">Queue Analysis</h1>
      <p className="font-body-md text-body-md text-on-surface-variant">Real-time piece distribution and probability matrix.</p>
      </div>
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-md">
      {/* Primary Next Piece Card (Immediate Next) */}
      <div className="md:col-span-2 bg-surface-container-low rounded-xl border-2 border-[#334155] p-6 flex flex-col gap-stack-md relative overflow-hidden">
      <div className="flex justify-between items-center">
      <h3 className="font-label-sm text-label-sm text-primary uppercase tracking-widest">Immediate Target</h3>
      <span className="font-stat-value text-stat-value text-tertiary">T-MINUS 0.4s</span>
      </div>
      <div className="flex-1 flex items-center justify-center min-h-[200px] matrix-grid rounded-lg border-2 border-[#334155] bg-surface-dim p-8">
      {/* Large T-Piece representation using div blocks for the geometric minimal look */}
      <div className="grid grid-cols-3 grid-rows-2 gap-[2px] scale-100">
      <div className="w-16 h-16 bg-surface-dim border-2 border-[#334155]"></div>
      <div className="w-16 h-16 bg-[#F8FAFC] border-2 border-primary shadow-[0_0_15px_rgba(190,198,224,0.5)]"></div>
      <div className="w-16 h-16 bg-surface-dim border-2 border-[#334155]"></div>
      <div className="w-16 h-16 bg-[#F8FAFC] border-2 border-primary shadow-[0_0_15px_rgba(190,198,224,0.5)]"></div>
      <div className="w-16 h-16 bg-[#F8FAFC] border-2 border-primary shadow-[0_0_15px_rgba(190,198,224,0.5)]"></div>
      <div className="w-16 h-16 bg-[#F8FAFC] border-2 border-primary shadow-[0_0_15px_rgba(190,198,224,0.5)]"></div>
      </div>
      </div>
      <div className="flex gap-4">
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">PIECE</span>
      <span className="font-stat-value text-stat-value text-[#F8FAFC]">T-Tetromino</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">PROBABILITY</span>
      <span className="font-stat-value text-stat-value text-[#F8FAFC]">14.2%</span>
      </div>
      </div>
      </div>
      {/* Upcoming Queue Stack */}
      <div className="md:col-span-1 flex flex-col gap-stack-md">
      <h3 className="font-label-sm text-label-sm text-primary uppercase tracking-widest pl-2">Next Queue</h3>
      {/* Next 2 */}
      <div className="bg-surface-container rounded-lg border-2 border-[#334155] p-4 flex items-center justify-between">
      <span className="font-stat-value text-stat-value text-on-surface-variant opacity-50">#2</span>
      <div className="matrix-grid w-24 h-16 border border-[#334155] rounded flex items-center justify-center scale-70">
      {/* Line Piece */}
      <div className="flex gap-[2px]">
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      </div>
      </div>
      </div>
      {/* Next 3 */}
      <div className="bg-surface-container rounded-lg border-2 border-[#334155] p-4 flex items-center justify-between">
      <span className="font-stat-value text-stat-value text-on-surface-variant opacity-50">#3</span>
      <div className="matrix-grid w-24 h-16 border border-[#334155] rounded flex items-center justify-center scale-70">
      {/* Square Piece */}
      <div className="grid grid-cols-2 gap-[2px]">
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      </div>
      </div>
      </div>
      {/* Next 4 */}
      <div className="bg-surface-container rounded-lg border-2 border-[#334155] p-4 flex items-center justify-between">
      <span className="font-stat-value text-stat-value text-on-surface-variant opacity-50">#4</span>
      <div className="matrix-grid w-24 h-16 border border-[#334155] rounded flex items-center justify-center scale-70">
      {/* L Piece */}
      <div className="grid grid-cols-3 grid-rows-2 gap-[2px]">
      <div className="w-4 h-4 bg-transparent"></div>
      <div className="w-4 h-4 bg-transparent"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      <div className="w-4 h-4 bg-[#F8FAFC] border border-outline"></div>
      </div>
      </div>
      </div>
      </div>
      {/* Statistics Strip */}
      <div className="md:col-span-3 bg-surface-container-highest rounded-xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6 border-t-2 border-[#334155]">
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">DROUGHT (I-PIECE)</span>
      <span className="font-stat-value text-stat-value text-[#F8FAFC]">12</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">BAG PROGRESS</span>
      <span className="font-stat-value text-stat-value text-[#F8FAFC]">4/7</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">B2B POTENTIAL</span>
      <span className="font-stat-value text-stat-value text-tertiary">HIGH</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">HOLD PIECE</span>
      <span className="font-stat-value text-stat-value text-[#F8FAFC]">S-Tetromino</span>
      </div>
      </div>
      </div>
      </div>
      </main>
      </div>
      {/* BottomNavBar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe bg-surface-container-highest dark:bg-surface-container-highest docked full-width bottom-0 rounded-t-xl">
      <a className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-lg px-6 py-1 font-label-sm text-label-sm Active: scale-90 transition-transform" href="#">
      <span className="material-symbols-outlined" data-icon="play_arrow">play_arrow</span>
                  Play
              </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant font-label-sm text-label-sm hover:text-on-surface" href="#">
      <span className="material-symbols-outlined" data-icon="group">group</span>
                  Social
              </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant font-label-sm text-label-sm hover:text-on-surface" href="#">
      <span className="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
                  Vault
              </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant font-label-sm text-label-sm hover:text-on-surface" href="#">
      <span className="material-symbols-outlined" data-icon="person">person</span>
                  Profile
              </a>
      </nav>
    </>
  );
}
