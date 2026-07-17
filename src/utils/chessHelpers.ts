import { ChessPieceType, CapturedPieces } from '../types/chess';

// Piece value mapping standard in Chess
export const PIECE_VALUES: Record<ChessPieceType, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0, // King has no numerical material value in standard scoring
};

/**
 * Returns whether a square is light or dark.
 * Chess standard: a1 (row 7, col 0) is dark, a8 (row 0, col 0) is light.
 */
export function getSquareColor(row: number, col: number): 'light' | 'dark' {
  return (row + col) % 2 === 0 ? 'light' : 'dark';
}

/**
 * Given a piece type, return its material points.
 */
export function getPieceValue(type: ChessPieceType): number {
  return PIECE_VALUES[type] || 0;
}

/**
 * Calculate the total value of captured pieces and the relative advantage.
 */
export function calculateMaterialDifference(
  whiteCaptured: CapturedPieces,
  blackCaptured: CapturedPieces
) {
  let whiteScore = 0; // Value of White's captured pieces (which are Black pieces)
  let blackScore = 0; // Value of Black's captured pieces (which are White pieces)

  (Object.keys(whiteCaptured) as ChessPieceType[]).forEach((type) => {
    whiteScore += whiteCaptured[type] * getPieceValue(type);
  });

  (Object.keys(blackCaptured) as ChessPieceType[]).forEach((type) => {
    blackScore += blackCaptured[type] * getPieceValue(type);
  });

  const whiteAdvantage = Math.max(0, whiteScore - blackScore);
  const blackAdvantage = Math.max(0, blackScore - whiteScore);

  return {
    whiteScore,
    blackScore,
    whiteAdvantage,
    blackAdvantage,
  };
}

/**
 * Map coordinates to algebraic notation.
 */
export const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'] as const;
export const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'] as const;
export type FileSymbol = typeof FILES[number];
export type RankSymbol = typeof RANKS[number];
