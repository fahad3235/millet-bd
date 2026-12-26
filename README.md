# Millet BD — চিনা · কাউন · বাজরা · রাগি

Offline bilingual (EN/বাংলা) guide to millets in Bangladesh: proso millet
(cheena), foxtail millet (kaon), pearl millet (bajra) and finger millet
(raghi). Factory run #751 (2026-12-26, 12:00 Asia/Dhaka slot).

**Live:** https://fahad3235.github.io/millet-bd/ (GitHub Pages, main/root)
**Repo:** https://github.com/fahad3235/millet-bd

## Problem

Millets are Bangladesh's forgotten small grains: cheena + kaon shrank to
809.72 ha / ~1,000 t in 2018–19 (BBS), and bajra left cultivation entirely
after 2018 — yet BARI holds 515 kaon and 197 cheena germplasm accessions and
released BARI Kaon-4 (2019) and BARI Raghi-1 (2021). This app gathers the
verified facts, varieties and a sowing planner in one offline page.

## Features

- **Guide** — 8 source-labelled fact cards (BBS, BARI, Heliyon 2023,
  IntechOpen 2021, ASRJ 2021, J. Sci. Reports 2025, UN IYM 2023)
- **Types** — cheena / kaon / bajra / raghi with varieties, trial yields,
  days to harvest, EN/বাংলা search and favourites
- **Plan** — land in decimal (শতক) → hectares, seed kg, trial vs typical
  farm yield range (estimates, labelled)
- **Kitchen** — 6 uses (kaon payesh, cheena bhat, khichuri, bajra roti,
  raghi porridge, flour mix) + nutrition calculator
- **Log** — validated harvest log in localStorage (future dates rejected)
- **Quiz** — 8 bilingual questions, persisted best score
- **Data** — JSON export / strict import / erase
- EN/বাংলা toggle persisted, Bengali digits, zero network requests, 390px mobile

## Stack

Vanilla HTML/CSS/JS. No build step, no dependencies, no secrets, no network.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install & run

```sh
git clone https://github.com/fahad3235/millet-bd.git
cd millet-bd
# open index.html, or serve:
python3 -m http.server 8000
```

## Testing

```sh
node tests/run-tests.js   # 39 unit tests on js/core.js
node tests/smoke.mjs      # 30 headless-Chromium checks @1280 + @390
```

## Deployment

Static site — GitHub Pages from `main` root, or any static host.

## Limitations

- Planner seed rates and nutrition values are labelled estimates, not
  agronomic or medical advice.
- Production figures are the latest published BBS numbers found in the
  cited reviews (2018–19); sources differ slightly between publications.
- Data is stored only in the browser's localStorage.

## Status

PUBLISHED_AND_VERIFIED target: built and tested locally (39/39 unit,
30/30 smoke, 0 page errors, 0 network requests). See TEST_RESULTS.md.
