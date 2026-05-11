import { describe, it, expect, beforeEach } from 'vitest';
import {
  createEmptyBoard,
  createPiece,
  getShape,
  isValidPosition,
  tryRotate,
  tryMove,
  getGhostPosition,
  lockPiece,
  clearLines,
  calculateScore,
  calculateLevel,
  getGravityMs,
  PieceQueue,
  isGameOver,
  tryHold,
  mergeBoardWithPiece,
  getBoardWithGhost,
  hardDrop,
  createInitialState,
} from '../hooks/useAppState';
import {
  BOARD_HEIGHT,
  BOARD_WIDTH,
  type Board,
  type Piece,
  type TetrominoType,
} from '../types/domain';

describe('Tetris Engine', () => {
  describe('createEmptyBoard', () => {
    it('creates a 20x10 board of nulls', () => {
      const board = createEmptyBoard();
      expect(board.length).toBe(BOARD_HEIGHT);
      expect(board[0].length).toBe(BOARD_WIDTH);
      expect(board.every((row) => row.every((cell) => cell === null))).toBe(true);
    });
  });

  describe('createPiece', () => {
    it('spawns an I-piece at the correct position', () => {
      const piece = createPiece('I');
      expect(piece.type).toBe('I');
      expect(piece.rotation).toBe(0);
      expect(piece.position.x).toBe(3);
      expect(piece.position.y).toBe(-1);
    });

    it('spawns a T-piece at the correct position', () => {
      const piece = createPiece('T');
      expect(piece.type).toBe('T');
      expect(piece.position.x).toBe(3);
      expect(piece.position.y).toBe(0);
    });
  });

  describe('getShape', () => {
    it('returns correct shapes for all rotations of I', () => {
      expect(getShape('I', 0)).toHaveLength(4);
      expect(getShape('I', 1)).toHaveLength(4);
      expect(getShape('I', 2)).toHaveLength(4);
      expect(getShape('I', 3)).toHaveLength(4);
    });

    it('wraps rotation values', () => {
      expect(getShape('T', 4)).toEqual(getShape('T', 0));
      expect(getShape('T', -1)).toEqual(getShape('T', 3));
    });
  });

  describe('isValidPosition', () => {
    it('accepts valid spawn positions', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      expect(isValidPosition(board, piece, piece.position, piece.rotation)).toBe(true);
    });

    it('rejects positions outside left boundary', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      expect(isValidPosition(board, piece, { x: -1, y: 0 }, 0)).toBe(false);
    });

    it('rejects positions outside right boundary', () => {
      const board = createEmptyBoard();
      const piece = createPiece('I');
      expect(isValidPosition(board, piece, { x: 7, y: 0 }, 0)).toBe(false);
    });

    it('rejects positions below board', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      expect(isValidPosition(board, piece, { x: 3, y: BOARD_HEIGHT }, 0)).toBe(false);
    });

    it('rejects positions overlapping locked cells', () => {
      const board = createEmptyBoard();
      // T piece at (3,2) occupies (4,2), (3,3), (4,3), (5,3)
      board[3][4] = 'O';
      const piece = createPiece('T');
      piece.position = { x: 3, y: 2 };
      expect(isValidPosition(board, piece, piece.position, 0)).toBe(false);
    });
  });

  describe('tryMove', () => {
    it('moves piece left when valid', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const moved = tryMove(board, piece, -1, 0);
      expect(moved).not.toBeNull();
      expect(moved!.position.x).toBe(piece.position.x - 1);
    });

    it('returns null when move is invalid', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const moved = tryMove(board, piece, -10, 0);
      expect(moved).toBeNull();
    });

    it('moves piece down when valid', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const moved = tryMove(board, piece, 0, 1);
      expect(moved).not.toBeNull();
      expect(moved!.position.y).toBe(piece.position.y + 1);
    });
  });

  describe('tryRotate', () => {
    it('rotates a T-piece clockwise', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const rotated = tryRotate(board, piece, 1);
      expect(rotated).not.toBeNull();
      expect(rotated!.rotation).toBe(1);
    });

    it('rotates a T-piece counter-clockwise', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const rotated = tryRotate(board, piece, -1);
      expect(rotated).not.toBeNull();
      expect(rotated!.rotation).toBe(3);
    });

    it('applies wall kicks when rotation is blocked', () => {
      const board = createEmptyBoard();
      const piece = createPiece('I');
      // Push I-piece against left wall
      piece.position.x = -2;
      const rotated = tryRotate(board, piece, 1);
      expect(rotated).not.toBeNull();
    });

    it('returns null when no valid rotation exists', () => {
      const board = createEmptyBoard();
      // Fill the board so piece can't rotate
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 4; c++) {
          if (r < BOARD_HEIGHT && c < BOARD_WIDTH) board[r][c] = 'O';
        }
      }
      const piece = createPiece('T');
      piece.position = { x: 0, y: 0 };
      const rotated = tryRotate(board, piece, 1);
      expect(rotated).toBeNull();
    });
  });

  describe('getGhostPosition', () => {
    it('finds the landing position for a falling piece', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const ghost = getGhostPosition(board, piece);
      expect(ghost.y).toBeGreaterThan(piece.position.y);
    });

    it('stops at the bottom of the board', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      piece.position.y = BOARD_HEIGHT - 3;
      const ghost = getGhostPosition(board, piece);
      expect(ghost.y).toBe(BOARD_HEIGHT - 2);
    });
  });

  describe('lockPiece', () => {
    it('merges piece cells into the board', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const newBoard = lockPiece(board, piece);
      const shape = piece.shape;
      for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[r].length; c++) {
          if (shape[r][c]) {
            const x = piece.position.x + c;
            const y = piece.position.y + r;
            if (y >= 0) {
              expect(newBoard[y][x]).toBe('T');
            }
          }
        }
      }
    });
  });

  describe('clearLines', () => {
    it('clears a full line and adds empty line at top', () => {
      const board = createEmptyBoard();
      // Fill row 15 completely
      for (let c = 0; c < BOARD_WIDTH; c++) {
        board[15][c] = 'O';
      }
      const { board: newBoard, linesCleared } = clearLines(board);
      expect(linesCleared).toBe(1);
      expect(newBoard[0].every((cell) => cell === null)).toBe(true);
      expect(newBoard[newBoard.length - 1].every((cell) => cell === null)).toBe(true);
    });

    it('clears multiple full lines', () => {
      const board = createEmptyBoard();
      for (let c = 0; c < BOARD_WIDTH; c++) {
        board[18][c] = 'O';
        board[19][c] = 'O';
      }
      const { linesCleared } = clearLines(board);
      expect(linesCleared).toBe(2);
    });

    it('returns 0 when no lines are full', () => {
      const board = createEmptyBoard();
      board[19][0] = 'O';
      const { linesCleared } = clearLines(board);
      expect(linesCleared).toBe(0);
    });
  });

  describe('calculateScore', () => {
    it('gives 40 * level for 1 line', () => {
      const { score } = calculateScore(1, 5, false, false);
      expect(score).toBe(40 * 5);
    });

    it('gives 100 * level for 2 lines', () => {
      const { score } = calculateScore(2, 1, false, false);
      expect(score).toBe(100);
    });

    it('gives 300 * level for 3 lines', () => {
      const { score } = calculateScore(3, 2, false, false);
      expect(score).toBe(300 * 2);
    });

    it('gives 1200 * level for 4 lines', () => {
      const { score } = calculateScore(4, 1, false, false);
      expect(score).toBe(1200);
    });

    it('applies back-to-back bonus', () => {
      const { score } = calculateScore(4, 1, false, true);
      expect(score).toBe(Math.floor(1200 * 1.5));
    });

    it('returns 0 for 0 lines', () => {
      const { score } = calculateScore(0, 1, false, false);
      expect(score).toBe(0);
    });
  });

  describe('calculateLevel', () => {
    it('starts at starting level', () => {
      expect(calculateLevel(1, 0)).toBe(1);
      expect(calculateLevel(5, 0)).toBe(5);
    });

    it('increases level every 10 lines', () => {
      expect(calculateLevel(1, 10)).toBe(2);
      expect(calculateLevel(1, 20)).toBe(3);
      expect(calculateLevel(5, 15)).toBe(6);
    });
  });

  describe('getGravityMs', () => {
    it('returns faster gravity at higher levels', () => {
      expect(getGravityMs(1)).toBeGreaterThan(getGravityMs(5));
      expect(getGravityMs(5)).toBeGreaterThan(getGravityMs(10));
    });

    it('never returns less than ~16ms', () => {
      expect(getGravityMs(20)).toBeGreaterThanOrEqual(16);
    });
  });

  describe('PieceQueue', () => {
    let queue: PieceQueue;

    beforeEach(() => {
      queue = new PieceQueue();
    });

    it('returns a tetromino type', () => {
      const piece = queue.next();
      expect(['I', 'J', 'L', 'O', 'S', 'T', 'Z']).toContain(piece);
    });

    it('peeks without removing', () => {
      const first = queue.peek();
      const second = queue.next();
      expect(second).toBe(first);
    });

    it('contains all 7 pieces in first bag', () => {
      const seen = new Set<TetrominoType>();
      for (let i = 0; i < 7; i++) {
        seen.add(queue.next());
      }
      expect(seen.size).toBe(7);
    });

    it('does not repeat within a single bag', () => {
      const first = queue.next();
      const second = queue.next();
      expect(first).not.toBe(second);
    });
  });

  describe('isGameOver', () => {
    it('returns false for valid spawn', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      expect(isGameOver(board, piece)).toBe(false);
    });

    it('returns true when spawn is blocked', () => {
      const board = createEmptyBoard();
      // Fill spawn area
      for (let c = 0; c < BOARD_WIDTH; c++) {
        board[0][c] = 'O';
      }
      const piece = createPiece('T');
      expect(isGameOver(board, piece)).toBe(true);
    });
  });

  describe('tryHold', () => {
    it('swaps current with hold when hold exists', () => {
      const queue = new PieceQueue();
      const current: TetrominoType = 'T';
      const hold: TetrominoType = 'I';
      const { newCurrent, newHold, fromQueue } = tryHold(current, hold, queue);
      expect(newCurrent).toBe('I');
      expect(newHold).toBe('T');
      expect(fromQueue).toBe(false);
    });

    it('draws from queue when hold is empty', () => {
      const queue = new PieceQueue();
      const current: TetrominoType = 'T';
      const { newCurrent, newHold, fromQueue } = tryHold(current, null, queue);
      expect(newHold).toBe('T');
      expect(fromQueue).toBe(true);
      expect(['I', 'J', 'L', 'O', 'S', 'T', 'Z']).toContain(newCurrent);
    });
  });

  describe('mergeBoardWithPiece', () => {
    it('renders piece on empty board', () => {
      const board = createEmptyBoard();
      const piece = createPiece('O');
      const merged = mergeBoardWithPiece(board, piece);
      const shape = piece.shape;
      for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[r].length; c++) {
          if (shape[r][c]) {
            const x = piece.position.x + c;
            const y = piece.position.y + r;
            if (y >= 0) {
              expect(merged[y][x]).toBe('O');
            }
          }
        }
      }
    });
  });

  describe('getBoardWithGhost', () => {
    it('renders ghost below piece', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const ghostBoard = getBoardWithGhost(board, piece);
      const ghostY = getGhostPosition(board, piece).y;
      // Ghost should be rendered as 'ghost' cells
      const shape = piece.shape;
      let ghostFound = false;
      for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[r].length; c++) {
          if (shape[r][c]) {
            const x = piece.position.x + c;
            const y = ghostY + r;
            if (y >= 0 && y < BOARD_HEIGHT && x >= 0 && x < BOARD_WIDTH) {
              if (ghostBoard[y][x] === ('ghost' as typeof ghostBoard[0][0])) ghostFound = true;
            }
          }
        }
      }
      expect(ghostFound).toBe(true);
    });
  });

  describe('hardDrop', () => {
    it('drops piece to ghost position', () => {
      const board = createEmptyBoard();
      const piece = createPiece('T');
      const { piece: dropped, score } = hardDrop(board, piece);
      expect(dropped.position.y).toBe(getGhostPosition(board, piece).y);
      expect(score).toBeGreaterThan(0);
    });
  });

  describe('createInitialState', () => {
    it('creates menu state with all defaults', () => {
      const state = createInitialState();
      expect(state.mode).toBe('menu');
      expect(state.board).toHaveLength(BOARD_HEIGHT);
      expect(state.currentPiece).not.toBeNull();
      expect(state.score).toBe(0);
      expect(state.level).toBe(state.settings.startingLevel);
    });
  });
});
