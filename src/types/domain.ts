export type TetrominoType = 'I' | 'J' | 'L' | 'O' | 'S' | 'T' | 'Z';

export type Cell = TetrominoType | null;

export type Board = Cell[][];

export interface Position {
  x: number;
  y: number;
}

export interface Piece {
  type: TetrominoType;
  shape: number[][];
  position: Position;
  rotation: number;
}

export type GameMode = 'menu' | 'playing' | 'paused' | 'gameover';

export interface GameSettings {
  ghostPiece: boolean;
  startingLevel: number;
  masterVolume: number;
  musicVolume: number;
  sfxVolume: number;
  controlSensitivity: number;
}

export const DEFAULT_SETTINGS: GameSettings = {
  ghostPiece: true,
  startingLevel: 1,
  masterVolume: 80,
  musicVolume: 65,
  sfxVolume: 100,
  controlSensitivity: 3,
};

export interface GameState {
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
}

export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;
export const VISIBLE_HEIGHT = 20;

// Tetromino shape definitions (4 rotation states, each 4x4 matrix)
export const TETROMINO_SHAPES: Record<TetrominoType, number[][][]> = {
  I: [
    [[0,0,0,0],[1,1,1,1],[0,0,0,0],[0,0,0,0]],
    [[0,0,1,0],[0,0,1,0],[0,0,1,0],[0,0,1,0]],
    [[0,0,0,0],[0,0,0,0],[1,1,1,1],[0,0,0,0]],
    [[0,1,0,0],[0,1,0,0],[0,1,0,0],[0,1,0,0]],
  ],
  J: [
    [[1,0,0],[1,1,1],[0,0,0]],
    [[0,1,1],[0,1,0],[0,1,0]],
    [[0,0,0],[1,1,1],[0,0,1]],
    [[0,1,0],[0,1,0],[1,1,0]],
  ],
  L: [
    [[0,0,1],[1,1,1],[0,0,0]],
    [[0,1,0],[0,1,0],[0,1,1]],
    [[0,0,0],[1,1,1],[1,0,0]],
    [[1,1,0],[0,1,0],[0,1,0]],
  ],
  O: [
    [[0,1,1,0],[0,1,1,0],[0,0,0,0],[0,0,0,0]],
    [[0,1,1,0],[0,1,1,0],[0,0,0,0],[0,0,0,0]],
    [[0,1,1,0],[0,1,1,0],[0,0,0,0],[0,0,0,0]],
    [[0,1,1,0],[0,1,1,0],[0,0,0,0],[0,0,0,0]],
  ],
  S: [
    [[0,1,1],[1,1,0],[0,0,0]],
    [[0,1,0],[0,1,1],[0,0,1]],
    [[0,0,0],[0,1,1],[1,1,0]],
    [[1,0,0],[1,1,0],[0,1,0]],
  ],
  T: [
    [[0,1,0],[1,1,1],[0,0,0]],
    [[0,1,0],[0,1,1],[0,1,0]],
    [[0,0,0],[1,1,1],[0,1,0]],
    [[0,1,0],[1,1,0],[0,1,0]],
  ],
  Z: [
    [[1,1,0],[0,1,1],[0,0,0]],
    [[0,0,1],[0,1,1],[0,1,0]],
    [[0,0,0],[1,1,0],[0,1,1]],
    [[0,1,0],[1,1,0],[1,0,0]],
  ],
};

// Tetromino spawn positions
export const TETROMINO_SPAWN: Record<TetrominoType, Position> = {
  I: { x: 3, y: -1 },
  J: { x: 3, y: 0 },
  L: { x: 3, y: 0 },
  O: { x: 4, y: 0 },
  S: { x: 3, y: 0 },
  T: { x: 3, y: 0 },
  Z: { x: 3, y: 0 },
};

// Classic Nintendo scoring (points * level)
export const SCORE_TABLE: Record<number, number> = {
  1: 40,
  2: 100,
  3: 300,
  4: 1200,
};

// Tetromino colors for CSS classes
export const TETROMINO_COLORS: Record<TetrominoType, string> = {
  I: '#06B6D4',
  J: '#3B82F6',
  L: '#F97316',
  O: '#EAB308',
  S: '#22C55E',
  T: '#A855F7',
  Z: '#EF4444',
};
