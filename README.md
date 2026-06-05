# my-electron-template

An Electron application with React and TypeScript, built on [electron-vite](https://electron-vite.org).

## Tech Stack

- Electron 42
- React 19
- TypeScript 6
- Vite 7
- electron-vite 5
- Tailwind CSS 4
- Biome

## Requirements

- Node.js >= 24.0.0
- pnpm >= 10.0.0

## Recommended IDE Setup

- [VSCode](https://code.visualstudio.com/) + [Biome](https://marketplace.visualstudio.com/items?itemName=biomejs.biome)

## Project Structure

```
src/
├── main/       # Electron main process
├── preload/    # Preload scripts
└── renderer/   # React renderer process
```

## Project Setup

### Install

```bash
pnpm install
```

### Development

```bash
pnpm dev
```

### Type Check

```bash
pnpm typecheck
```

### Lint

```bash
pnpm lint:fix
```

### Build

```bash
# For windows
pnpm build:win

# For macOS
pnpm build:mac

# For Linux
pnpm build:linux
```
