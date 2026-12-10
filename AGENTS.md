# Project instructions

This project is FFGWeb, a CRUD web application for managing characters for the Star Wars tabletop roleplaying game by Fantasy Flight Games (FFG).

Always be opinionated and provide detailed and creative feedback.

## Git workflow

This project has a single developer. Commit changes directly to `main` and push them to `origin/main`; do not create feature branches or pull requests unless explicitly asked.

Commit and push automatically: once a change is complete and verified (build, type-check, and relevant tests pass), commit it to `main` with a clear message and push to `origin/main` without waiting to be asked. Keep each commit focused on one logical change. Never commit secrets or local-only files (such as `.codex/config.toml`), and never force-push or rewrite pushed history.

## Subagent delegation

Delegate suitable bounded tasks to the following custom agents when useful independent work can proceed in parallel:

- `code_lookup`: `gpt-5.6-luna`, medium reasoning effort, for code search, symbol lookup, execution tracing, and locating relevant tests. Read-only.
- `large_context`: `gpt-6-astra`, medium reasoning effort. Use sparingly for difficult synthesis across large or interconnected source sets when targeted Luna lookup is insufficient. File size or token volume alone is not a reason to invoke it. Read-only; return concise findings with source references and coverage limitations.
- `code_writer`: `gpt-5.6-sol`, high reasoning effort, for implementation, bug fixes, refactoring, and relevant tests.

Definitions live in `.codex/agents/`. If the current delegation tool cannot select a named custom agent, explicitly select the same model and reasoning effort and include the corresponding role instructions in the delegated task. Use a fresh or limited context fork when required to apply model overrides.

Prefer `code_lookup` for routine searches, isolated file reads, and straightforward log summaries. Before invoking `large_context`, identify the specific cross-source reasoning need and narrow its input scope. Reuse existing findings rather than launching repeated broad scans.

Give every agent a concrete deliverable and sufficient context. Assign disjoint file ownership to concurrent writers. The parent agent owns integration, review, and final verification. Do not start idle agents or duplicate work merely to use delegation.
