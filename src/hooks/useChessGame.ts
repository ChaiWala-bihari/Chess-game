import { useState, useRef, useCallback, useEffect } from 'react';
import { Chess, Square, Color } from 'chess.js';
import { 
  GameStatus, 
  PromotionState, 
  CapturedPieces, 
  MoveHistoryEntry,
  ChessTheme
} from '../types/chess';
import { playChessSound } from '../utils/sound';
import { FILES, RANKS } from '../utils/chessHelpers';

export function useChessGame() {
  // We use a ref for the Chess instance to persist it across renders without resetting state.
  const chessRef = useRef<Chess>(new Chess());
  
  // React state variables to trigger re-renders and update UI.
  const [fen, setFen] = useState<string>(chessRef.current.fen());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [validMoves, setValidMoves] = useState<Square[]>([]);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [boardOrientation, setBoardOrientation] = useState<'white' | 'black'>('white');
  const [promotionState, setPromotionState] = useState<PromotionState | null>(null);
  const [gameHistory, setGameHistory] = useState<MoveHistoryEntry[]>([]);

  // Productivity & Aesthetics States
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [boardTheme, setBoardTheme] = useState<ChessTheme>('emerald');
  const [showThreatMap, setShowThreatMap] = useState<boolean>(false);
  const [timeLimit, setTimeLimit] = useState<number>(0); // 0 means unlimited
  const [whiteTime, setWhiteTime] = useState<number>(0);
  const [blackTime, setBlackTime] = useState<number>(0);
  const [isTimerPaused, setIsTimerPaused] = useState<boolean>(false);
  const [timeoutStatus, setTimeoutStatus] = useState<'w' | 'b' | null>(null);
  
  // Calculate Board Representation
  const board = chessRef.current.board();
  const turn = chessRef.current.turn(); // 'w' or 'b'

  // Derive Game Status
  const getGameStatus = useCallback((): GameStatus => {
    if (timeoutStatus === 'w') return 'white_timeout';
    if (timeoutStatus === 'b') return 'black_timeout';

    const chess = chessRef.current;
    if (chess.isCheckmate()) return 'checkmate';
    if (chess.isStalemate()) return 'stalemate';
    if (chess.isInsufficientMaterial()) return 'draw_insufficient_material';
    if (chess.isThreefoldRepetition()) return 'draw_threefold_repetition';
    if (chess.isDraw()) return 'draw';
    if (chess.inCheck()) return 'check';
    return 'active';
  }, [timeoutStatus]);

  const [gameStatus, setGameStatus] = useState<GameStatus>('active');

  // Keep gameStatus in sync with timeoutStatus changes
  useEffect(() => {
    setGameStatus(getGameStatus());
  }, [timeoutStatus, getGameStatus]);

  // Derive Captured Pieces from history
  const getCapturedPieces = useCallback((): { whiteCaptured: CapturedPieces; blackCaptured: CapturedPieces } => {
    const history = chessRef.current.history({ verbose: true });
    
    const whiteCaptured: CapturedPieces = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 }; // Captured Black pieces (held by White)
    const blackCaptured: CapturedPieces = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 }; // Captured White pieces (held by Black)

    history.forEach((move) => {
      if (move.captured) {
        const cap = move.captured;
        if (move.color === 'w') {
          whiteCaptured[cap] = (whiteCaptured[cap] || 0) + 1;
        } else {
          blackCaptured[cap] = (blackCaptured[cap] || 0) + 1;
        }
      }
    });

    return { whiteCaptured, blackCaptured };
  }, []);

  const { whiteCaptured, blackCaptured } = getCapturedPieces();

  // Sync state helpers
  const syncGameState = useCallback(() => {
    const chess = chessRef.current;
    setFen(chess.fen());
    setGameStatus(getGameStatus());
    
    // Update game history format
    const history = chess.history({ verbose: true });
    const formattedHistory: MoveHistoryEntry[] = history.map((move) => ({
      color: move.color,
      from: move.from,
      to: move.to,
      piece: move.piece,
      captured: move.captured,
      promotion: move.promotion,
      san: move.san,
      lan: move.lan,
      afterFen: move.after || chess.fen(),
    }));
    setGameHistory(formattedHistory);

    // Update last move highlight
    if (history.length > 0) {
      const last = history[history.length - 1];
      setLastMove({ from: last.from, to: last.to });
    } else {
      setLastMove(null);
    }
  }, [getGameStatus]);

  // Reset clocks when time limit changes
  useEffect(() => {
    setWhiteTime(timeLimit);
    setBlackTime(timeLimit);
    setIsTimerPaused(false);
    setTimeoutStatus(null);
  }, [timeLimit]);

  // Clock countdown ticking logic
  useEffect(() => {
    if (timeLimit <= 0 || isTimerPaused || chessRef.current.isGameOver() || timeoutStatus) return;
    if (gameHistory.length === 0) return;

    const interval = setInterval(() => {
      if (turn === 'w') {
        setWhiteTime((prev) => {
          if (prev <= 0.1) {
            clearInterval(interval);
            setTimeoutStatus('w');
            return 0;
          }
          return Number((prev - 0.1).toFixed(1));
        });
      } else {
        setBlackTime((prev) => {
          if (prev <= 0.1) {
            clearInterval(interval);
            setTimeoutStatus('b');
            return 0;
          }
          return Number((prev - 0.1).toFixed(1));
        });
      }
    }, 100);

    return () => clearInterval(interval);
  }, [turn, timeLimit, isTimerPaused, gameHistory.length, timeoutStatus]);

  // Sound triggers on state changes
  const prevHistoryLengthRef = useRef(0);
  useEffect(() => {
    const currentLen = gameHistory.length;
    const prevLen = prevHistoryLengthRef.current;
    prevHistoryLengthRef.current = currentLen;

    if (!soundEnabled) return;

    // Reset or initial state
    if (currentLen === 0) {
      if (prevLen > 0) {
        playChessSound('undo');
      }
      return;
    }

    // Undo action
    if (currentLen < prevLen) {
      playChessSound('undo');
      return;
    }

    // New move played
    if (currentLen > prevLen) {
      const chess = chessRef.current;
      if (chess.isGameOver() || timeoutStatus) {
        playChessSound('gameover');
      } else if (chess.inCheck()) {
        playChessSound('check');
      } else {
        const last = gameHistory[gameHistory.length - 1];
        if (last && last.captured) {
          playChessSound('capture');
        } else {
          playChessSound('move');
        }
      }
    }
  }, [gameHistory, soundEnabled, timeoutStatus]);

  // Handle Square Selection and Moves
  const handleSquareClick = useCallback((square: Square) => {
    const chess = chessRef.current;

    // Check if the game is over
    if (chess.isGameOver() || timeoutStatus) return;

    // Do not allow moves if game timer is paused
    if (timeLimit > 0 && isTimerPaused) return;

    const piece = chess.get(square);

    // Case 1: If a piece of the CURRENT player's color is clicked, select it and show legal moves
    if (piece && piece.color === turn) {
      setSelectedSquare(square);
      const moves = chess.moves({ square, verbose: true });
      const moveSquares = moves.map((m) => m.to as Square);
      setValidMoves(moveSquares);
      return;
    }

    // Case 2: A square is clicked when a piece was already selected
    if (selectedSquare) {
      const from = selectedSquare;
      const to = square;

      // Check if this is a legal move
      const moves = chess.moves({ square: from, verbose: true });
      const isLegal = moves.some((m) => m.to === to);

      if (isLegal) {
        // Check if the move is a pawn promotion.
        const activePiece = chess.get(from);
        const isPawn = activePiece?.type === 'p';
        const isPromotionRank = to.endsWith('8') || to.endsWith('1');

        if (isPawn && isPromotionRank) {
          setPromotionState({ from, to });
          return;
        }

        // Execute regular move
        try {
          chess.move({ from, to });
          syncGameState();
        } catch (error) {
          console.error('Failed to make move:', error);
        }
      }

      // Reset selection
      setSelectedSquare(null);
      setValidMoves([]);
    }
  }, [turn, selectedSquare, syncGameState, timeoutStatus, timeLimit, isTimerPaused]);

  // Execute promotion move
  const handlePromote = useCallback((promotionPiece: 'q' | 'r' | 'b' | 'n') => {
    if (!promotionState) return;
    
    const chess = chessRef.current;
    try {
      chess.move({
        from: promotionState.from,
        to: promotionState.to,
        promotion: promotionPiece,
      });
      syncGameState();
    } catch (error) {
      console.error('Promotion move failed:', error);
    } finally {
      setPromotionState(null);
      setSelectedSquare(null);
      setValidMoves([]);
    }
  }, [promotionState, syncGameState]);

  // Undo Last Move
  const handleUndo = useCallback(() => {
    const chess = chessRef.current;
    
    if (timeoutStatus) {
      setTimeoutStatus(null);
    }

    const undone = chess.undo();
    if (undone) {
      syncGameState();
      setSelectedSquare(null);
      setValidMoves([]);
    }
  }, [syncGameState, timeoutStatus]);

  // Restart Game
  const handleRestart = useCallback(() => {
    chessRef.current.reset();
    setTimeoutStatus(null);
    setWhiteTime(timeLimit);
    setBlackTime(timeLimit);
    setIsTimerPaused(false);
    syncGameState();
    setSelectedSquare(null);
    setValidMoves([]);
    setLastMove(null);
  }, [syncGameState, timeLimit]);

  // Flip board perspective
  const handleFlipBoard = useCallback(() => {
    setBoardOrientation((prev) => (prev === 'white' ? 'black' : 'white'));
  }, []);

  // Calculate squares attacked by opponent
  const getThreatenedSquares = useCallback((): Square[] => {
    if (!showThreatMap) return [];
    const chess = chessRef.current;
    const opponentColor = turn === 'w' ? 'b' : 'w';
    const threatened: Square[] = [];
    
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const file = FILES[c];
        const rank = RANKS[r];
        const squareName = `${file}${rank}` as Square;
        if (chess.isAttacked(squareName, opponentColor)) {
          threatened.push(squareName);
        }
      }
    }
    return threatened;
  }, [showThreatMap, turn]);

  return {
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
    cancelPromotion: () => setPromotionState(null),
    inCheck: chessRef.current.inCheck(),

    // Extra States & Modifiers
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
    threatenedSquares: getThreatenedSquares(),
  };
}

