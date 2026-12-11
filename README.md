# 🐍 Snake Game M2N

A customizable Snake Game component for React, built with HTML5 Canvas.

Enjoy keyboard and touch controls, adjustable base speed, progressive level difficulty, optional obstacles, customizable visuals, and game event callbacks.

Supports JavaScript, TypeScript, ESM, and CommonJS.

## 🚀 Live Demo

👉 [snake-game-m2n-live.vercel.app](https://snake-game-m2n-live.vercel.app/)

## 📂 Source Code

The source code and live demo project are available on GitHub:

👉 [github.com/m2ndev/snake-game-m2n-live](https://github.com/m2ndev/snake-game-m2n-live)

## ✨ Features

- React-based Snake Game component
- HTML5 Canvas rendering
- Configurable canvas width and height
- Responsive canvas display
- Custom snake head and body colors
- Custom board background color
- Optional background image
- Background image upload and removal through settings
- Adjustable background image opacity
- Score and level tracking
- Adjustable base game speed from **0.5x to 2x**
- Automatic speed increases as levels advance
- Temporary speed boost after **2 seconds of continuous holding**
- Configurable obstacles through the `obstaclesEnabled` prop
- In-game obstacle toggle
- Increasing obstacle count as levels advance
- Keyboard controls with Arrow Keys and WASD
- Touch controls with swipe gestures
- Wraparound movement at board edges
- Settings menu that pauses gameplay while open
- Score, game-over, and victory callbacks
- TypeScript declarations
- ESM and CommonJS support

## 📦 Installation

### npm

```bash
npm install snake-game-m2n
```

### Yarn

```bash
yarn add snake-game-m2n
```

### pnpm

```bash
pnpm add snake-game-m2n
```

## 🚀 Basic Usage

### Default Import

```tsx
import SnakeGame from "snake-game-m2n";

function App() {
  return (
    <SnakeGame
      width={400}
      height={400}
      backgroundColor="#111827"
      snakeHeadColor="#22c55e"
      snakeBodyColor="#86efac"
    />
  );
}

export default App;
```

### Named Import

```tsx
import { SnakeGame } from "snake-game-m2n";

function App() {
  return <SnakeGame width={400} height={400} />;
}

export default App;
```

## 🎮 Controls

### Keyboard

| Key | Action |
|---|---|
| `↑` or `W` | Move up |
| `↓` or `S` | Move down |
| `←` or `A` | Move left |
| `→` or `D` | Move right |
| `Space` | Start or restart the game; hold to boost |
| Current-direction key | Hold to boost while moving in that direction |
| `Escape` | Open or close settings when settings are enabled |

Press a movement key or `Space` to start the game, or to restart after game over or victory.

The snake cannot reverse directly into itself.

### Touch

- Touch the board to start or restart the game.
- Swipe up, down, left, or right to change direction.
- Swipe direction is applied when the touch ends.
- Keep touching the board continuously for **2 seconds** to activate the temporary speed boost.
- Release the touch to stop boosting.

Short taps and quick swipes do not activate the boost.

### Temporary Speed Boost

The boost activates only after holding a supported input continuously for **2 seconds**:

- `Space`
- A movement key matching the snake’s current direction
- A touch on the game board

Boosting reduces the movement interval to **55%** of its normal value, making the snake approximately **1.82x faster** than its current speed.

The boost is applied on top of both the base speed and the level multiplier. Releasing the held input resets the boost timer.

## ⚡ Game Speed and Level Progression

### Adjustable Base Speed

Open settings using the gear button or `Escape` to adjust the base speed.

| Setting | Value |
|---|---|
| Minimum base speed | `0.5x` |
| Default base speed | `1.0x` |
| Maximum base speed | `2.0x` |
| Slider step | `0.1x` |

Use **Reset Base Speed to Normal** to restore the base speed to `1.0x`.

> Base speed is configured through the settings menu. There is currently no `gameSpeed` component prop.

### Automatic Level Speed

Each food item awards **10 points**. The level increases every **100 points**.

Each new level adds **0.05** to the level speed multiplier, up to a maximum multiplier of **2.0x**.

```text
Level = floor(score / 100) + 1

Level multiplier = min(2, 1 + (level - 1) × 0.05)

Current speed = base speed × level multiplier
```

| Level | Score | Level Multiplier |
|---|---:|---:|
| 1 | 0–90 | `1.00x` |
| 2 | 100–190 | `1.05x` |
| 3 | 200–290 | `1.10x` |
| 5 | 400–490 | `1.20x` |
| 10 | 900–990 | `1.45x` |
| 21+ | 2000+ | `2.00x` |

For example, a base speed of `1.5x` at level 5 produces a current speed of `1.8x` before any temporary boost.

The `2.0x` slider limit applies only to the **base speed**, not the combined speed.

## 🌋 Obstacles

Obstacles are enabled by default.

When enabled:

- The game starts with one obstacle.
- The target obstacle count matches the current level, subject to available board space.
- New obstacles avoid the snake, food, and existing obstacles.
- Colliding with an obstacle ends the game.

When disabled:

- Existing obstacles are removed immediately.
- No new obstacles are generated.
- Score tracking, level progression, and automatic speed increases remain active.

### Disable Obstacles Through Props

```tsx
import SnakeGame from "snake-game-m2n";

function App() {
  return (
    <SnakeGame
      width={400}
      height={400}
      obstaclesEnabled={false}
    />
  );
}

export default App;
```

### Toggle Obstacles in Settings

When `setting="on"`, players can enable or disable obstacles from the settings menu.

The `obstaclesEnabled` prop sets the initial preference. Later changes to that prop are also applied. Players can override the current preference through settings.

> To disable obstacles and prevent players from enabling them through settings, use `obstaclesEnabled={false}` together with `setting="off"`.

```tsx
<SnakeGame
  obstaclesEnabled={false}
  setting="off"
/>
```

## ⚙️ Component Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `width` | `number` | `400` | Canvas width in pixels |
| `height` | `number` | `400` | Canvas height in pixels |
| `setting` | `"on" \| "off"` | `"on"` | Enables or disables the settings menu |
| `obstaclesEnabled` | `boolean` | `true` | Sets the obstacle preference; later prop changes are applied |
| `backgroundImage` | `string` | `""` | URL of the background image |
| `backgroundColor` | `string` | `"#15803d"` | Board background color |
| `snakeHeadColor` | `string` | `"#4ade80"` | Snake head color |
| `snakeBodyColor` | `string` | `"#22c55e"` | Snake body color |
| `bgOpacity` | `number` | `0.8` | Background image opacity |
| `onScoreChange` | `(score: number, level: number) => void` | — | Called when the game resets and after food is collected |
| `onGameOver` | `(finalScore: number) => void` | — | Called after a collision ends the game |
| `onVictory` | `() => void` | — | Called when no free cell remains for spawning food |

> With no background image and the default background color, the board uses a green checkerboard pattern.

## 🎛️ In-Game Settings

Open the settings menu using the gear button or `Escape`.

Available controls:

- Enable or disable obstacles
- Adjust base speed from `0.5x` to `2.0x`
- View the current level speed multiplier
- View the combined speed before boosting
- Reset base speed to `1.0x`
- Upload or remove a background image
- Adjust background image opacity
- Change the board background color
- Change the snake head color
- Change the snake body color

Opening settings pauses an active game. Closing settings resumes it.

Close the menu with:

- The close button
- `Escape`
- A click outside the settings panel

## 🎨 Customization Example

```tsx
import SnakeGame from "snake-game-m2n";

function App() {
  return (
    <SnakeGame
      width={500}
      height={500}
      setting="on"
      obstaclesEnabled={true}
      backgroundColor="#020617"
      backgroundImage="https://example.com/game-background.jpg"
      bgOpacity={0.35}
      snakeHeadColor="#facc15"
      snakeBodyColor="#4ade80"
    />
  );
}

export default App;
```

Replace the example image URL with your own image URL.

## 🏆 Game Event Callbacks

Use callback props to track score changes, game over, and victory.

```tsx
import SnakeGame from "snake-game-m2n";

function App() {
  const handleScoreChange = (score: number, level: number) => {
    console.log("Current score:", score);
    console.log("Current level:", level);
  };

  const handleGameOver = (finalScore: number) => {
    console.log("Game over!");
    console.log("Final score:", finalScore);
  };

  const handleVictory = () => {
    console.log("Congratulations! You won the game.");
  };

  return (
    <SnakeGame
      width={400}
      height={400}
      setting="on"
      obstaclesEnabled={true}
      onScoreChange={handleScoreChange}
      onGameOver={handleGameOver}
      onVictory={handleVictory}
    />
  );
}

export default App;
```

### Scoring and Game Rules

- Each food item awards **10 points**.
- Every **100 points** increases the level.
- The snake grows after collecting food.
- Crossing a board edge wraps the snake to the opposite side.
- Colliding with the snake’s body or an enabled obstacle ends the game.
- Victory occurs when no free cell remains for new food.
- Restarting resets the score, level, and snake while preserving current customization settings.

## 🛠️ Disable Settings

Set `setting="off"` to hide the gear button and disable the settings shortcut.

```tsx
import SnakeGame from "snake-game-m2n";

function App() {
  return (
    <SnakeGame
      width={400}
      height={400}
      setting="off"
      obstaclesEnabled={true}
    />
  );
}

export default App;
```

Disabling settings does not disable level-based speed increases or the hold-to-boost controls.

## 🖼️ Background Images

Provide a background image URL through `backgroundImage`.

```tsx
import SnakeGame from "snake-game-m2n";

function App() {
  return (
    <SnakeGame
      width={400}
      height={400}
      backgroundImage="https://example.com/background.png"
      bgOpacity={0.5}
    />
  );
}

export default App;
```

The `bgOpacity` prop controls image transparency. Use a value between `0` and `1`.

```tsx
<SnakeGame
  backgroundImage="https://example.com/background.png"
  bgOpacity={0.4}
/>
```

Players can also upload or remove a background image through settings.

> Remote image servers must allow cross-origin image loading. Replace placeholder URLs with valid, accessible image URLs.

## 🔷 TypeScript Support

The package includes TypeScript declarations for use in TypeScript and TSX projects.

```tsx
import SnakeGame from "snake-game-m2n";
import type { ComponentProps } from "react";

type GameProps = ComponentProps<typeof SnakeGame>;

const gameProps: GameProps = {
  width: 400,
  height: 400,
  setting: "on",
  obstaclesEnabled: false,
  snakeHeadColor: "#4ade80",
  snakeBodyColor: "#22c55e",
};

function App() {
  return <SnakeGame {...gameProps} />;
}

export default App;
```

Using `ComponentProps<typeof SnakeGame>` derives the props directly from the component, including the obstacle option.

## 📚 Exported Types

```ts
import type {
  SnakeGameProps,
  Direction,
  GameStatus,
  Position,
  Obstacle,
  Food,
} from "snake-game-m2n";
```

### `SnakeGameProps`

The base props type exported by the package.

If your version declares `obstaclesEnabled` through an extended component type rather than directly in `SnakeGameProps`, use `ComponentProps<typeof SnakeGame>` to obtain the full component props.

### `Direction`

```ts
type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
```

### `GameStatus`

```ts
type GameStatus =
  | "IDLE"
  | "RUNNING"
  | "PAUSED"
  | "GAME_OVER"
  | "VICTORY";
```

### `Position`

```ts
interface Position {
  x: number;
  y: number;
}
```

### `Obstacle`

Represents an obstacle with a grid position and emoji.

```ts
interface Obstacle extends Position {
  emoji: string;
}
```

### `Food`

Represents food with a grid position and emoji.

```ts
interface Food extends Position {
  emoji: string;
}
```

## 📦 Module Support

### ESM — Default Import

```js
import SnakeGame from "snake-game-m2n";
```

### ESM — Named Import

```js
import { SnakeGame } from "snake-game-m2n";
```

### CommonJS

```js
const { SnakeGame } = require("snake-game-m2n");
```

## ⚛️ React Example

```tsx
import React from "react";
import SnakeGame from "snake-game-m2n";

const App: React.FC = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#0f172a",
        padding: 16,
        boxSizing: "border-box",
      }}
    >
      <SnakeGame
        width={400}
        height={400}
        setting="on"
        obstaclesEnabled={true}
        backgroundColor="#1e293b"
        snakeHeadColor="#22c55e"
        snakeBodyColor="#86efac"
        onScoreChange={(score, level) => {
          console.log({ score, level });
        }}
        onGameOver={(score) => {
          console.log("Game over! Final score:", score);
        }}
        onVictory={() => {
          console.log("Victory!");
        }}
      />
    </main>
  );
};

export default App;
```

## 🛠️ Development

Clone the live demo repository:

```bash
git clone https://github.com/m2ndev/snake-game-m2n-live.git
```

Navigate to the project directory:

```bash
cd snake-game-m2n-live
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Build the project:

```bash
npm run build
```

## 📄 Package Information

- **Package name:** `snake-game-m2n`
- **Component name:** `SnakeGame`
- **Rendering technology:** HTML5 Canvas
- **Framework:** React
- **Language support:** JavaScript and TypeScript
- **Module formats:** ESM and CommonJS
- **Controls:** Keyboard and touch
- **Board size:** 20 × 20 cells
- **Default base speed:** `1.0x`
- **Adjustable base speed:** `0.5x–2.0x`
- **Level speed increment:** `+0.05x` per level
- **Maximum level multiplier:** `2.0x`
- **Boost activation delay:** 2 seconds
- **Obstacles:** Enabled by default; configurable through props and settings

## 🔗 Useful Links

- [Live Demo](https://snake-game-m2n-live.vercel.app/)
- [GitHub Repository](https://github.com/m2ndev/snake-game-m2n-live)
- [npm Package](https://www.npmjs.com/package/snake-game-m2n)

## 📜 License

MIT License

Copyright © M2NDev

🌐 [m2ndev.ir](https://m2ndev.ir)
