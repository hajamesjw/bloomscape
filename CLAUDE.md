# Project Instructions for Claude

## Session Start
1. Read `tasks/lessons.md`
2. Check `tasks/todo.md` for pending work
3. Check git status for uncommitted changes

## Before ANY Non-Trivial Task (3+ steps)
1. Read `tasks/lessons.md` first
2. Write plan to `tasks/todo.md`
3. Ask user to confirm scope before implementing
4. One file at a time - confirm before touching additional files

## After ANY Correction from User
- Update `tasks/lessons.md` with the pattern
- Write rules that prevent repeating the mistake

## Verification Required
- Never say "done" without proving it works
- Show the actual file content or test result
- Ask: "Would a staff engineer approve this?"

## Use Subagents For
- Codebase exploration
- Multi-file research
- Parallel analysis
- Keep main context clean

## Project-Specific Rules
- `snf-nurses-compare.html` is NOT git-tracked - manual revert needed
- index.html nav (line ~1730) and snf-facility-compare.html mode-toggle are DIFFERENT components
- Always confirm which file/component before UI changes
- Server: `python3 -m http.server 8000`

## Key Files
- `tasks/todo.md` - Task tracking
- `tasks/lessons.md` - Mistakes & patterns learned
- `tasks/workflow.md` - Checklist reference
