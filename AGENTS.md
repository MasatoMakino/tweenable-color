# AGENTS.md

This file provides guidance to AI coding agents when working with code in this repository.

## Development commands

pnpm and the project scripts run in the DevContainer. Git runs on the host. Each worktree has its own DevContainer: in a new worktree, run `devcontainer up --workspace-folder .` once before the other commands.

To run a script of `package.json`, run it in the DevContainer:

```bash
devcontainer exec --workspace-folder . pnpm run <script>
```

## Development setup

- **demo-showcase**: Builds each `demoSrc/demo_*.ts` into a page of `docs/demo`. The dev server listens on container port 3456
- **Git hooks**: A pre-commit hook in `.git/hooks/` can run `pnpm run pre-commit` in the DevContainer. Each user installs the hook
