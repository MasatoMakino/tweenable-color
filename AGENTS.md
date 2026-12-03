# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Project Overview

This is **@masatomakino/tweenable-color**, a TypeScript library for smooth color animations using easing functions. The library provides two animation modes:
- **RGB interpolation**: For smooth color transitions in RGB space
- **HSL interpolation**: For more natural color transitions through hue rotation

## Architecture

### Core Components

- **Color Classes** (`src/color/`): `RGBColor` and `HSLColor` for color representation and conversion
- **Tweenable Classes**: `TweenableColor` (RGB) and `TweenableHSL` (HSL) extend EventEmitter for animation lifecycle
- **Animation System**: `TweenableColorTicker` provides centralized requestAnimationFrame timing using EventEmitter

### Key Patterns

- **Event-Driven**: All components use EventEmitter for update notifications and lifecycle management
- **Centralized Timing**: Single ticker system manages all animations to avoid multiple RAF loops
- **Type Safety**: Full TypeScript with strict type checking for color values and animation parameters

## Development Commands

npm and the project scripts run in the DevContainer. Git runs on the host. Each worktree has its own DevContainer: in a new worktree, run `devcontainer up --workspace-folder .` once before the other commands.

### Testing
```bash
devcontainer exec --workspace-folder . npm test             # Run all tests
devcontainer exec --workspace-folder . npm run coverage     # Generate coverage report
```

### Building
```bash
devcontainer exec --workspace-folder . npm run build        # Build for production
devcontainer exec --workspace-folder . npm run start:dev    # Start development server with demo
devcontainer exec --workspace-folder . npm run typedocs     # Generate API documentation
```

### Code Quality
```bash
devcontainer exec --workspace-folder . npx biome check      # Check formatting and linting
devcontainer exec --workspace-folder . npx biome format     # Format code
devcontainer exec --workspace-folder . npx biome lint       # Run linter
```

## Development Setup

- **Biome**: Formatter and linter (configured in `biome.json`)
- **Vitest**: Testing framework with jsdom environment for browser APIs
- **TypeScript**: ES2021 target with ES2022 modules
- **Git hooks**: The pre-commit hook runs `npm run pre-commit` in the DevContainer. `.devcontainer/git-hooks/` holds a copy of the hook

## Testing Notes

Tests are located in `__test__/` and use Vitest with browser environment. The test suite covers:
- Color conversion accuracy
- Animation timing and easing
- Event emission and lifecycle
- Ticker system functionality

When writing tests, use the existing patterns for color value assertions and animation timing verification.