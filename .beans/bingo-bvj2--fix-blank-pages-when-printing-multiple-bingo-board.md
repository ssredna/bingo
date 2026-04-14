---
# bingo-bvj2
title: Fix blank pages when printing multiple bingo boards
status: completed
type: bug
priority: normal
created_at: 2026-04-14T12:56:57Z
updated_at: 2026-04-14T13:09:32Z
parent: bingo-bjye
---

Fix the print stylesheet so every generated bingo board renders on its own printed page.

## Todo

- [x] Adjust print layout to avoid grid pagination issues
- [x] Ensure each printed page contains one board
- [x] Verify formatting and checks after the fix

## Summary of Changes

Replaced the print path with a dedicated print-only table layout instead of reusing the on-screen card grid. Verified in Chromium print media that the screen board list is hidden, the print-only pages are visible, and four generated boards render as four separate printable pages.
