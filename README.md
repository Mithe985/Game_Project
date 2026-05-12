# 🚀 Cosmic Flight - WebAssembly Space Game

A space-themed Flappy Bird game with energy orbs, built using WebAssembly (C++) and React. Navigate through cosmic obstacles, collect glowing orbs, and rack up your high score!

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![WebAssembly](https://img.shields.io/badge/WebAssembly-654FF0?logo=webassembly&logoColor=white)](https://webassembly.org/)
[![React](https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black)](https://reactjs.org/)
[![C++](https://img.shields.io/badge/C++-00599C?logo=cplusplus&logoColor=white)](https://isocpp.org/)

## ✨ Features

- **🎯 Pure C++ Game Engine**: All game logic (physics, collision detection, scoring) implemented in C++ for maximum performance
- **⚡ WebAssembly**: C++ compiled to WebAssembly for near-native performance in the browser
- **🎨 Modern React UI**: Sleek interface with real-time rendering and smooth animations
- **🌟 Energy Orbs System**: Collect bouncing orbs worth 2, 3, 4, or 5 points each
- **📊 Comprehensive Scoring**: Track pipes cleared, orbs collected, and total points
- **🎮 Responsive Controls**: Spacebar or mouse click to navigate
- **🌌 Space Theme**: Immersive cosmic visuals with star field background

## 🎮 Game Mechanics

- Press **SPACEBAR** or **CLICK** to make the bird jump
- Navigate through the **force-field pipes** (cyan obstacles)
- Collect **glowing energy orbs** for bonus points:
  - 🔵 Blue orbs = 2 points
  - 🟣 Purple orbs = 3 points
  - 🟢 Green orbs = 4 points
  - 🔴 Red orbs = 5 points
- Each pipe you pass = +1 point
- **Total Score** = Pipes Cleared + Orb Points
- Game over if you hit a pipe, ground, or ceiling

## 🎯 Scoring System

| Achievement | Points |
|-------------|--------|
| Pass a pipe | +1 |
| Blue orb | +2 |
| Purple orb | +3 |
| Green orb | +4 |
| Red orb | +5 |

## 📋 Prerequisites

Before running this project, you need to install:

1. **Node.js** (v14 or higher)
2. **Emscripten SDK** (for compiling C++ to WebAssembly)

### Installing Emscripten

#### Windows:
```powershell
# Download and install Emscripten
git clone https://github.com/emscripten-core/emsdk.git
cd emsdk
.\emsdk.bat install latest
.\emsdk.bat activate latest
.\emsdk_env.bat
```

#### Linux/Mac:
```bash
# Download and install Emscripten
git clone https://github.com/emscripten-core/emsdk.git
cd emsdk
./emsdk install latest
./emsdk activate latest
source ./emsdk_env.sh
```

## 🛠️ Installation & Setup

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/shawoff-15/Game-project15.git
cd Game-project15
```

2. **Install dependencies**
```bash
npm install
```

3. **Compile WebAssembly module**
```bash
node compile.js
```

4. **Start development server**
```bash
npm start
```

The game will automatically open in your default browser at `http://localhost:8080`

### Alternative: Using npm scripts

```bash
# Compile WASM and start dev server
npm run dev

# Or build for production
npm run build
```

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder with:
- Minified WebAssembly module
- Bundled and optimized React application
- Static assets ready for deployment

### Deployment Options

**Static Hosting (Recommended):**
- GitHub Pages
- Netlify
- Vercel
- AWS S3 + CloudFront

Simply upload the `dist/` folder contents to your hosting provider.

## 🧪 Development

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server |
| `npm run build` | Production build |
| `npm run compile` | Compile WASM only |
| `npm run dev` | Compile WASM + start dev server |
| `npm run build:wasm` | Build optimized WASM |
| `npm run dev:wasm` | Build debug WASM |

### Modifying Game Logic

1. Edit `src/game.cpp` for gameplay mechanics
2. Run `node compile.js` to recompile WASM
3. Refresh browser to see changes

### Modifying UI

1. Edit `src/Game.tsx` or `src/Game.css`
2. Webpack will auto-reload changes

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Original Flappy Bird concept by Dong Nguyen
- Emscripten team for the amazing WebAssembly toolchain
- React team for the excellent UI framework

## 📧 Contact

Project Link: [https://github.com/shawoff-15/Game-project15](https://github.com/shawoff-15/Game-project15)

---

⭐ **Enjoy the game? Give it a star!** ⭐

## 🎯 Project Structure

```
cosmic-flight/
├── src/
│   ├── game.cpp          # C++ game engine (Bird, Pipe, EnergyBall classes)
│   ├── Game.tsx          # React game component with canvas rendering
│   ├── Game.css          # Cosmic theme styles and animations
│   └── index.tsx         # React entry point
├── public/
│   ├── index.html        # HTML template
│   ├── game.js           # Generated WASM JavaScript glue code (auto-generated)
│   └── game.wasm         # Generated WebAssembly binary (auto-generated)
├── emsdk/                # Emscripten SDK (git submodule)
├── compile.js            # WASM compilation script
├── package.json          # Dependencies and scripts
├── webpack.config.js     # Webpack configuration
└── tsconfig.json         # TypeScript configuration
```

## 🎨 Technical Architecture

### C++ Game Engine (game.cpp):
- **Bird Class**: Physics simulation, jump mechanics, collision detection
- **Pipe Class**: Movement, spawning, scoring logic with unique IDs
- **EnergyBall Class**: Bouncing physics with pipe collision, acceleration system
- **Game Class**: Main game loop, state management, WASM bindings

### React Frontend (Game.tsx):
- **Canvas Rendering**: 60 FPS game loop with space-themed graphics
- **WASM Integration**: Direct calls to C++ methods via Emscripten bindings
- **HUD System**: Real-time score display (pipes, orbs, total points)
- **Input Handling**: Keyboard and mouse event processing

### Key Features:
- **Zero JavaScript game logic**: All mechanics in C++ for performance
- **Emscripten Bindings**: Seamless C++ ↔ JavaScript interop
- **Modular Architecture**: Clean separation between engine and presentation
- **Optimized Build**: `-O3` optimization for production WebAssembly

## 🎮 Controls

- **Spacebar**: Jump
- **Mouse Click**: Jump
- **Play Again Button**: Restart after game over

## 🔧 Development

For active development with hot reloading:

```powershell
npm start
```

This runs the webpack dev server with hot module replacement.

## 📝 License

MIT License - Feel free to use this project for learning or your own games!

## 🙏 Credits

Inspired by the original Flappy Bird game by Dong Nguyen.
