// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Tetris - Game Board
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface TetrisGameBoardProps {}

export function TetrisGameBoard(props: TetrisGameBoardProps) {
  return (
    <>
      {/* TopAppBar */}
      <header className="bg-surface dark:bg-surface border-b-2 border-outline-variant flex justify-between items-center w-full px-container-padding h-16 sticky top-0 z-40">
      <div className="flex items-center gap-8">
      <h1 className="font-headline-lg text-headline-lg font-bold tracking-tighter text-primary dark:text-primary">TETRIS PRO</h1>
      <nav className="hidden md:flex gap-6">
      <a className="text-primary border-b-2 border-primary pb-1 font-label-sm text-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors" href="#">Arena</a>
      <a className="text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors pb-1 border-b-2 border-transparent" href="#">Sprint</a>
      <a className="text-on-surface-variant font-label-sm text-label-sm hover:bg-surface-container-highest hover:text-on-surface transition-colors pb-1 border-b-2 border-transparent" href="#">Marathon</a>
      </nav>
      </div>
      <div className="flex items-center gap-4 text-primary dark:text-primary">
      <button className="p-2 rounded hover:bg-surface-container-highest transition-colors flex items-center justify-center">
      <span className="material-symbols-outlined">settings</span>
      </button>
      <button className="p-2 rounded hover:bg-surface-container-highest transition-colors flex items-center justify-center">
      <span className="material-symbols-outlined">pause</span>
      </button>
      </div>
      </header>
      <div className="flex flex-1 relative w-full max-w-[1440px] mx-auto">
      {/* SideNavBar */}
      <aside className="hidden md:flex flex-col h-[calc(100vh-64px)] fixed left-0 top-16 w-64 bg-surface-container dark:bg-surface-container border-r-2 border-outline-variant z-30">
      <div className="p-6 border-b-2 border-outline-variant/30">
      <h2 className="font-headline-lg text-[20px] leading-tight font-bold text-primary tracking-tighter">PRO CIRCUIT</h2>
      <p className="font-label-sm text-label-sm text-on-surface-variant mt-1">Global Rank: #422</p>
      </div>
      <nav className="flex-1 py-4 flex flex-col gap-1">
      <a className="flex items-center gap-3 px-6 py-3 bg-primary-container text-on-primary-container font-bold border-l-4 border-primary hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined">grid_view</span>
      <span className="font-label-sm text-label-sm">Home</span>
      </a>
      <a className="flex items-center gap-3 px-6 py-3 border-l-4 border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined">leaderboard</span>
      <span className="font-label-sm text-label-sm">Rankings</span>
      </a>
      <a className="flex items-center gap-3 px-6 py-3 border-l-4 border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined">videocam</span>
      <span className="font-label-sm text-label-sm">Replays</span>
      </a>
      <a className="flex items-center gap-3 px-6 py-3 border-l-4 border-transparent text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest transition-all" href="#">
      <span className="material-symbols-outlined">settings</span>
      <span className="font-label-sm text-label-sm">Settings</span>
      </a>
      </nav>
      <div className="p-6 mt-auto">
      <button className="w-full py-3 px-4 border-2 border-[#334155] bg-[#111827] hover:bg-[#F8FAFC] hover:text-[#0F172A] text-on-surface font-label-sm text-label-sm transition-colors uppercase tracking-wider">
                          UPGRADE PRO
                      </button>
      </div>
      </aside>
      {/* Main Game Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-container-padding pb-[80px] md:pb-container-padding md:ml-64 bg-primary-container min-h-full">
      {/* Game Container (3 Columns Desktop, Stacked Mobile) */}
      <div className="flex flex-col md:flex-row items-start justify-center gap-container-padding w-full max-w-4xl">
      {/* Left Sidebar: Hold */}
      <div className="w-full md:w-32 flex flex-row md:flex-col gap-stack-lg order-2 md:order-1 items-start md:items-end justify-between md:justify-start">
      <div className="flex flex-col gap-stack-sm w-24">
      <h3 className="font-label-sm text-label-sm text-[#334155] uppercase text-center md:text-right">Hold</h3>
      <div className="aspect-square bg-surface border-2 border-[#334155] p-2 flex items-center justify-center rounded">
      {/* Held Piece (I) */}
      <div className="grid grid-cols-4 grid-rows-4 gap-[2px] w-full h-full">
      <div className="col-start-1 row-start-2 w-full h-full tetromino-i"></div>
      <div className="col-start-2 row-start-2 w-full h-full tetromino-i"></div>
      <div className="col-start-3 row-start-2 w-full h-full tetromino-i"></div>
      <div className="col-start-4 row-start-2 w-full h-full tetromino-i"></div>
      </div>
      </div>
      </div>
      {/* Left Stats (Desktop only, move to bottom on mobile maybe, or hide) */}
      <div className="hidden md:flex flex-col gap-stack-sm items-end text-right w-full">
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">Lines</span>
      <span className="font-stat-value text-stat-value text-[#F8FAFC]">142</span>
      </div>
      <div className="flex flex-col mt-4">
      <span className="font-label-sm text-label-sm text-[#334155]">Time</span>
      <span className="font-stat-value text-stat-value text-[#F8FAFC]">04:12</span>
      </div>
      </div>
      </div>
      {/* Center: The Matrix */}
      <div className="w-full max-w-[300px] sm:max-w-[350px] md:w-auto order-1 md:order-2 flex-shrink-0 mx-auto">
      <div className="bg-surface border-4 border-[#334155] rounded-sm p-[2px] relative shadow-[0_0_20px_rgba(0,0,0,0.5)]">
      {/* Matrix Grid */}
      <div className="matrix-grid w-[260px] sm:w-[300px]">
      {/* Generate empty cells for top rows */}
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      {/* Active Piece (T) falling */}
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div>
      <div className="tetromino-t"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="tetromino-t"></div>
      <div className="tetromino-t"></div>
      <div className="tetromino-t"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      {/* Ghost Piece */}
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="tetromino-ghost"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="empty-cell"></div>
      {/* Stacked pieces */}
      <div className="empty-cell"></div>
      <div className="tetromino-j"></div><div className="empty-cell"></div><div className="tetromino-ghost"></div><div className="tetromino-ghost"></div><div className="tetromino-ghost"></div><div className="empty-cell"></div><div className="empty-cell"></div><div className="tetromino-l"></div><div className="empty-cell"></div>
      <div className="empty-cell"></div>
      <div className="tetromino-j"></div><div className="tetromino-j"></div><div className="tetromino-j"></div><div className="empty-cell"></div><div className="tetromino-i"></div><div className="tetromino-i"></div><div className="tetromino-i"></div><div className="tetromino-l"></div><div className="tetromino-l"></div>
      <div className="tetromino-t"></div><div className="tetromino-t"></div><div className="tetromino-t"></div><div className="empty-cell"></div><div className="tetromino-j"></div><div className="tetromino-j"></div><div className="empty-cell"></div><div className="tetromino-l"></div><div className="tetromino-l"></div><div className="tetromino-l"></div>
      </div>
      </div>
      </div>
      {/* Right Sidebar: Next Queue & Main Stats */}
      <div className="w-full md:w-32 flex flex-row md:flex-col gap-stack-lg order-3 items-start justify-between md:justify-start">
      <div className="flex flex-col gap-stack-sm w-24">
      <h3 className="font-label-sm text-label-sm text-[#334155] uppercase text-center md:text-left">Next</h3>
      <div className="flex flex-col gap-2">
      {/* Immediate Next (100% scale) */}
      <div className="aspect-square bg-surface border-2 border-[#334155] p-2 flex items-center justify-center rounded">
      <div className="grid grid-cols-4 grid-rows-4 gap-[2px] w-full h-full">
      <div className="col-start-1 row-start-2 w-full h-full tetromino-j"></div>
      <div className="col-start-1 row-start-3 w-full h-full tetromino-j"></div>
      <div className="col-start-2 row-start-3 w-full h-full tetromino-j"></div>
      <div className="col-start-3 row-start-3 w-full h-full tetromino-j"></div>
      </div>
      </div>
      {/* Queue 2 (70% scale) */}
      <div className="aspect-square bg-surface/50 border border-[#334155]/50 p-2 flex items-center justify-center rounded scale-75 transform origin-top">
      <div className="grid grid-cols-4 grid-rows-4 gap-[2px] w-full h-full">
      <div className="col-start-2 row-start-2 w-full h-full tetromino-l"></div>
      <div className="col-start-3 row-start-2 w-full h-full tetromino-l"></div>
      <div className="col-start-2 row-start-3 w-full h-full tetromino-l"></div>
      <div className="col-start-3 row-start-3 w-full h-full tetromino-l"></div>
      </div>
      </div>
      {/* Queue 3 (70% scale) */}
      <div className="aspect-square bg-surface/50 border border-[#334155]/50 p-2 flex items-center justify-center rounded scale-75 transform origin-top -mt-4">
      <div className="grid grid-cols-4 grid-rows-4 gap-[2px] w-full h-full">
      <div className="col-start-2 row-start-2 w-full h-full tetromino-t"></div>
      <div className="col-start-1 row-start-3 w-full h-full tetromino-t"></div>
      <div className="col-start-2 row-start-3 w-full h-full tetromino-t"></div>
      <div className="col-start-3 row-start-3 w-full h-full tetromino-t"></div>
      </div>
      </div>
      </div>
      </div>
      {/* Right Stats */}
      <div className="flex flex-col gap-stack-md w-full">
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">Score</span>
      <span className="font-display-score text-display-score text-[#F8FAFC]">14,200</span>
      </div>
      <div className="flex flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">Level</span>
      <span className="font-stat-value text-stat-value text-[#06B6D4]">12</span>
      </div>
      {/* Mobile extra stats to keep layout balanced if needed */}
      <div className="flex md:hidden flex-col">
      <span className="font-label-sm text-label-sm text-[#334155]">Lines</span>
      <span className="font-stat-value text-stat-value text-[#F8FAFC]">142</span>
      </div>
      </div>
      </div>
      </div>
      </main>
      </div>
      {/* BottomNavBar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 pb-safe bg-surface-container-highest dark:bg-surface-container-highest rounded-t-xl border-t-2 border-outline-variant">
      <a className="flex flex-col items-center justify-center bg-primary text-on-primary rounded-lg px-6 py-1 scale-95 transition-transform duration-100" href="#">
      <span className="material-symbols-outlined text-[24px]">play_arrow</span>
      <span className="font-label-sm text-label-sm mt-1">Play</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface" href="#">
      <span className="material-symbols-outlined text-[24px]">group</span>
      <span className="font-label-sm text-label-sm mt-1">Social</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface" href="#">
      <span className="material-symbols-outlined text-[24px]">inventory_2</span>
      <span className="font-label-sm text-label-sm mt-1">Vault</span>
      </a>
      <a className="flex flex-col items-center justify-center text-on-surface-variant hover:text-on-surface" href="#">
      <span className="material-symbols-outlined text-[24px]">person</span>
      <span className="font-label-sm text-label-sm mt-1">Profile</span>
      </a>
      </nav>
    </>
  );
}
