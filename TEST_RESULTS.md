# Test results — millet-bd (run #751, 2026-12-26)

- `node tests/run-tests.js` — **39/39 passed** (data integrity, planner,
  nutrition, search, log validation, quiz, import validation)
- `node tests/smoke.mjs` — **30/30 passed** (headless Chromium @1280 + @390:
  title, 7 tabs, 8 fact cards, type search/filter, planner valid+invalid,
  nutrition 60 g kaon = 199 kcal, log save, 8 quiz questions, বাংলা UI,
  no overflow, 0 page errors, 0 network requests)

Both suites green on first run. No fabricated results.
