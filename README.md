# Neochess - Modern Local PvP Chess Arena

Neochess is a premium, beautifully crafted Chess game built using Next.js (App Router), TypeScript, and Tailwind CSS. The game validates chess moves, handles checkmate/stalemate, and features modern, responsive designs tailored for local player-vs-player matches on the same device.

---

## 🌟 Features

- **Standard 8x8 Chessboard**: Sleek responsive design adapting seamlessly to mobile and desktop screens.
- **Modern Design & Animations**: Responsive styling using Tailwind CSS, colorful ambient backdrop glows, smooth piece hover behaviors, and highlights for selections, valid targets, checks, and last moves.
- **Robust Rule Verification**: Powered by `chess.js` to prevent any illegal plays and accurately support:
  - Pawn promotion (prompts to choose Queen, Rook, Bishop, or Knight)
  - Castling (updates King and Rook positions in one move)
  - En Passant captures
  - Double step pawn pushes
  - Check validation (pulsing alert around checked Kings)
  - Full game end condition checks (Checkmate, Stalemate, Draw by insufficient material, Draw by threefold repetition, Draw by fifty-move rule)
- **Local PvP Comfort**:
  - **Flipping board perspective** at any time.
  - **Undo functionality** to easily retract errors.
  - **Dynamic Sidebar**:
    - **Move History Log**: Full list of played moves in Standard Algebraic Notation (SAN), autoscrolled.
    - **Captured Pieces Dashboard**: Shows captured pieces for both sides grouped cleanly with material count multipliers and dynamic net point advantage calculation (+X).

---

## 🛠️ Technology Stack

- **Core**: [Next.js 14/15](https://nextjs.org/) (App Router, React 19)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Chess Engine**: [chess.js](https://github.com/jhlywa/chess.js) (v1.0.0+)
- **Icons**: [Lucide React](https://lucide.dev/)

---

## 📂 Folder Structure

```text
src/
├── app/
│   ├── globals.css         # Styling system & custom animations
│   ├── layout.tsx          # HTML root wrapper & metadata setup
│   └── page.tsx            # Main page assembling the layout
├── components/
│   ├── CapturedPieces.tsx  # Stacked visual list of captures & scores
│   ├── Chessboard.tsx      # Renders the 8x8 squares, coords, highlights
│   ├── ChessPiece.tsx      # Hand-coded crisp vector SVGs for chess pieces
│   ├── Dashboard.tsx       # Side dashboard showing players status & buttons
│   ├── GameHistory.tsx     # Scrollable dual-column move log
│   ├── GameOverModal.tsx   # Victory/Draw game ending overlays
│   └── PromotionModal.tsx  # Selection prompt for pawn promotions
├── hooks/
│   └── useChessGame.ts     # Main custom hook orchestrating game logic & state
├── types/
│   └── chess.ts            # Type structures for history, status, & states
└── utils/
    └── chessHelpers.ts     # Helpers for scores, colors, and coordinates
```

---

## 🚀 Setup & Installation Instructions

Follow these instructions to download, install, and run Neochess locally:

### 1. Prerequisites

Ensure you have **Node.js** (v18.x or later) and **npm** (v9.x or later) installed on your system.

### 2. Install Dependencies

Install the required packages (`chess.js`, `lucide-react`, and devDependencies):

```bash
npm install
```

### 3. Run the Development Server

Start the local server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your web browser to play.

### 4. Build for Production

Compile and bundle the project for production usage:

```bash
npm run build
```

Verify build results:

```bash
npm run start
```

---

## 🎮 How to Play

1. **Move Pieces**: Click any piece of your color. The square will highlight orange, and valid moves will display circular indicators on target squares (small circles for empty squares, ring outlines for enemy pieces).
2. **Execute**: Click on any valid target indicator to complete the move.
3. **Pawn Promotion**: Advance a pawn to the far side of the board. An overlay modal will request selection of a Queen, Rook, Bishop, or Knight to finalize the promotion.
4. **Castling**: Click your King and choose the rook target square (two spaces over) to perform castling automatically.
5. **Undo**: Click the **Undo** button in the sidebar panel to retract the last move at any time.
6. **Flip Board**: Click the **Flip** button to switch the board orientation perspective (useful for players sharing a screen).
7. **Reset**: Click the **Reset** button to wipe all history and restart from the starting position.
