---
# bingo-ae3o
title: Keep printed bingo tiles square
status: completed
type: bug
priority: normal
created_at: 2026-04-14T13:50:39Z
updated_at: 2026-04-14T14:01:26Z
---

## Goal
Ensure bingo tiles print as squares instead of stretched rectangles.

## Todo
- [x] Inspect current print grid sizing
- [x] Update styles so printed tiles remain square
- [x] Verify the app still builds and print layout is stable

## Summary of Changes
Replaced the print-only table layout with a 5-column CSS grid so each printed tile keeps a 1:1 aspect ratio and stays square. Verified the fix with npm run check, npm run build, and a Chromium print-media measurement that reported a 256x256 cell. 
