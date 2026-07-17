import React from 'react';
import { Square, PieceSymbol } from 'chess.js';
import ChessPiece from './ChessPiece';
import { getSquareColor, FILES, RANKS } from '../utils/chessHelpers';
import { ChessTheme } from '../types/chess';

interface ChessboardProps {
  board: ({ type: PieceSymbol; color: 'w' | 'b' } | null)[][];
  turn: 'w' | 'b';
  selectedSquare: Square | null;
  validMoves: Square[];
  lastMove: { from: Square; to: Square } | null;
  boardOrientation: 'white' | 'black';
  inCheck: boolean;
  handleSquareClick: (square: Square) => void;
  boardTheme: ChessTheme;
  threatenedSquares: Square[];
}

const THEME_COLORS: Record<ChessTheme, { light: string; dark: string; lightText: string; darkText: string }> = {
  emerald: {
    light: 'bg-[#ebecd0]',
    dark: 'bg-[#779556]',
    lightText: 'text-[#779556]',
    darkText: 'text-[#ebecd0]',
  },
  ocean: {
    light: 'bg-[#d9e2ec]',
    dark: 'bg-[#486581]',
    lightText: 'text-[#486581]',
    darkText: 'text-[#d9e2ec]',
  },
  neon: {
    light: 'bg-[#1e1b4b]', // Dark indigo
    dark: 'bg-[#6366f1]',  // Electric Indigo
    lightText: 'text-[#6366f1]',
    darkText: 'text-[#1e1b4b]',
  },
  wood: {
    light: 'bg-[#f0d9b5]',
    dark: 'bg-[#b58863]',
    lightText: 'text-[#b58863]',
    darkText: 'text-[#f0d9b5]',
  },
};

export const Chessboard: React.FC<ChessboardProps> = ({
  board,
  turn,
  selectedSquare,
  validMoves,
  lastMove,
  boardOrientation,
  inCheck,
  handleSquareClick,
  boardTheme,
  threatenedSquares,
}) => {
  // Generate row and column sequences depending on board orientation
  const rowIndices = boardOrientation === 'white' ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];
  const colIndices = boardOrientation === 'white' ? [0, 1, 2, 3, 4, 5, 6, 7] : [7, 6, 5, 4, 3, 2, 1, 0];

  const themeColors = THEME_COLORS[boardTheme];

  return (
    <div className="relative w-full aspect-square max-w-[720px] bg-slate-900/80 rounded-2xl shadow-2xl p-3 sm:p-4 border border-slate-700/50 backdrop-blur-md transition-all duration-300">
      <div className="grid grid-cols-8 grid-rows-8 w-full h-full rounded-xl overflow-hidden border-2 border-slate-800 shadow-inner">
        {rowIndices.map((r, rowIndex) => {
          return colIndices.map((c, colIndex) => {
            const squareData = board[r][c];
            const file = FILES[c];
            const rank = RANKS[r];
            const squareName = `${file}${rank}` as Square;
            
            const isLightSquare = getSquareColor(r, c) === 'light';
            
            // Determine background colors
            const squareClass = isLightSquare ? themeColors.light : themeColors.dark;
            const textClass = isLightSquare ? themeColors.lightText : themeColors.darkText;

            // Highlighting states
            const isSelected = selectedSquare === squareName;
            const isLastMoveSrc = lastMove?.from === squareName;
            const isLastMoveDst = lastMove?.to === squareName;
            const isValidDest = validMoves.includes(squareName);
            const isKingInCheck = inCheck && squareData?.type === 'k' && squareData?.color === turn;
            const isThreatened = threatenedSquares.includes(squareName);

            return (
              <div
                key={squareName}
                className={`relative flex items-center justify-center w-full h-full cursor-pointer select-none transition-all duration-150 ${squareClass}`}
                onClick={() => handleSquareClick(squareName)}
              >
                {/* Last move highlight layer */}
                {(isLastMoveSrc || isLastMoveDst) && (
                  <div className="absolute inset-0 bg-amber-400/30 mix-blend-multiply" />
                )}

                {/* Selection highlight layer */}
                {isSelected && (
                  <div className="absolute inset-0 bg-yellow-400/45 mix-blend-multiply ring-2 ring-inset ring-amber-500" />
                )}

                {/* Check alert for active king */}
                {isKingInCheck && (
                  <div className="absolute inset-0 bg-red-500/40 animate-pulse border-4 border-red-600/80 rounded-sm" />
                )}

                {/* Opponent Threat highlight */}
                {isThreatened && (
                  <div className="absolute inset-0 bg-red-500/15 pointer-events-none mix-blend-multiply border border-red-500/25" />
                )}

                {/* Chess piece */}
                {squareData && (
                  <div className="w-[85%] h-[85%] z-10 flex items-center justify-center">
                    <ChessPiece type={squareData.type} color={squareData.color} />
                  </div>
                )}

                {/* Valid Move Indicators */}
                {isValidDest && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                    {squareData ? (
                      // Capture ring: target contains a piece
                      <div className="w-[85%] h-[85%] rounded-full border-4 border-black/20" />
                    ) : (
                      // Standard destination dot
                      <div className="w-[28%] h-[28%] rounded-full bg-black/20" />
                    )}
                  </div>
                )}

                {/* File Coordinates (a-h) - Bottom row of the board display */}
                {colIndex === 7 && (
                  <span className={`absolute bottom-1 right-1 text-[10px] font-bold ${textClass} opacity-80 leading-none select-none`}>
                    {rank}
                  </span>
                )}

                {/* Rank Coordinates (1-8) - Leftmost column of the board display */}
                {rowIndex === 7 && (
                  <span className={`absolute bottom-1 left-1 text-[10px] font-bold ${textClass} opacity-80 leading-none select-none`}>
                    {file}
                  </span>
                )}
              </div>
            );
          });
        })}
      </div>
    </div>
  );
};
export default Chessboard;
