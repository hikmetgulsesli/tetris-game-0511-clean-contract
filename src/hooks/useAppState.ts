import {
  type Board,
  type Cell,
  type GameSettings,
  type Piece,
  type Position,
  type TetrominoType,
  BOARD_HEIGHT,
  BOARD_WIDTH,
  DEFAULT_SETTINGS,
  SCORE_TABLE,
  TETROMINO_SHAPES,
  TETROMINO_SPAWN,
} from '../types/domain';

export function createEmptyBoard(): Board {
  return Array.from({ length: BOARD_HEIGHT }, () =>
    Array.from({ length: BOARD_WIDTH }, () => null)
  );
}

export function createPiece(type: TetrominoType): Piece {
  return {
    type,
    shape: TETROMINO_SHAPES[type][0],
    position: { ...TETROMINO_SPAWN[type] },
    rotation: 0,
  };
}

export function getShape(type: TetrominoType, rotation: number): number[][] {
  const shapes = TETROMINO_SHAPES[type];
  return shapes[((rotation % 4) + 4) % 4];
}

export function isValidPosition(
  board: Board,
  piece: Piece,
  position: Position,
  rotation: number
): boolean {
  const shape = getShape(piece.type, rotation);
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] === 0) continue;
      const x = position.x + c;
      const y = position.y + r;
      if (x < 0 || x >= BOARD_WIDTH || y >= BOARD_HEIGHT) return false;
      if (y >= 0 && board[y][x] !== null) return false;
    }
  }
  return true;
}

// SRS wall kick data (simplified, standard kicks for J, L, S, T, Z)
const WALL_KICKS_JLSTZ: Record<string, Position[]> = {
  '0->1': [
    { x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: -2 }, { x: -1, y: -2 },
  ],
  '1->0': [
    { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: 2 }, { x: 1, y: 2 },
  ],
  '1->2': [
    { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: -1 }, { x: 0, y: 2 }, { x: 1, y: 2 },
  ],
  '2->1': [
    { x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: 1 }, { x: 0, y: -2 }, { x: -1, y: -2 },
  ],
  '2->3': [
    { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: -2 }, { x: 1, y: -2 },
  ],
  '3->2': [
    { x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: -1 }, { x: 0, y: 2 }, { x: -1, y: 2 },
  ],
  '3->0': [
    { x: 0, y: 0 }, { x: -1, y: 0 }, { x: -1, y: -1 }, { x: 0, y: 2 }, { x: -1, y: 2 },
  ],
  '0->3': [
    { x: 0, y: 0 }, { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: -2 }, { x: 1, y: -2 },
  ],
};

// I-piece has different kicks
const WALL_KICKS_I: Record<string, Position[]> = {
  '0->1': [
    { x: 0, y: 0 }, { x: -2, y: 0 }, { x: 1, y: 0 }, { x: -2, y: -1 }, { x: 1, y: 2 },
  ],
  '1->0': [
    { x: 0, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 1 }, { x: -1, y: -2 },
  ],
  '1->2': [
    { x: 0, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 2 }, { x: 2, y: -1 },
  ],
  '2->1': [
    { x: 0, y: 0 }, { x: 1, y: 0 }, { x: -2, y: 0 }, { x: 1, y: -2 }, { x: -2, y: 1 },
  ],
  '2->3': [
    { x: 0, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 1 }, { x: -1, y: -2 },
  ],
  '3->2': [
    { x: 0, y: 0 }, { x: -2, y: 0 }, { x: 1, y: 0 }, { x: -2, y: -1 }, { x: 1, y: 2 },
  ],
  '3->0': [
    { x: 0, y: 0 }, { x: 1, y: 0 }, { x: -2, y: 0 }, { x: 1, y: -2 }, { x: -2, y: 1 },
  ],
  '0->3': [
    { x: 0, y: 0 }, { x: -1, y: 0 }, { x: 2, y: 0 }, { x: -1, y: 2 }, { x: 2, y: -1 },
  ],
};

function getWallKicks(type: TetrominoType, from: number, to: number): Position[] {
  const key = `${from}->${to}`;
  if (type === 'I') return WALL_KICKS_I[key] || [{ x: 0, y: 0 }];
  return WALL_KICKS_JLSTZ[key] || [{ x: 0, y: 0 }];
}

export function tryRotate(
  board: Board,
  piece: Piece,
  direction: 1 | -1
): Piece | null {
  const newRotation = ((piece.rotation + direction) % 4 + 4) % 4;
  const kicks = getWallKicks(piece.type, piece.rotation, newRotation);
  for (const kick of kicks) {
    const newPos = { x: piece.position.x + kick.x, y: piece.position.y + kick.y };
    if (isValidPosition(board, piece, newPos, newRotation)) {
      return {
        ...piece,
        shape: getShape(piece.type, newRotation),
        position: newPos,
        rotation: newRotation,
      };
    }
  }
  return null;
}

export function tryMove(
  board: Board,
  piece: Piece,
  dx: number,
  dy: number
): Piece | null {
  const newPos = { x: piece.position.x + dx, y: piece.position.y + dy };
  if (isValidPosition(board, piece, newPos, piece.rotation)) {
    return { ...piece, position: newPos };
  }
  return null;
}

export function getGhostPosition(board: Board, piece: Piece): Position {
  let y = piece.position.y;
  while (
    isValidPosition(board, piece, { x: piece.position.x, y: y + 1 }, piece.rotation)
  ) {
    y++;
  }
  return { x: piece.position.x, y };
}

export function lockPiece(board: Board, piece: Piece): Board {
  const newBoard = board.map((row) => [...row]);
  const shape = piece.shape;
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] === 0) continue;
      const x = piece.position.x + c;
      const y = piece.position.y + r;
      if (y >= 0 && y < BOARD_HEIGHT && x >= 0 && x < BOARD_WIDTH) {
        newBoard[y][x] = piece.type;
      }
    }
  }
  return newBoard;
}

export function clearLines(board: Board): { board: Board; linesCleared: number } {
  const remaining = board.filter((row) => row.some((cell) => cell === null));
  const linesCleared = BOARD_HEIGHT - remaining.length;
  const newRows = Array.from({ length: linesCleared }, () =>
    Array.from({ length: BOARD_WIDTH }, () => null as Cell)
  );
  return { board: [...newRows, ...remaining], linesCleared };
}

export function calculateScore(
  linesCleared: number,
  level: number,
  isTSpin: boolean,
  isBackToBack: boolean
): { score: number; backToBack: boolean; combo: number } {
  let base = 0;
  if (linesCleared > 0 && linesCleared <= 4) {
    base = SCORE_TABLE[linesCleared] * level;
  }
  if (isTSpin) {
    base = (linesCleared === 1 ? 800 : linesCleared === 2 ? 1200 : linesCleared === 3 ? 1600 : 400) * level;
  }
  const backToBack = linesCleared === 4 || isTSpin;
  if (isBackToBack && backToBack) {
    base = Math.floor(base * 1.5);
  }
  return { score: base, backToBack, combo: linesCleared > 0 ? 1 : 0 };
}

export function calculateLevel(startingLevel: number, lines: number): number {
  return startingLevel + Math.floor(lines / 10);
}

export function getGravityMs(level: number): number {
  // Classic NES gravity approximation
  const frames = Math.max(1, Math.floor(48 * Math.pow(0.8, level - 1)));
  return frames * 16.67; // ~60fps
}

// 7-bag randomizer
export function createBag(): TetrominoType[] {
  const types: TetrominoType[] = ['I', 'J', 'L', 'O', 'S', 'T', 'Z'];
  return shuffle([...types]);
}

function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export class PieceQueue {
  private queue: TetrominoType[] = [];

  constructor() {
    this.refill();
  }

  private refill(): void {
    this.queue.push(...createBag());
  }

  next(): TetrominoType {
    if (this.queue.length === 0) this.refill();
    return this.queue.shift()!;
  }

  peek(): TetrominoType {
    if (this.queue.length === 0) this.refill();
    return this.queue[0];
  }

  peekMultiple(count: number): TetrominoType[] {
    while (this.queue.length < count) this.refill();
    return this.queue.slice(0, count);
  }

  getQueue(): TetrominoType[] {
    return [...this.queue];
  }
}

export function isGameOver(board: Board, piece: Piece): boolean {
  return !isValidPosition(board, piece, piece.position, piece.rotation);
}

export function tryHold(
  current: TetrominoType,
  hold: TetrominoType | null,
  queue: PieceQueue
): { newCurrent: TetrominoType; newHold: TetrominoType; fromQueue: boolean } {
  if (hold === null) {
    return { newCurrent: queue.next(), newHold: current, fromQueue: true };
  }
  return { newCurrent: hold, newHold: current, fromQueue: false };
}

export function mergeBoardWithPiece(
  board: Board,
  piece: Piece,
  ghost?: boolean
): Board {
  const newBoard = board.map((row) => [...row]);
  const shape = piece.shape;
  for (let r = 0; r < shape.length; r++) {
    for (let c = 0; c < shape[r].length; c++) {
      if (shape[r][c] === 0) continue;
      const x = piece.position.x + c;
      const y = piece.position.y + r;
      if (y >= 0 && y < BOARD_HEIGHT && x >= 0 && x < BOARD_WIDTH) {
        newBoard[y][x] = ghost ? ('ghost' as Cell) : piece.type;
      }
    }
  }
  return newBoard;
}

export function getBoardWithGhost(board: Board, piece: Piece): Board {
  const ghostPos = getGhostPosition(board, piece);
  const ghostPiece = { ...piece, position: ghostPos };
  return mergeBoardWithPiece(board, ghostPiece, true);
}

export function hardDrop(board: Board, piece: Piece): { piece: Piece; score: number } {
  const ghostY = getGhostPosition(board, piece).y;
  const distance = ghostY - piece.position.y;
  return {
    piece: { ...piece, position: { ...piece.position, y: ghostY } },
    score: distance * 2,
  };
}

export function createInitialState() {
  const settings = DEFAULT_SETTINGS;
  const queue = new PieceQueue();
  const currentPiece = createPiece(queue.next());
  const nextPiece = queue.peek();
  return {
    mode: 'menu' as const,
    board: createEmptyBoard(),
    currentPiece,
    nextPiece,
    holdPiece: null as TetrominoType | null,
    canHold: true,
    score: 0,
    level: settings.startingLevel,
    lines: 0,
    highScore: 0,
    combo: 0,
    backToBack: false,
    isNewHighScore: false,
    settings,
    queue,
  };
}

/* ---------- React hook ---------- */

import { useCallback, useEffect, useRef, useState } from 'react';
import { getHighScore, setHighScore } from '../utils/storage';
import type { GameMode } from '../types/domain';

export interface AppState {
  mode: GameMode;
  board: Board;
  currentPiece: Piece | null;
  nextPiece: TetrominoType | null;
  holdPiece: TetrominoType | null;
  canHold: boolean;
  score: number;
  level: number;
  lines: number;
  highScore: number;
  combo: number;
  backToBack: boolean;
  isNewHighScore: boolean;
  settings: GameSettings;
  queue: PieceQueue;
}

export type GameAction =
  | { type: 'START' }
  | { type: 'PAUSE' }
  | { type: 'RESUME' }
  | { type: 'RESTART' }
  | { type: 'TICK' }
  | { type: 'MOVE_LEFT' }
  | { type: 'MOVE_RIGHT' }
  | { type: 'ROTATE_CW' }
  | { type: 'ROTATE_CCW' }
  | { type: 'SOFT_DROP' }
  | { type: 'HARD_DROP' }
  | { type: 'HOLD' }
  | { type: 'UPDATE_SETTINGS'; payload: Partial<GameSettings> };

function reducer(state: AppState, action: GameAction): AppState {
  if (state.mode !== 'playing' && action.type !== 'START' && action.type !== 'RESTART' && action.type !== 'PAUSE' && action.type !== 'RESUME' && action.type !== 'UPDATE_SETTINGS') {
    return state;
  }

  switch (action.type) {
    case 'START': {
      const queue = new PieceQueue();
      const currentPiece = createPiece(queue.next());
      const savedHigh = getHighScore();
      return {
        ...state,
        mode: 'playing',
        board: createEmptyBoard(),
        currentPiece,
        nextPiece: queue.peek(),
        holdPiece: null,
        canHold: true,
        score: 0,
        level: state.settings.startingLevel,
        lines: 0,
        highScore: savedHigh,
        combo: 0,
        backToBack: false,
        isNewHighScore: false,
        queue,
      };
    }
    case 'PAUSE': {
      if (state.mode !== 'playing') return state;
      return { ...state, mode: 'paused' };
    }
    case 'RESUME': {
      if (state.mode !== 'paused') return state;
      return { ...state, mode: 'playing' };
    }
    case 'RESTART': {
      const queue = new PieceQueue();
      const currentPiece = createPiece(queue.next());
      const savedHigh = getHighScore();
      return {
        ...state,
        mode: 'playing',
        board: createEmptyBoard(),
        currentPiece,
        nextPiece: queue.peek(),
        holdPiece: null,
        canHold: true,
        score: 0,
        level: state.settings.startingLevel,
        lines: 0,
        highScore: savedHigh,
        combo: 0,
        backToBack: false,
        isNewHighScore: false,
        queue,
      };
    }
    case 'TICK': {
      if (state.mode !== 'playing' || !state.currentPiece) return state;
      const moved = tryMove(state.board, state.currentPiece, 0, 1);
      if (moved) {
        return { ...state, currentPiece: moved };
      }
      // Lock piece
      let newBoard = lockPiece(state.board, state.currentPiece);
      const { board: clearedBoard, linesCleared } = clearLines(newBoard);
      newBoard = clearedBoard;
      const level = calculateLevel(state.settings.startingLevel, state.lines + linesCleared);
      const { score: lineScore, backToBack } = calculateScore(
        linesCleared,
        level,
        false,
        state.backToBack
      );
      const newScore = state.score + lineScore;
      const savedHigh = getHighScore();
      const isNewHighScore = newScore > savedHigh;
      if (isNewHighScore) {
        setHighScore(newScore);
      }
      const nextPiece = state.queue.next();
      const nextCurrent = createPiece(nextPiece);
      if (isGameOver(newBoard, nextCurrent)) {
        return {
          ...state,
          mode: 'gameover',
          board: newBoard,
          currentPiece: null,
          nextPiece: state.queue.peek(),
          canHold: false,
          score: newScore,
          level,
          lines: state.lines + linesCleared,
          highScore: Math.max(savedHigh, newScore),
          backToBack,
          isNewHighScore,
        };
      }
      return {
        ...state,
        board: newBoard,
        currentPiece: nextCurrent,
        nextPiece: state.queue.peek(),
        canHold: true,
        score: newScore,
        level,
        lines: state.lines + linesCleared,
        highScore: Math.max(savedHigh, newScore),
        backToBack,
        isNewHighScore,
      };
    }
    case 'MOVE_LEFT': {
      if (!state.currentPiece) return state;
      const moved = tryMove(state.board, state.currentPiece, -1, 0);
      return moved ? { ...state, currentPiece: moved } : state;
    }
    case 'MOVE_RIGHT': {
      if (!state.currentPiece) return state;
      const moved = tryMove(state.board, state.currentPiece, 1, 0);
      return moved ? { ...state, currentPiece: moved } : state;
    }
    case 'ROTATE_CW': {
      if (!state.currentPiece) return state;
      const rotated = tryRotate(state.board, state.currentPiece, 1);
      return rotated ? { ...state, currentPiece: rotated } : state;
    }
    case 'ROTATE_CCW': {
      if (!state.currentPiece) return state;
      const rotated = tryRotate(state.board, state.currentPiece, -1);
      return rotated ? { ...state, currentPiece: rotated } : state;
    }
    case 'SOFT_DROP': {
      if (!state.currentPiece) return state;
      const moved = tryMove(state.board, state.currentPiece, 0, 1);
      if (moved) {
        return { ...state, currentPiece: moved, score: state.score + 1 };
      }
      return state;
    }
    case 'HARD_DROP': {
      if (!state.currentPiece) return state;
      const { piece: dropped, score: dropScore } = hardDrop(state.board, state.currentPiece);
      let newBoard = lockPiece(state.board, dropped);
      const { board: clearedBoard, linesCleared } = clearLines(newBoard);
      newBoard = clearedBoard;
      const level = calculateLevel(state.settings.startingLevel, state.lines + linesCleared);
      const { score: lineScore, backToBack } = calculateScore(
        linesCleared,
        level,
        false,
        state.backToBack
      );
      const newScore = state.score + dropScore + lineScore;
      const savedHigh = getHighScore();
      const isNewHighScore = newScore > savedHigh;
      if (isNewHighScore) {
        setHighScore(newScore);
      }
      const nextPiece = state.queue.next();
      const nextCurrent = createPiece(nextPiece);
      if (isGameOver(newBoard, nextCurrent)) {
        return {
          ...state,
          mode: 'gameover',
          board: newBoard,
          currentPiece: null,
          nextPiece: state.queue.peek(),
          canHold: false,
          score: newScore,
          level,
          lines: state.lines + linesCleared,
          highScore: Math.max(savedHigh, newScore),
          backToBack,
          isNewHighScore,
        };
      }
      return {
        ...state,
        board: newBoard,
        currentPiece: nextCurrent,
        nextPiece: state.queue.peek(),
        canHold: true,
        score: newScore,
        level,
        lines: state.lines + linesCleared,
        highScore: Math.max(savedHigh, newScore),
        backToBack,
        isNewHighScore,
      };
    }
    case 'HOLD': {
      if (!state.currentPiece || !state.canHold) return state;
      const { newCurrent, newHold, fromQueue } = tryHold(
        state.currentPiece.type,
        state.holdPiece,
        state.queue
      );
      const nextCurrent = createPiece(newCurrent);
      const nextPiece = fromQueue ? state.nextPiece : state.queue.peek();
      return {
        ...state,
        currentPiece: nextCurrent,
        nextPiece,
        holdPiece: newHold,
        canHold: false,
      };
    }
    case 'UPDATE_SETTINGS': {
      return {
        ...state,
        settings: { ...state.settings, ...action.payload },
      };
    }
    default:
      return state;
  }
}

export function useAppState() {
  const initial = useRef(createInitialState());
  const [state, dispatch] = useState<AppState>(initial.current);

  const stateRef = useRef(state);
  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  const tick = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'TICK' }));
  }, []);

  const start = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'START' }));
  }, []);

  const pause = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'PAUSE' }));
  }, []);

  const resume = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'RESUME' }));
  }, []);

  const restart = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'RESTART' }));
  }, []);

  const moveLeft = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'MOVE_LEFT' }));
  }, []);

  const moveRight = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'MOVE_RIGHT' }));
  }, []);

  const rotateCW = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'ROTATE_CW' }));
  }, []);

  const rotateCCW = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'ROTATE_CCW' }));
  }, []);

  const softDrop = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'SOFT_DROP' }));
  }, []);

  const hardDropAction = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'HARD_DROP' }));
  }, []);

  const hold = useCallback(() => {
    dispatch((prev) => reducer(prev, { type: 'HOLD' }));
  }, []);

  const updateSettings = useCallback((payload: Partial<GameSettings>) => {
    dispatch((prev) => reducer(prev, { type: 'UPDATE_SETTINGS', payload }));
  }, []);

  useEffect(() => {
    if (state.mode !== 'playing') return;
    const gravityMs = getGravityMs(state.level);
    const id = setInterval(tick, gravityMs);
    return () => clearInterval(id);
  }, [state.mode, state.level, tick]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const currentMode = stateRef.current.mode;
      if (currentMode === 'menu') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          start();
          return;
        }
      }
      if (currentMode === 'gameover') {
        if (e.code === 'Enter' || e.code === 'Space') {
          e.preventDefault();
          restart();
          return;
        }
        if (e.code === 'Escape') {
          e.preventDefault();
          dispatch((prev) => ({ ...prev, mode: 'menu' }));
          return;
        }
      }
      if (currentMode === 'paused') {
        if (e.code === 'KeyP' || e.code === 'Escape') {
          e.preventDefault();
          resume();
          return;
        }
        if (e.code === 'KeyR') {
          e.preventDefault();
          restart();
          return;
        }
        return;
      }
      if (currentMode !== 'playing') return;
      switch (e.code) {
        case 'ArrowLeft':
        case 'KeyA':
          e.preventDefault();
          moveLeft();
          break;
        case 'ArrowRight':
        case 'KeyD':
          e.preventDefault();
          moveRight();
          break;
        case 'ArrowUp':
        case 'KeyW':
        case 'KeyX':
          e.preventDefault();
          rotateCW();
          break;
        case 'ControlLeft':
        case 'ControlRight':
        case 'KeyZ':
          e.preventDefault();
          rotateCCW();
          break;
        case 'ArrowDown':
        case 'KeyS':
          e.preventDefault();
          softDrop();
          break;
        case 'Space':
          e.preventDefault();
          hardDropAction();
          break;
        case 'KeyC':
        case 'ShiftLeft':
        case 'ShiftRight':
          e.preventDefault();
          hold();
          break;
        case 'KeyP':
        case 'Escape':
          e.preventDefault();
          pause();
          break;
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [start, pause, resume, restart, moveLeft, moveRight, rotateCW, rotateCCW, softDrop, hardDropAction, hold]);

  useEffect(() => {
    (window as unknown as Record<string, unknown>).game = {
      state,
      board: state.board,
      score: state.score,
      level: state.level,
      lines: state.lines,
      mode: state.mode,
    };
  }, [state]);

  return {
    state,
    start,
    pause,
    resume,
    restart,
    moveLeft,
    moveRight,
    rotateCW,
    rotateCCW,
    softDrop,
    hardDrop: hardDropAction,
    hold,
    tick,
    updateSettings,
  };
}
