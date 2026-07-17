import { Square, PieceSymbol, Color } from 'chess.js';

export type PlayerColor = 'w' | 'b';

export type ChessPieceType = PieceSymbol;

export interface CapturedPieces {
  p: number; // Pawn
  n: number; // Knight
  b: number; // Bishop
  r: number; // Rook
  q: number; // Queen
  k: number; // King
}

export interface PromotionState {
  from: Square;
  to: Square;
}

export type GameStatus = 
  | 'active'
  | 'check'
  | 'checkmate'
  | 'stalemate'
  | 'draw_insufficient_material'
  | 'draw_threefold_repetition'
  | 'draw_fifty_moves'
  | 'draw'
  | 'white_timeout'
  | 'black_timeout';

export type ChessTheme = 'emerald' | 'ocean' | 'neon' | 'wood';

export interface MoveHistoryEntry {
  color: Color;
  from: Square;
  to: Square;
  piece: ChessPieceType;
  captured?: ChessPieceType;
  promotion?: ChessPieceType;
  san: string; // Standard Algebraic Notation (e.g. "e4", "Nxf3+")
  lan: string; // Long Algebraic Notation (e.g. "e2e4")
  afterFen: string;
}

