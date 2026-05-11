import { AppProvider, useGame } from './contexts/AppContext';
import { TetrisMainMenu } from './screens/TetrisMainMenu';
import { TetrisGameBoard } from './screens/TetrisGameBoard';
import { TetrisPaused } from './screens/TetrisPaused';
import { TetrisGameOver } from './screens/TetrisGameOver';
import { getBoardWithGhost, mergeBoardWithPiece } from './hooks/useAppState';
import './App.css';

export default function App() {
  return (
    <AppProvider>
      <GameShell />
    </AppProvider>
  );
}

function GameShell() {
  const { state, start, resume, restart } = useGame();

  const renderBoard = () => {
    if (!state.currentPiece) return state.board;
    return state.settings.ghostPiece
      ? getBoardWithGhost(state.board, state.currentPiece)
      : mergeBoardWithPiece(state.board, state.currentPiece);
  };

  const board = renderBoard();

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {state.mode === 'menu' && (
        <div
          className="cursor-pointer"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            const text = target.textContent ?? '';
            if (text.includes('Start Game')) start();
          }}
        >
          <TetrisMainMenu />
        </div>
      )}
      {state.mode === 'playing' && (
        <div className="relative">
          <TetrisGameBoard />
          <div className="fixed top-20 right-4 z-50 flex flex-col gap-2 text-right pointer-events-none">
            <div className="bg-surface-container/90 backdrop-blur px-3 py-1 rounded border border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant">Score</span>
              <div className="font-stat-value text-stat-value text-on-surface">
                {state.score.toLocaleString()}
              </div>
            </div>
            <div className="bg-surface-container/90 backdrop-blur px-3 py-1 rounded border border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant">Level</span>
              <div className="font-stat-value text-stat-value text-primary">{state.level}</div>
            </div>
            <div className="bg-surface-container/90 backdrop-blur px-3 py-1 rounded border border-outline-variant">
              <span className="font-label-sm text-label-sm text-on-surface-variant">Lines</span>
              <div className="font-stat-value text-stat-value text-on-surface">{state.lines}</div>
            </div>
          </div>
        </div>
      )}
      {state.mode === 'paused' && (
        <div
          className="cursor-pointer"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            const text = target.textContent ?? '';
            if (text.includes('Resume')) resume();
            if (text.includes('Restart')) restart();
          }}
        >
          <TetrisPaused />
        </div>
      )}
      {state.mode === 'gameover' && (
        <div
          className="cursor-pointer"
          onClick={(e) => {
            const target = e.target as HTMLElement;
            const text = target.textContent ?? '';
            if (text.includes('Play Again')) restart();
          }}
        >
          <TetrisGameOver />
        </div>
      )}
    </div>
  );
}
