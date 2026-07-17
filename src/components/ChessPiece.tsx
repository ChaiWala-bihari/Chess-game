import React from 'react';
import { ChessPieceType, PlayerColor } from '../types/chess';

interface ChessPieceProps {
  type: ChessPieceType;
  color: PlayerColor;
  className?: string;
}

export const ChessPiece: React.FC<ChessPieceProps> = ({ type, color, className = '' }) => {
  // Common style variables for premium-looking pieces
  const isWhite = color === 'w';
  const fill = isWhite ? '#ffffff' : '#1e293b'; // White vs Dark Slate
  const stroke = isWhite ? '#475569' : '#f8fafc'; // Slate border for white, light-slate border for black
  
  // Standard, clean, and recognizable Chess Piece SVG Paths
  switch (type) {
    case 'p': // Pawn
      return (
        <svg
          viewBox="0 0 45 45"
          className={`${className} transition-all duration-200 hover:scale-105 filter drop-shadow-md`}
          style={{ width: '100%', height: '100%' }}
        >
          <path
            d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-.83.62-1.41 1.61-1.41 2.72 0 1.93 1.57 3.5 3.5 3.5h4c1.93 0 3.5-1.57 3.5-3.5 0-1.11-.58-2.1-1.41-2.72C28.06 24.84 29 23.03 29 21c0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'r': // Rook
      return (
        <svg
          viewBox="0 0 45 45"
          className={`${className} transition-all duration-200 hover:scale-105 filter drop-shadow-md`}
          style={{ width: '100%', height: '100%' }}
        >
          <path
            d="M9 39h27v-3H9v3zm3-13v7h21v-7H12zm2.5-4l1.5-3h18l1.5 3h-21zM9 12v3h3v-3H9zm9 0v3h3v-3h-3zm9 0v3h3v-3h-3zm9 0v3h3v-3h-3z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 36V22h21v14H12z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M14 15v4h17v-4H14z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'n': // Knight
      return (
        <svg
          viewBox="0 0 45 45"
          className={`${className} transition-all duration-200 hover:scale-105 filter drop-shadow-md`}
          style={{ width: '100%', height: '100%' }}
        >
          <path
            d="M 22,10 C 22,10 19,11 16,15 C 13,19 13,23 13,23 C 13,23 14.5,21.5 16,21.5 C 17.5,21.5 19,23 19,23 C 19,23 17,25 15,26 C 13,27 10,27 10,27 C 10,27 11.5,30 14,31.5 C 16.5,33 20,33 22,33 C 24,33 27,32 29,29 C 31,26 32,19 28,14 C 25,10.5 22,10 22,10 z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 9.5 39.5 L 35.5 39.5 L 35.5 36.5 L 9.5 36.5 Z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="16" cy="17.5" r="1.5" fill={isWhite ? '#475569' : '#ffffff'} />
        </svg>
      );

    case 'b': // Bishop
      return (
        <svg
          viewBox="0 0 45 45"
          className={`${className} transition-all duration-200 hover:scale-105 filter drop-shadow-md`}
          style={{ width: '100%', height: '100%' }}
        >
          <path
            d="M9 36h27v-3H9v3zm13.5-30c-2 0-3.5 1.5-3.5 3.5 0 1 .5 2 1.5 2.5C17.5 10 15 13 15 17c0 4.5 3.5 8 7.5 8s7.5-3.5 7.5-8c0-4-2.5-7-5.5-8C25.5 8.5 26 7.5 26 6.5 26 4.5 24.5 3 22.5 3z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Miter slash in the bishop's head */}
          <path
            d="M17.5 13.5l10 5M22.5 6.5v4"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="22.5" cy="5" r="1.5" fill={isWhite ? '#475569' : '#ffffff'} />
        </svg>
      );

    case 'q': // Queen
      return (
        <svg
          viewBox="0 0 45 45"
          className={`${className} transition-all duration-200 hover:scale-105 filter drop-shadow-md`}
          style={{ width: '100%', height: '100%' }}
        >
          <path
            d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm9-3a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm9 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm9 3a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm-12.5 7c-2 0-3.5 1.5-3.5 3.5s1.5 3.5 3.5 3.5 3.5-1.5 3.5-3.5-1.5-3.5-3.5-3.5z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M6 37h33v-3H6v3zm4-17l3 14h24l3-14L32 25l-9.5-10L13 25 10 20z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'k': // King
      return (
        <svg
          viewBox="0 0 45 45"
          className={`${className} transition-all duration-200 hover:scale-105 filter drop-shadow-md`}
          style={{ width: '100%', height: '100%' }}
        >
          {/* Base and Crown */}
          <path
            d="M8.5 14a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0zm28 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0zm-14-6.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
          />
          <path
            d="M11.5 37h22v-3h-22v3zm0-4v-7l3.5-4 7.5 8 7.5-8 3.5 4v7h-22z"
            fill={fill}
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M22.5 28V15M19.5 18h6M22.5 10.5v-4M20.5 8.5h4"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return null;
  }
};
export default ChessPiece;
