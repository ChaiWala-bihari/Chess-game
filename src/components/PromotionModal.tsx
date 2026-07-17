import React from 'react';
import { PromotionState } from '../types/chess';
import ChessPiece from './ChessPiece';

interface PromotionModalProps {
  promotionState: PromotionState | null;
  turn: 'w' | 'b';
  onPromote: (piece: 'q' | 'r' | 'b' | 'n') => void;
  onCancel: () => void;
}

export const PromotionModal: React.FC<PromotionModalProps> = ({
  promotionState,
  turn,
  onPromote,
  onCancel,
}) => {
  if (!promotionState) return null;

  // Options for promotion
  const promotionOptions: { type: 'q' | 'r' | 'b' | 'n'; label: string }[] = [
    { type: 'q', label: 'Queen' },
    { type: 'r', label: 'Rook' },
    { type: 'b', label: 'Bishop' },
    { type: 'n', label: 'Knight' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md transition-opacity duration-300 animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-6 max-w-sm w-full mx-4 shadow-2xl text-center transform scale-100 transition-all">
        <h3 className="text-lg font-bold text-slate-100 mb-2">Pawn Promotion</h3>
        <p className="text-sm text-slate-400 mb-6">
          Choose which piece to promote your pawn to:
        </p>

        {/* Selection Options */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {promotionOptions.map((opt) => (
            <button
              key={opt.type}
              onClick={() => onPromote(opt.type)}
              className="flex flex-col items-center justify-center p-3 rounded-xl bg-slate-800 border border-slate-700 hover:border-amber-500/80 hover:bg-slate-700/50 transition-all duration-200 group active:scale-95"
            >
              <div className="w-12 h-12 mb-2 transition-transform duration-200 group-hover:scale-110">
                <ChessPiece type={opt.type} color={turn} />
              </div>
              <span className="text-xs font-semibold text-slate-300 group-hover:text-amber-400">
                {opt.label}
              </span>
            </button>
          ))}
        </div>

        {/* Cancel Button */}
        <button
          onClick={onCancel}
          className="w-full py-2.5 rounded-xl border border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 text-sm font-medium transition-all"
        >
          Cancel Move
        </button>
      </div>
    </div>
  );
};
export default PromotionModal;
