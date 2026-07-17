'use client';

import React, { useEffect } from 'react';
import { useChessGame } from '../hooks/useChessGame';
import Chessboard from '../components/Chessboard';
import Dashboard from '../components/Dashboard';
import GameHistory from '../components/GameHistory';
import PromotionModal from '../components/PromotionModal';
import GameOverModal from '../components/GameOverModal';
import { Crown, HelpCircle } from 'lucide-react';
import { calculateMaterialDifference } from '../utils/chessHelpers';

export default function Home() {
  const {
    board,
    turn,
    fen,
    selectedSquare,
    validMoves,
    lastMove,
    gameStatus,
    whiteCaptured,
    blackCaptured,
    gameHistory,
    boardOrientation,
    promotionState,
    handleSquareClick,
    handlePromote,
    handleUndo,
    handleRestart,
    handleFlipBoard,
    cancelPromotion,
    inCheck,

    // Extra hooks & states
    soundEnabled,
    setSoundEnabled,
    boardTheme,
    setBoardTheme,
    showThreatMap,
    setShowThreatMap,
    timeLimit,
    setTimeLimit,
    whiteTime,
    blackTime,
    isTimerPaused,
    setIsTimerPaused,
    threatenedSquares,
  } = useChessGame();

  // Keyboard Shortcuts Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') return;

      switch (e.key.toLowerCase()) {
        case 'arrowleft':
          handleUndo();
          break;
        case 'f':
          handleFlipBoard();
          break;
        case 'r':
          handleRestart();
          break;
        case 's':
          setSoundEnabled((prev) => !prev);
          break;
        case 'c':
          setShowThreatMap((prev) => !prev);
          break;
        case 'p':
          if (timeLimit > 0) {
            setIsTimerPaused((prev) => !prev);
          }
          break;
        case ' ': // Space bar for play/pause
          if (timeLimit > 0) {
            e.preventDefault(); // Prevent scrolling page
            setIsTimerPaused((prev) => !prev);
          }
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleUndo, handleFlipBoard, handleRestart, setSoundEnabled, setShowThreatMap, setIsTimerPaused, timeLimit]);

  // Calculate material difference
  const { whiteScore, blackScore } = calculateMaterialDifference(whiteCaptured, blackCaptured);
  const diff = whiteScore - blackScore;
  const maxVal = 15;
  const clampedDiff = Math.max(-maxVal, Math.min(maxVal, diff));
  const barHeightPercentage = ((clampedDiff + maxVal) / (2 * maxVal)) * 100;

  return (
    <div className="relative h-screen bg-[#0b0f19] text-slate-100 flex flex-col overflow-hidden font-sans select-none">
      
      {/* Visual Background Aesthetics: Modern glowing colorful ambient blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] aspect-square rounded-full bg-emerald-500/10 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] aspect-square rounded-full bg-amber-500/10 blur-[120px] pointer-events-none z-0" />

      {/* Main Header */}
      <header className="relative w-full border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md z-10 flex-shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-gradient-to-tr from-amber-500 to-emerald-500 p-2 rounded-xl shadow-lg shadow-emerald-500/10">
              <Crown className="w-5 h-5 text-slate-950 stroke-[2.5]" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold tracking-tight bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400 bg-clip-text text-transparent">
                NEOCHESS
              </h1>
              <p className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase leading-none mt-0.5">
                Local PvP Arena
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-lg">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Local PvP Match</span>
          </div>
        </div>
      </header>

      {/* Game Content Container - single page height on desktop */}
      <main className="relative flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col lg:flex-row gap-6 items-center lg:items-stretch justify-center overflow-y-auto lg:overflow-hidden z-10 min-h-0">
        
        {/* Chessboard Column with evaluation bar */}
        <div className="flex-1 flex flex-col items-center justify-center min-h-0">
          <div className="flex items-stretch gap-4 w-full h-[90vw] sm:h-[75vh] max-h-[720px] justify-center">
            
            {/* evaluation/material advantage bar */}
            <div className="relative w-3.5 h-full bg-slate-950 border border-slate-800 rounded-full overflow-hidden shadow-inner flex flex-col justify-end flex-shrink-0">
              <div 
                className="w-full bg-slate-200 transition-all duration-500 ease-out" 
                style={{ height: `${barHeightPercentage}%` }}
              />
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-500/40 pointer-events-none" />
              {diff !== 0 && (
                <span 
                  className={`absolute left-5 px-1.5 py-0.5 rounded text-[9px] font-bold z-20 shadow-sm ${
                    diff > 0 ? 'bg-slate-200 text-slate-900' : 'bg-slate-900 text-slate-100'
                  }`}
                  style={{ 
                    top: diff > 0 ? 'auto' : '8%',
                    bottom: diff > 0 ? '8%' : 'auto',
                  }}
                >
                  {diff > 0 ? `+${diff}` : diff}
                </span>
              )}
            </div>

            <Chessboard
              board={board}
              turn={turn}
              selectedSquare={selectedSquare}
              validMoves={validMoves}
              lastMove={lastMove}
              boardOrientation={boardOrientation}
              inCheck={inCheck}
              handleSquareClick={handleSquareClick}
              boardTheme={boardTheme}
              threatenedSquares={threatenedSquares}
            />
          </div>

          <div className="flex items-center gap-2 mt-3.5 text-[10px] text-slate-500 max-w-[500px] text-center px-4 leading-relaxed flex-shrink-0">
            <HelpCircle className="w-3.5 h-3.5 flex-shrink-0 text-slate-400" />
            <span>
              Select piece to see legal moves. Toggle attack heatmaps and select beautiful board themes on the dashboard. Use keyboard shortcuts for rapid games.
            </span>
          </div>
        </div>

        {/* Dashboard & History Sidebar Column - bounded viewport height on desktop */}
        <div className="w-full lg:w-[400px] flex flex-col gap-4 h-full min-h-0 flex-shrink-0">
          <Dashboard
            turn={turn}
            gameStatus={gameStatus}
            whiteCaptured={whiteCaptured}
            blackCaptured={blackCaptured}
            boardOrientation={boardOrientation}
            onUndo={handleUndo}
            onRestart={handleRestart}
            onFlipBoard={handleFlipBoard}
            inCheck={inCheck}
            
            // New Dashboard props
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            boardTheme={boardTheme}
            setBoardTheme={setBoardTheme}
            showThreatMap={showThreatMap}
            setShowThreatMap={setShowThreatMap}
            timeLimit={timeLimit}
            setTimeLimit={setTimeLimit}
            whiteTime={whiteTime}
            blackTime={blackTime}
            isTimerPaused={isTimerPaused}
            setIsTimerPaused={setIsTimerPaused}
          />

          <div className="flex-1 min-h-[220px] lg:min-h-0 overflow-hidden">
            <GameHistory gameHistory={gameHistory} />
          </div>
        </div>
      </main>

      {/* Promotion Dialog Modal Overlay */}
      <PromotionModal
        promotionState={promotionState}
        turn={turn}
        onPromote={handlePromote}
        onCancel={cancelPromotion}
      />

      {/* Game Over Modal Overlay */}
      <GameOverModal
        status={gameStatus}
        turn={turn}
        moveCount={gameHistory.length}
        onRestart={handleRestart}
      />

    </div>
  );
}
