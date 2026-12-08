# Gates: add the finished M.Sc. to the home page cover

OWNS: index.html, history/msc-2026-12/**

Scope: the cover facts on index.html gain one line for the finished M.Sc. (subject, top graduate, year from the CV and the Education section), before the MBA, with every existing site check still passing.

How to rerun: as history/GATES.md says (../ViciDesign at the pinned commit), then from this folder: node <unlazy>/scripts/gate-check.mjs history/msc-2026-12/GATES.md --cwd .

- [x] G0: this ledger states outcomes that can fail
  CHECK: node /root/.claude/skills/synced/dcbc5c36-f4ee-4c35-99d7-6a46ab2f6bf3_64fe58e5-e5a5-4447-bb79-61ebc9352f0e/unlazy/scripts/gate-lint.mjs history/msc-2026-12/GATES.md
  EXPECT: LINT OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=5dbb8f3f25033ab45b97ac87b2e0e705f83dae19bec877acae633a422deec6d9; exit=0; EXPECT=matched; output-sha256=29491b6d8d122d860020fd566c0b06d59cc88aba1906d83901a2978a8d9b26a2; output-bytes=391; shell=/bin/sh; cwd=/home/user/vip; path=ee0277eebe8f/16 entries

- [x] G1: the cover lists four facts, the M.Sc. in Big Data & Business Analytics, top graduate in 2023, before the MBA, with a Vici icon, matching the Education section, no dashes (negative control: main fails with 3 facts)
  CHECK: node history/msc-2026-12/check-msc.mjs
  EXPECT: GATE msc OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=fdc26363f2212851c996597bfa54072980ceeb21f693186e2e3ea71142b6433b; exit=0; EXPECT=matched; output-sha256=d9ef4c0e6ce0fdeff119a7afe3f0836ed1c72f2934a95b597431dd66d46a513d; output-bytes=12; shell=/bin/sh; cwd=/home/user/vip; path=ee0277eebe8f/16 entries

- [x] G2: check-page.mjs --website ends on PAGE OK for each of the three pages
  CHECK: node history/checks/site-checks.mjs check-page
  EXPECT: GATE check-page OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8d46395e9f5e495f26587b81fdbe8017b61a27f60ee14a37ef4822247d7e0647; exit=0; EXPECT=matched; output-sha256=7fcaa7d5697a979c67202f3e16d57a94c626bea8d42bced26755a79964eb0078; output-bytes=19; shell=/bin/sh; cwd=/home/user/vip; path=ee0277eebe8f/16 entries

- [x] G3: opened from disk at 320, 375, 768, 1280 × 720 and 1920 × 1080 px in light and dark, no sideways scroll, no console error, nothing loaded from another host
  CHECK: node history/checks/site-checks.mjs render
  EXPECT: GATE render OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3de84c897806126086130b6bdf8b26f1ca31ca0c3a4d7b1632b9e51a30241399; exit=0; EXPECT=matched; output-sha256=eb632c064dab3329f425944694ffdb0a7d6406defda55b2fae5aef83b84e08b7; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=ee0277eebe8f/16 entries

- [x] G4: the rendered pages pass Vici's byline, writing and short-form checks and name only Vici 2.0 classes
  CHECK: node history/checks/site-checks.mjs rendered-vici
  EXPECT: GATE rendered-vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a632433358f76d8d0693f9baaeb7f2f993f0829938cd47abc154a6d61e6e6b95; exit=0; EXPECT=matched; output-sha256=6f98123bc0dfa102370a0faaf737affac4e36ca80792ab671880269906a2caaf; output-bytes=22; shell=/bin/sh; cwd=/home/user/vip; path=ee0277eebe8f/16 entries

- [x] G5: byline, rel=author and rel=me links and profile addresses still match Vici's profile.json
  CHECK: node history/checks/site-checks.mjs links
  EXPECT: GATE links OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=b19198d9dd49c642565702c9c3d5407eb60bdf775fb3fbbe8005e206cee674ea; exit=0; EXPECT=matched; output-sha256=c6d771c1175578e8c72933b78807ad54dbbef7b37bea2c9232c1887250e84bac; output-bytes=14; shell=/bin/sh; cwd=/home/user/vip; path=ee0277eebe8f/16 entries

- [x] G6: MANUAL before and after screenshots of the home page at 1920 × 1080, 1280 × 720 and 375 px in both themes are attached to the pull request
  EVIDENCE: 24 screenshots (12 before, 12 after: whole screen and cover facts, 3 widths, 2 themes) on the private review page https://claude.ai/artifact/TUwSC1HYBPxCfhWpsoie9w, linked from the pull request; checked by eye on 8 Dec 2026
