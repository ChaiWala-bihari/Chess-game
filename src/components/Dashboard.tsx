import React from 'react';
import { CapturedPieces as CapturedPiecesType, ChessTheme } from '../types/chess';
import CapturedPieces from './CapturedPieces';
import { calculateMaterialDifference } from '../utils/chessHelpers';
import { 
  RotateCcw, 
  RotateCw, 
  Play, 
  ShieldAlert, 
  User,
  Volume2, 
  VolumeX, 
  Eye, 
  EyeOff, 
  Pause, 
  Clock,
  Sparkles,
  Keyboard
} from 'lucide-react';

interface DashboardProps {
  turn: 'w' | 'b';
  gameStatus: string;
  whiteCaptured: CapturedPiecesType;
  blackCaptured: CapturedPiecesType;
  boardOrientation: 'white' | 'black';
  onUndo: () => void;
  onRestart: () => void;
  onFlipBoard: () => void;
  inCheck: boolean;

  // Aesthetic and productivity hooks
  soundEnabled: boolean;
  setSoundEnabled: (val: boolean) => void;
  boardTheme: ChessTheme;
  setBoardTheme: (theme: ChessTheme) => void;
  showThreatMap: boolean;
  setShowThreatMap: (val: boolean) => void;
  timeLimit: number;
  setTimeLimit: (limit: number) => void;
  whiteTime: number;
  blackTime: number;
  isTimerPaused: boolean;
  setIsTimerPaused: (val: boolean) => void;
}

const TIME_PRESETS = [
  { label: '∞', value: 0 },
  { label: '1m', value: 60 },
  { label: '3m', value: 180 },
  { label: '5m', value: 300 },
  { label: '10m', value: 600 },
  { label: '30m', value: 1800 },
];

const THEMES_LIST = [
  { id: 'emerald' as const, label: 'Emerald', light: '#ebecd0', dark: '#779556' },
  { id: 'ocean' as const, label: 'Ocean', light: '#d9e2ec', dark: '#486581' },
  { id: 'neon' as const, label: 'Cyber', light: '#6366f1', dark: '#1e1b4b' },
  { id: 'wood' as const, label: 'Wood', light: '#f0d9b5', dark: '#b58863' },
];

export const Dashboard: React.FC<DashboardProps> = ({
  turn,
  gameStatus,
  whiteCaptured,
  blackCaptured,
  boardOrientation,
  onUndo,
  onRestart,
  onFlipBoard,
  inCheck,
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
}) => {
  // Calculate advantages
  const { whiteAdvantage, blackAdvantage } = calculateMaterialDifference(
    whiteCaptured,
    blackCaptured
  );

  const isWhiteTurn = turn === 'w';

  // Format status message
  let statusText = isWhiteTurn ? "White's Turn" : "Black's Turn";
  let statusBg = isWhiteTurn ? 'bg-slate-200 text-slate-800' : 'bg-slate-800 text-slate-200 border border-slate-700';

  if (gameStatus === 'checkmate') {
    statusText = `Checkmate! ${turn === 'w' ? 'Black' : 'White'} Wins`;
    statusBg = 'bg-red-500 text-white animate-pulse';
  } else if (gameStatus === 'stalemate') {
    statusText = 'Draw (Stalemate)';
    statusBg = 'bg-sky-500 text-white';
  } else if (gameStatus.startsWith('draw')) {
    statusText = 'Draw';
    statusBg = 'bg-slate-500 text-white';
  } else if (gameStatus === 'white_timeout') {
    statusText = 'Time Forfeit! Black Wins';
    statusBg = 'bg-red-500 text-white animate-pulse';
  } else if (gameStatus === 'black_timeout') {
    statusText = 'Time Forfeit! White Wins';
    statusBg = 'bg-red-500 text-white animate-pulse';
  } else if (inCheck) {
    statusText = 'Check!';
    statusBg = 'bg-red-500/20 text-red-400 border border-red-500/30 animate-pulse';
  } else if (timeLimit > 0 && isTimerPaused) {
    statusText = 'Game Paused';
    statusBg = 'bg-amber-500/20 text-amber-400 border border-amber-500/30';
  }

  // Format countdown text (shows tenths under 20 seconds)
  const formatClock = (seconds: number) => {
    if (seconds <= 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    
    if (seconds < 20) {
      const tenths = Math.floor((seconds % 1) * 10);
      return `${mins}:${secs.toString().padStart(2, '0')}.${tenths}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Determine top/bottom players based on orientation
  const topPlayerTime = boardOrientation === 'white' ? blackTime : whiteTime;
  const bottomPlayerTime = boardOrientation === 'white' ? whiteTime : blackTime;

  const player1 = {
    name: 'White Player',
    color: 'w' as const,
    captured: whiteCaptured,
    advantage: whiteAdvantage,
    active: isWhiteTurn && gameStatus === 'active' && (!isTimerPaused || timeLimit === 0),
    time: whiteTime,
  };

  const player2 = {
    name: 'Black Player',
    color: 'b' as const,
    captured: blackCaptured,
    advantage: blackAdvantage,
    active: !isWhiteTurn && gameStatus === 'active' && (!isTimerPaused || timeLimit === 0),
    time: blackTime,
  };

  const topPlayer = boardOrientation === 'white' ? player2 : player1;
  const bottomPlayer = boardOrientation === 'white' ? player1 : player2;

  return (
    <div className="flex flex-col gap-4 w-full bg-slate-900/60 border border-slate-700/40 rounded-xl p-4 backdrop-blur-md flex-shrink-0">
      
      {/* Turn Indicator Banner */}
      <div className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg font-bold text-xs text-center shadow-inner transition-all duration-300 ${statusBg}`}>
        {inCheck && gameStatus === 'active' && <ShieldAlert className="w-3.5 h-3.5 text-red-400 animate-bounce" />}
        {gameStatus === 'active' && !inCheck && (!isTimerPaused || timeLimit === 0) && <Play className="w-3 h-3 fill-current animate-pulse" />}
        {isTimerPaused && timeLimit > 0 && gameStatus === 'active' && <Pause className="w-3 h-3 text-amber-400" />}
        <span>{statusText}</span>
      </div>

      <div className="flex flex-col gap-2.5">
        {/* Top Player Card (Black by default) */}
        <div 
          className={`flex flex-col gap-1.5 p-3 rounded-lg border transition-all duration-300 ${
            topPlayer.active 
              ? 'bg-slate-800/80 border-amber-500/40 ring-1 ring-amber-500/20 shadow-md' 
              : 'bg-slate-800/25 border-slate-800/80'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-md ${topPlayer.color === 'w' ? 'bg-slate-200 text-slate-800' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}>
              <User className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[10px] font-semibold text-slate-400">Opponent</span>
              <h4 className="text-xs font-bold text-slate-200 leading-none mt-0.5">{topPlayer.name}</h4>
            </div>

            {/* Top Digital Clock */}
            {timeLimit > 0 && (
              <div 
                className={`ml-auto px-2 py-1 rounded-md text-xs font-mono font-bold tracking-tight border transition-all duration-150 ${
                  topPlayer.active
                    ? topPlayerTime < 20 
                      ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    : 'bg-slate-900/60 text-slate-500 border-transparent'
                }`}
              >
                {formatClock(topPlayerTime)}
              </div>
            )}
            
            {topPlayer.active && timeLimit === 0 && (
              <span className="ml-auto flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
            )}
          </div>
          <div className="pt-1.5 border-t border-slate-800/60">
            <CapturedPieces 
              captured={topPlayer.captured} 
              playerColor={topPlayer.color} 
              advantage={topPlayer.advantage} 
            />
          </div>
        </div>

        {/* Bottom Player Card (White by default) */}
        <div 
          className={`flex flex-col gap-1.5 p-3 rounded-lg border transition-all duration-300 ${
            bottomPlayer.active 
              ? 'bg-slate-800/80 border-amber-500/40 ring-1 ring-amber-500/20 shadow-md' 
              : 'bg-slate-800/25 border-slate-800/80'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-md ${bottomPlayer.color === 'w' ? 'bg-slate-200 text-slate-800' : 'bg-slate-950 text-slate-400 border border-slate-800'}`}>
              <User className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[10px] font-semibold text-slate-400">You</span>
              <h4 className="text-xs font-bold text-slate-200 leading-none mt-0.5">{bottomPlayer.name}</h4>
            </div>

            {/* Bottom Digital Clock */}
            {timeLimit > 0 && (
              <div 
                className={`ml-auto px-2 py-1 rounded-md text-xs font-mono font-bold tracking-tight border transition-all duration-150 ${
                  bottomPlayer.active
                    ? bottomPlayerTime < 20 
                      ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse'
                      : 'bg-amber-500/10 text-amber-400 border-amber-500/20'
                    : 'bg-slate-900/60 text-slate-500 border-transparent'
                }`}
              >
                {formatClock(bottomPlayerTime)}
              </div>
            )}
            
            {bottomPlayer.active && timeLimit === 0 && (
              <span className="ml-auto flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
            )}
          </div>
          <div className="pt-1.5 border-t border-slate-800/60">
            <CapturedPieces 
              captured={bottomPlayer.captured} 
              playerColor={bottomPlayer.color} 
              advantage={bottomPlayer.advantage} 
            />
          </div>
        </div>
      </div>

      {/* Control Panels: Time presets & Visual Themes */}
      <div className="grid grid-cols-2 gap-3 py-2 border-t border-slate-800/60 mt-1">
        {/* Time Preset Section */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-wider">
            <Clock className="w-3 h-3 text-slate-400" />
            Time Control
          </label>
          <div className="grid grid-cols-3 gap-1">
            {TIME_PRESETS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => setTimeLimit(preset.value)}
                className={`py-1 text-[10px] font-bold rounded transition-all cursor-pointer ${
                  timeLimit === preset.value
                    ? 'bg-amber-500 text-slate-950'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700/80'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        {/* Theme Circular Selectors */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-slate-400 flex items-center gap-1 uppercase tracking-wider">
            <Sparkles className="w-3 h-3 text-slate-400" />
            Board Theme
          </label>
          <div className="flex items-center gap-2 h-full py-0.5">
            {THEMES_LIST.map((t) => (
              <button
                key={t.id}
                onClick={() => setBoardTheme(t.id)}
                className={`group relative w-6 h-6 rounded-full overflow-hidden border-2 cursor-pointer transition-all flex items-center justify-center ${
                  boardTheme === t.id 
                    ? 'border-amber-400 scale-110 shadow-md shadow-amber-400/20' 
                    : 'border-slate-700 hover:border-slate-500 hover:scale-105'
                }`}
                title={t.label}
              >
                {/* Visual half-split of light and dark colors */}
                <div className="absolute inset-0 flex rotate-45">
                  <div className="w-1/2 h-full" style={{ backgroundColor: t.light }} />
                  <div className="w-1/2 h-full" style={{ backgroundColor: t.dark }} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feature Toggles (Sound, Threat, Pause) */}
      <div className="flex items-center justify-between gap-2 p-1.5 bg-slate-850 border border-slate-800/80 rounded-lg">
        {/* Toggle Sound */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`flex-1 py-1.5 px-2 rounded-md flex items-center justify-center gap-1.5 font-semibold text-[10px] transition-all cursor-pointer ${
            soundEnabled 
              ? 'bg-slate-700 text-slate-200 hover:bg-slate-650' 
              : 'bg-slate-900/40 text-slate-500 hover:text-slate-400'
          }`}
          title="Toggle Audio Feedback (S)"
        >
          {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-emerald-400" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>Audio</span>
        </button>

        {/* Toggle Threat Heatmap */}
        <button
          onClick={() => setShowThreatMap(!showThreatMap)}
          className={`flex-1 py-1.5 px-2 rounded-md flex items-center justify-center gap-1.5 font-semibold text-[10px] transition-all cursor-pointer ${
            showThreatMap 
              ? 'bg-slate-700 text-slate-200 hover:bg-slate-650 border border-red-500/20' 
              : 'bg-slate-900/40 text-slate-500 hover:text-slate-400'
          }`}
          title="Toggle Attack Heatmap (C)"
        >
          {showThreatMap ? <Eye className="w-3.5 h-3.5 text-red-400 animate-pulse" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>Threats</span>
        </button>

        {/* Pause Timer (Only visible when time limit > 0) */}
        {timeLimit > 0 && (
          <button
            onClick={() => setIsTimerPaused(!isTimerPaused)}
            className={`flex-1 py-1.5 px-2 rounded-md flex items-center justify-center gap-1.5 font-semibold text-[10px] transition-all cursor-pointer ${
              isTimerPaused 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' 
                : 'bg-slate-700 text-slate-200 hover:bg-slate-650'
            }`}
            title="Pause/Resume Clock (Space / P)"
          >
            {isTimerPaused ? <Play className="w-3.5 h-3.5 text-amber-400" /> : <Pause className="w-3.5 h-3.5" />}
            <span>{isTimerPaused ? 'Resume' : 'Pause'}</span>
          </button>
        )}
      </div>

      {/* Action Buttons Panel */}
      <div className="grid grid-cols-3 gap-2 border-t border-slate-800/60 pt-3">
        <button
          onClick={onUndo}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 font-semibold text-[10px] transition-all active:scale-95 group cursor-pointer"
          title="Undo Last Move (ArrowLeft)"
        >
          <RotateCcw className="w-3.5 h-3.5 text-amber-500 transition-transform group-hover:rotate-[-45deg]" />
          <span>Undo</span>
        </button>

        <button
          onClick={onFlipBoard}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 font-semibold text-[10px] transition-all active:scale-95 group cursor-pointer"
          title="Flip Board Perspective (F)"
        >
          <RotateCw className="w-3.5 h-3.5 text-emerald-400 transition-transform group-hover:rotate-[180deg]" />
          <span>Flip</span>
        </button>

        <button
          onClick={onRestart}
          className="flex flex-col items-center justify-center gap-1 py-2 rounded-lg bg-slate-850 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 font-semibold text-[10px] transition-all active:scale-95 group cursor-pointer"
          title="Restart Match (R)"
        >
          <RotateCcw className="w-3.5 h-3.5 text-red-400 transition-transform group-hover:scale-110" />
          <span>Reset</span>
        </button>
      </div>

      {/* Keyboard Shortcuts Cheatsheet */}
      <div className="hidden lg:flex items-center gap-2 text-[9px] text-slate-500 border-t border-slate-850 pt-2 px-1">
        <Keyboard className="w-3 h-3 text-slate-600 flex-shrink-0" />
        <span>Keys: <b className="text-slate-400">←</b> undo · <b className="text-slate-400">f</b> flip · <b className="text-slate-400">r</b> reset · <b className="text-slate-400">s</b> audio · <b className="text-slate-400">c</b> threat · <b className="text-slate-400">p</b> pause</span>
      </div>

    </div>
  );
};

export default Dashboard;
