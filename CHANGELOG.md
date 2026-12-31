# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres
to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.5.0] - 2026-12-06

### Changed
- `/autoname` no longer makes you wait. It runs at once, even mid-turn (before, it waited for Claude's turn to end), replies "Generating a title…", and generates the title in the background. The title is still applied with `/rename` only once no turn is running. A toast says when the title is ready (mid-turn: "applies when this turn ends") and when the session is renamed; a generation failure is a toast too, not the command's reply.
- A title that comes back after a turn ended now waits like any other pending title if that turn ended on an open question (the desktop app's question box), and goes out at the end of a later turn without one. This supersedes the 1.3.1 note that `/autoname` was unchanged: typing it still means no question is open, but the title can now arrive after a later turn has opened one.

### Fixed
- A `/rename` by hand while a title is still being generated wins: the generated title is dropped. A second `/autoname` likewise supersedes one still generating.

### Note
- Under `-p` or the SDK the command now returns before the title exists, so a one-shot run may exit before the rename lands.

## [1.4.0] - 2026-11-17

### Removed
- Automatic first-prompt titles. The mod no longer titles a session from your first message: it renamed sessions that had been named at launch with `claude -n` (for example by a tool that opens named sessions), and other sessions address each other by that name. A session now keeps its name until you run `/autoname` or `/rename`. `/autoname` and `/session-title` work as before, and an `/autoname` title still waits for the turn to end (and for any end-of-turn question to be answered) before it is applied.

## [1.3.1] - 2026-11-04

### Fixed
- The automatic title no longer closes a question Claude asks at the end of a turn. In the Claude desktop app, a turn can end with a question box (the next-step box with answer buttons) that opens after the turn is over, so the `/rename` sent once the session stood idle landed on it and dismissed it. The title now also waits while the last turn ended on such a question, and is applied at the end of a later turn that didn't. If every turn ends on a question, the title keeps waiting. `/autoname` is unchanged: you typed it, so no question is open.

## [1.3.0] - 2026-10-31

### Added
- `/archive-session` skill: archives the session you're in through the Claude desktop app (also triggers when you ask Claude to "archive this session"). It checks for uncommitted or unpushed work first, since archiving removes a worktree session's worktree, and asks before discarding any. On other surfaces, such as the terminal CLI, it says the desktop app is required.

## [1.2.2] - 2026-10-31

### Fixed
- The automatic title no longer closes a question Claude is asking you. It was applied with `/rename` the moment it was ready, which is usually mid-way through your first turn; a command queued while a turn is running landed on whatever that turn was waiting on (an `AskUserQuestion` prompt, a plan approval) and dismissed it, most visibly in the Claude desktop app. The title now waits until the turn has ended and the session has stood idle for half a second, so `/rename` only ever runs when no question can be open. A subagent's turn ending doesn't count, an interrupted turn holds the title for the next one, and a `/rename` the engine refuses is tried again at the next turn's end. `/autoname` sends its rename the same way.
- A `/rename` by hand during your first turn now always wins: the automatic title waiting for that turn to end is dropped.

### Known limitation
- A rename from the desktop app's title bar or sidebar doesn't pass through `/rename`, so the mod can't see it. Done during your first turn, it is overwritten when that turn ends. Rename after the first turn, or with `/rename`, to keep your own name.

## [1.2.1] - 2026-10-20

### Fixed
- A title cut to fit the length limit no longer ends on a dangling filler word (`… skipping and`): trailing conjunctions, articles and prepositions the cut leaves behind are dropped.

## [1.2.0] - 2026-10-19

### Fixed
- The first-prompt title now appears on managed machines. It hooked the classic `UserPromptSubmit` event, which Claude Code's built-in `sec-default` plugin sends past every user-installed plugin wherever managed settings exist (and for Team and Enterprise orgs), so it never ran there. It now hooks `prompt.submit` and applies the title with `/rename`, as `/autoname` does.

### Changed
- The title is generated off the turn's critical path: your first prompt no longer waits on the model call. The title lands a moment later.
- A session you `/rename` by hand before your first prompt keeps its name, and a resumed session (one where you'd already spoken) is never retitled.

## [1.1.0] - 2026-10-19

### Fixed
- Works under managed Claude Code orgs. When Haiku is out of reach (the org's `availableModels` allowlist makes the engine refuse the call, or its provider/gateway answers 400/401/403/404 for it), titles now come from the session's own model instead of silently never appearing. Transient errors (rate limits, overload, timeouts) still don't spend a second call.

## [1.0.0] - 2026-10-19

### Added
- The `session-title` mod, moved out of the `avegancafe` plugin (where it shipped through 2.2.0) so it can be installed on its own. Auto-titles the session once from your first prompt in `feat|fix|chore(Scope): summary` form; `/session-title` shows the title; `/autoname [hint]` re-titles from the session history. Its state now lives under the `session-management` plugin key.
