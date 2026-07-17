import React from 'react';
import { CapturedPieces as CapturedPiecesType, ChessPieceType } from '../types/chess';
import ChessPiece from './ChessPiece';
import { getPieceValue } from '../utils/chessHelpers';

interface CapturedPiecesProps {
  captured: CapturedPiecesType;
  playerColor: 'w' | 'b'; // The color of the player who captured these pieces
  advantage: number; // Advantage score to display (e.g. +3)
}

export const CapturedPieces: React.FC<CapturedPiecesProps> = ({
  captured,
  playerColor,
  advantage,
}) => {
  // The captured pieces belong to the ENEMY of the playerColor
  const pieceColor = playerColor === 'w' ? 'b' : 'w';
  
  // Custom ordering for rendering captured pieces: Pawn, Knight, Bishop, Rook, Queen
  const pieceOrder: ChessPieceType[] = ['p', 'n', 'b', 'r', 'q'];

  // Total count of captured pieces
  const totalCount = Object.values(captured).reduce((a, b) => a + b, 0);

  if (totalCount === 0) {
    return <div className="h-8 flex items-center text-slate-500 text-xs italic">No captures yet</div>;
  }

  return (
    <div className="flex flex-wrap items-center gap-2 min-h-[32px] py-1">
      <div className="flex items-center -space-x-1">
        {pieceOrder.map((type) => {
          const count = captured[type] || 0;
          if (count === 0) return null;

          return (
            <div key={type} className="flex items-center relative">
              {/* Stack effect if count > 1 */}
              <div className="flex items-center -space-x-2">
                {Array.from({ length: Math.min(count, 3) }).map((_, idx) => (
                  <div
                    key={idx}
                    className="w-5 h-5 flex-shrink-0 transition-transform hover:translate-y-[-2px]"
                    style={{
                      transform: `translateX(${idx * 2}px)`,
                      zIndex: idx,
                    }}
                  >
                    <ChessPiece type={type} color={pieceColor} className="opacity-90" />
                  </div>
                ))}
              </div>
              
              {/* Show count multiplier if more than 1 captured */}
              {count > 1 && (
                <span 
                  className="text-[10px] font-bold bg-slate-800 text-slate-200 rounded-full px-1.5 py-0.2 ml-1 z-20 border border-slate-700 shadow-sm"
                  style={{ marginLeft: `${Math.min(count - 1, 2) * 4 + 4}px` }}
                >
                  x{count}
                </span>
              )}
            </div>
          );
        })}
      </div>

      {advantage > 0 && (
        <span className="text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded-full shadow-sm ml-2 animate-fade-in">
          +{advantage}
        </span>
      )}
    </div>
  );
};
export default CapturedPieces;
