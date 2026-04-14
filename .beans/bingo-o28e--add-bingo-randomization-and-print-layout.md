---
# bingo-o28e
title: Add bingo randomization and print layout
status: completed
type: task
priority: normal
created_at: 2026-04-14T12:44:59Z
updated_at: 2026-04-14T12:50:36Z
parent: bingo-bjye
---

Implement deterministic board-building rules and a print-friendly layout.

## Todo

- [x] Add statement parsing and shuffle helpers
- [x] Ensure boards avoid duplicate statements when possible
- [x] Add print styling so each board fits on a page

## Summary of Changes

Added reusable bingo parsing and board-generation helpers, including the no-duplicates-per-board behavior when enough statements are available, and print styling that keeps each board on its own page.
