import React, { useEffect, useRef } from 'react';
import { MoveHistoryEntry } from '../types/chess';
import { ScrollText } from 'lucide-react';

interface GameHistoryProps {
  gameHistory: MoveHistoryEntry[];
}

export const GameHistory: React.FC<GameHistoryProps> = ({ gameHistory }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Group moves in pairs (White, Black)
  const movePairs: {
    number: number;
    white: MoveHistoryEntry;
    black?: MoveHistoryEntry;
  }[] = [];

  for (let i = 0; i < gameHistory.length; i += 2) {
    movePairs.push({
      number: Math.floor(i / 2) + 1,
      white: gameHistory[i],
      black: gameHistory[i + 1],
    });
  }

  // Reverse move pairs so the most recent moves are at the top
  const reversedMovePairs = [...movePairs].reverse();

  // Smooth scroll container to top whenever history updates
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [gameHistory.length]);

  return (
    <div className="flex flex-col h-full bg-slate-900/60 border border-slate-700/40 rounded-xl overflow-hidden backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center gap-2 bg-slate-800/80 px-4 py-3 border-b border-slate-700/50 flex-shrink-0">
        <ScrollText className="w-4 h-4 text-emerald-400" />
        <h3 className="text-sm font-semibold text-slate-200">Move History</h3>
        <span className="text-xs bg-slate-700 text-slate-300 px-2 py-0.5 rounded-full ml-auto">
          {gameHistory.length} ply
        </span>
      </div>

      {/* List Container */}
      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto px-2 py-2 max-h-[300px] lg:max-h-none scrollbar-thin scrollbar-track-transparent scrollbar-thumb-slate-700"
      >
        {reversedMovePairs.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 text-slate-500 text-xs italic">
            <span>No moves played yet</span>
            <span>Game is waiting for White's move</span>
          </div>
        ) : (
          <div className="grid grid-cols-12 gap-y-1 text-sm font-medium">
            {reversedMovePairs.map((pair) => {
              const isWhiteLast = gameHistory.length - 1 === (pair.number - 1) * 2;
              const isBlackLast = gameHistory.length - 1 === (pair.number - 1) * 2 + 1;

              return (
                <React.Fragment key={pair.number}>
                  {/* Move Number */}
                  <div className="col-span-2 text-slate-500 text-center py-1 bg-slate-800/20 border-r border-slate-800/50">
                    {pair.number}.
                  </div>
                  
                  {/* White Move */}
                  <div 
                    className={`col-span-5 px-3 py-1 text-slate-200 rounded transition-all duration-150 ${
                      isWhiteLast 
                        ? 'bg-amber-500/20 border-l-2 border-amber-500 text-amber-300 font-bold' 
                        : 'hover:bg-slate-800/50'
                    }`}
                  >
                    {pair.white.san}
                  </div>

                  {/* Black Move */}
                  <div 
                    className={`col-span-5 px-3 py-1 text-slate-200 rounded transition-all duration-150 ${
                      isBlackLast 
                        ? 'bg-amber-500/20 border-l-2 border-amber-500 text-amber-300 font-bold' 
                        : pair.black 
                          ? 'hover:bg-slate-800/50' 
                          : ''
                    }`}
                  >
                    {pair.black ? pair.black.san : <span className="opacity-0">-</span>}
                  </div>
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default GameHistory;
