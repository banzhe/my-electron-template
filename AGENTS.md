# Agent Instructions

## Post-task quality checks

After you finish a task (any code or config change), run these commands from the repository root before considering the work complete:

```bash
pnpm lint:fix
pnpm typecheck
```

- **`pnpm lint:fix`** — formats and auto-fixes lint issues (Biome).
- **`pnpm typecheck`** — type-checks the main and renderer TypeScript projects.

If either command fails, fix the reported issues and re-run until both succeed. Do not hand off work with failing lint or type errors unless the user explicitly accepts that state.

## When to skip

Skip these checks only when the task made no changes that could affect lint or types (for example, answering a question with no edits). For documentation-only edits that are outside Biome’s scope, still run `pnpm typecheck` if any TypeScript or config files were touched.
