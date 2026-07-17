import React from 'react';
import { GameStatus } from '../types/chess';
import { Trophy, RefreshCw, AlertTriangle, Clock } from 'lucide-react';

interface GameOverModalProps {
  status: GameStatus;
  turn: 'w' | 'b';
  moveCount: number;
  onRestart: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  status,
  turn,
  moveCount,
  onRestart,
}) => {
  // If game is active or in standard check, do not show the game over overlay
  if (status === 'active' || status === 'check') return null;

  const isCheckmate = status === 'checkmate';
  const isStalemate = status === 'stalemate';
  const isDraw = status.startsWith('draw');
  const isTimeout = status === 'white_timeout' || status === 'black_timeout';

  // Determine winner name
  let winner = '';
  let winnerColorClass = '';
  if (isCheckmate) {
    winner = turn === 'w' ? 'Black' : 'White';
    winnerColorClass = turn === 'w' ? 'text-slate-400' : 'text-amber-400';
  } else if (status === 'white_timeout') {
    winner = 'Black';
    winnerColorClass = 'text-slate-400';
  } else if (status === 'black_timeout') {
    winner = 'White';
    winnerColorClass = 'text-amber-400';
  }

  let title = 'Game Over';
  let description = '';
  let icon = <Trophy className="w-16 h-16 text-yellow-500 animate-bounce" />;

  if (isCheckmate) {
    title = 'Checkmate!';
    description = `${winner} wins after ${Math.ceil(moveCount / 2)} full moves!`;
  } else if (isTimeout) {
    title = 'Time Out!';
    description = `${winner} wins on time! ${status === 'white_timeout' ? 'White' : 'Black'} ran out of time.`;
    icon = <Clock className="w-16 h-16 text-red-500 animate-pulse" />;
  } else if (isStalemate) {
    title = 'Stalemate!';
    description = 'The game ends in a draw because the active player has no legal moves and is not in check.';
    icon = <AlertTriangle className="w-16 h-16 text-sky-400" />;
  } else if (isDraw) {
    title = 'Draw!';
    if (status === 'draw_insufficient_material') {
      description = 'Draw by insufficient mating material. Neither player can force a checkmate.';
    } else if (status === 'draw_threefold_repetition') {
      description = 'Draw by threefold repetition. The exact same board position has occurred three times.';
    } else if (status === 'draw_fifty_moves') {
      description = 'Draw by the fifty-move rule. No pawns have moved and no pieces have been captured in the last 50 moves.';
    } else {
      description = 'The game ends in a draw.';
    }
    icon = <AlertTriangle className="w-16 h-16 text-slate-400" />;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md transition-opacity duration-300 animate-fade-in">
      <div className="bg-slate-900 border border-slate-700/80 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl text-center transform scale-100 transition-all flex flex-col items-center">
        {/* Animated Trophy or Warning Icon */}
        <div className="mb-6">{icon}</div>

        <h2 className="text-3xl font-extrabold text-slate-100 mb-2 leading-tight">
          {title}
        </h2>
        
        {(isCheckmate || isTimeout) && (
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Victory for <span className={winnerColorClass}>{winner}</span>
          </p>
        )}

        <p className="text-sm text-slate-400 mb-8 leading-relaxed max-w-sm">
          {description}
        </p>

        {/* Action Button */}
        <button
          onClick={onRestart}
          className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-lg shadow-amber-500/25 hover:shadow-amber-400/35 transition-all duration-200 active:scale-95 cursor-pointer"
        >
          <RefreshCw className="w-4 h-4" />
          Play Again
        </button>
      </div>
    </div>
  );
};

export default GameOverModal;
