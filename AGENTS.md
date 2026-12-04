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

pnpm and the project scripts run in the DevContainer. Git runs on the host. Each worktree has its own DevContainer: in a new worktree, run `devcontainer up --workspace-folder .` once before the other commands.

### Testing
```bash
devcontainer exec --workspace-folder . pnpm test            # Run all tests
devcontainer exec --workspace-folder . pnpm run coverage    # Generate coverage report
```

### Building
```bash
devcontainer exec --workspace-folder . pnpm run build       # Build for production
devcontainer exec --workspace-folder . pnpm run start:dev   # Start development server with demo
```

### Code Quality
```bash
devcontainer exec --workspace-folder . pnpm run lint        # Check formatting, linting, and types
devcontainer exec --workspace-folder . pnpm exec vp fmt     # Format code
devcontainer exec --workspace-folder . pnpm exec vp lint    # Run linter
```

## Development Setup

- **Vite+**: `vp` runs Oxfmt, Oxlint, and Vitest (configured in `vite.config.ts`)
- **demo-showcase**: Builds each `demoSrc/demo_*.ts` into a page of `docs/demo`. The dev server listens on container port 3456
- **Vitest**: Testing framework with jsdom environment for browser APIs
- **TypeScript**: ES2021 target with ES2022 modules
- **Git hooks**: A pre-commit hook in `.git/hooks/` can run `pnpm run pre-commit` in the DevContainer. Each user installs the hook

## Testing Notes

Tests are located in `__test__/` and use Vitest with browser environment. The test suite covers:
- Color conversion accuracy
- Animation timing and easing
- Event emission and lifecycle
- Ticker system functionality

When writing tests, use the existing patterns for color value assertions and animation timing verification.