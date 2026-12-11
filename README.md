# 🧱 Tetris Game M2N

A customizable Tetris game component for React, built with HTML5 Canvas.

Play with keyboard or touch controls, clear lines to advance through levels, and customize the board through in-game settings. Supports JavaScript, TypeScript, ESM, and CommonJS.

## 🚀 Live Demo

👉 [tetris-game-m2n-live.vercel.app](https://tetris-game-m2n-live.vercel.app/)

## 📂 Source Code

👉 [github.com/m2ndev/tetris-game-m2n-live](https://github.com/m2ndev/tetris-game-m2n-live)

## ✨ Features

- React component rendered with HTML5 Canvas
- Seven tetromino shapes and a shuffled seven-piece bag
- Three-piece next queue preview
- Clockwise and counterclockwise rotation with wall kicks
- Ghost piece and optional grid lines
- Soft drop and hard drop controls
- Score, cleared-line, and level tracking
- Automatic speed increases as levels advance
- Adjustable level through in-game settings
- Custom board and grid colors
- Background image upload, removal, and opacity control
- Keyboard and touch controls, pause, and restart
- TypeScript declarations, ESM, and CommonJS support

## 📦 Installation

React and React DOM `^18.3.1` are peer dependencies.

### npm

```bash
npm install tetris-game-m2n
```

### Yarn

```bash
yarn add tetris-game-m2n
```

### pnpm

```bash
pnpm add tetris-game-m2n
```

## 🚀 Basic Usage

### Default Import

```tsx
import TetrisGame from "tetris-game-m2n";

function App() {
  return <TetrisGame />;
}

export default App;
```

### Named Import

```tsx
import { TetrisGame } from "tetris-game-m2n";

function App() {
  return <TetrisGame />;
}

export default App;
```

## 🎮 Controls

### Keyboard

| Key | Action |
|---|---|
| `←` or `A` | Move left |
| `→` or `D` | Move right |
| `↓` or `S` | Soft drop |
| `↑`, `W`, or `X` | Rotate clockwise |
| `Z` or `Control` | Rotate counterclockwise |
| `Space` | Hard drop |
| `P` | Pause or resume |
| `Escape` | Open or close settings during a game |

Press `Space` or a directional key to start or restart. Holding left or right repeats movement; holding down accelerates the falling piece.

### Touch

- Tap the board to start or restart.
- Use the on-screen buttons to move, rotate, soft drop, hard drop, or pause.
- Hold the left, right, or soft-drop button for continuous movement.

Touch controls are hidden on devices with a fine pointer and hover support.

## ⚡ Speed and Level Progression

The game starts at level `1`. Every **10 cleared lines** after the current level baseline increases the level by one.

The normal falling interval is calculated as:

```text
Interval per row = 1000 / level milliseconds
```

| Level | Normal interval per row |
|---|---:|
| 1 | 1000 ms |
| 2 | 500 ms |
| 5 | 200 ms |
| 10 | 100 ms |

Open settings to select a level from `1` to `100`. Changing it immediately changes the falling speed and starts a new ten-line progression from the current line count. The most recently selected level is also used when a new game starts.

## 🏆 Scoring and Game Rules

- Each cleared line awards **10 points**.
- The **Line Points** display shows the accumulated points from cleared lines.
- A piece locks after landing; a hard drop locks it immediately.
- The game ends when a new piece cannot be placed.
- Restarting clears the board, score, and line count and uses the selected starting level.

The board is **10 columns × 20 rows**, with a 220 × 440 pixel canvas. The side panel previews three upcoming pieces.

## 🎛️ In-Game Settings

Open settings with the gear button, or press `Escape` while the game is running or paused.

| Setting | Description | Default |
|---|---|---|
| Level | Set the current and next starting level, from `1` to `100` | `1` |
| Upload Background Image | Select an image from your device | No image |
| Image Opacity | Adjust uploaded image opacity | `80%` |
| Board Background Color | Change the board background | `#0b1220` |
| Grid Line Color | Change the grid color | `#1e293b` |
| Show Ghost Piece | Show the projected landing position | On |
| Show Grid Lines | Show the board grid | On |

The opacity control and remove button appear after an image is loaded. Settings pause an active game; close the panel using the close button, `Escape`, or the backdrop.

## ⚙️ Component Props

The current `TetrisGame` component does not accept configuration props or event callbacks. Adjust the level and visuals through its in-game settings.

## 🔷 TypeScript Support

The package includes declarations for its default and named component exports.

```tsx
import type { ComponentProps } from "react";
import { TetrisGame } from "tetris-game-m2n";

type GameProps = ComponentProps<typeof TetrisGame>;
const gameProps: GameProps = {};

export default function App() {
  return <TetrisGame {...gameProps} />;
}
```

## 📦 Module Support

### ESM

```js
import TetrisGame from "tetris-game-m2n";
import { TetrisGame as NamedTetrisGame } from "tetris-game-m2n";
```

### CommonJS

```js
const { TetrisGame } = require("tetris-game-m2n");
```

## ⚛️ React Example

```tsx
import TetrisGame from "tetris-game-m2n";

export default function App() {
  return (
    <main style={{ minHeight: "100vh", background: "#0f172a" }}>
      <TetrisGame />
    </main>
  );
}
```

## 🛠️ Development

Clone the live project repository:

```bash
git clone https://github.com/m2ndev/tetris-game-m2n-live.git
cd tetris-game-m2n-live
npm install
```

For the library package, run:

```bash
npm run typecheck
npm test
npm run build
```

The build generates CommonJS, ESM, and TypeScript declaration files in `dist`.

## 📄 Package Information

- **Package name:** `tetris-game-m2n`
- **Component name:** `TetrisGame`
- **Framework:** React
- **Rendering:** HTML5 Canvas
- **Language support:** JavaScript and TypeScript
- **Module formats:** ESM and CommonJS
- **Controls:** Keyboard and touch
- **Board size:** 10 × 20 cells
- **Default level:** `1`
- **Scoring:** 10 points per cleared line
- **License:** MIT

## 🔗 Useful Links

- [Live Demo](https://tetris-game-m2n-live.vercel.app/)
- [GitHub Repository](https://github.com/m2ndev/tetris-game-m2n-live)
- [npm Package](https://www.npmjs.com/package/tetris-game-m2n)

## 📜 License

MIT License

Copyright © 2026 m2ndev

🌐 [m2ndev.ir](https://m2ndev.ir)
