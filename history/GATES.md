# Gates: rebuild the personal site on Vici 2.0

OWNS: index.html, prototypes.html, articles.html, css/**, js/**, data/**, vici/**, README.md, history/**

Scope: the three pages rebuilt from Vici 2.0's landing starter on a pinned copy of Vici, with every fact kept, every Vici check passing, merged into main and served live.

How to rerun: clone VictorPflueger/ViciDesign at the commit vici/README.md names into ../ViciDesign, and, for G7, every prototype's repository into ../protos (see history/checks/README.md). Then, from this folder: node <unlazy>/scripts/gate-check.mjs history/GATES.md --cwd .

- [ ] G0: this ledger states outcomes that can fail
  CHECK: node /root/.claude/skills/synced/dcbc5c36-f4ee-4c35-99d7-6a46ab2f6bf3_64fe58e5-e5a5-4447-bb79-61ebc9352f0e/unlazy/scripts/gate-lint.mjs history/GATES.md
  EXPECT: LINT OK
  EVIDENCE: pending

- [ ] G1: vici/ holds the pinned ViciDesign commit's dist/ and assets/ byte for byte, its tokens say 2.0.0 and vici/README.md names the commit
  CHECK: node history/checks/site-checks.mjs vici
  EXPECT: GATE vici OK
  EVIDENCE: pending

- [ ] G2: check-page.mjs --website ends on PAGE OK for each of the three pages
  CHECK: node history/checks/site-checks.mjs check-page
  EXPECT: GATE check-page OK
  EVIDENCE: pending

- [ ] G3: no Vici 1.x name, face, tone or hexagon is left in the site's own files, scripts and data included (negative control: the base commit fails)
  CHECK: node history/checks/site-checks.mjs no-1x
  EXPECT: GATE no-1x OK
  EVIDENCE: pending

- [ ] G4: opened from disk at 320, 375, 768, 1280 × 720 and 1920 × 1080 px in light and dark, no page scrolls sideways, logs a console error or warning, or requests anything but its own files
  CHECK: node history/checks/site-checks.mjs render
  EXPECT: GATE render OK
  EVIDENCE: pending

- [ ] G5: the pages as rendered, cards and entries included, pass Vici's byline, writing and short-form checks and name only Vici 2.0 classes
  CHECK: node history/checks/site-checks.mjs rendered-vici
  EXPECT: GATE rendered-vici OK
  EVIDENCE: pending

- [ ] G6: every page ends with the byline (LinkedIn and the site's own home page, both rel=author, the globe icon); footer and contact profile links take rel=me; every profile address equals ViciDesign's src/brand/profile.json; no link to this site's repository
  CHECK: node history/checks/site-checks.mjs links
  EXPECT: GATE links OK
  EVIDENCE: pending

- [ ] G7: the prototypes page shows 13 cards, 9 functional then 4 methodological in file order, each with its Source code link and with the page icon read from its prototype's repository (2.0 names for renamed icons)
  CHECK: node history/checks/site-checks.mjs prototypes
  EXPECT: GATE prototypes OK
  EVIDENCE: pending

- [ ] G8: the articles page shows the 4 entries grouped by year, newest first, and an event dated in the future is marked Upcoming
  CHECK: node history/checks/site-checks.mjs articles
  EXPECT: GATE articles OK
  EVIDENCE: pending

- [ ] G9: every fact of the base home page (figures, fields of work, career, education, recognition, documents, portrait) is on the new home page, and the data files differ from the base only in the two renamed icons
  CHECK: node history/checks/site-checks.mjs content
  EXPECT: GATE content OK
  EVIDENCE: pending

- [ ] G10: lang="en-GB" on every page, titles and og:title use a middle dot, no dash as punctuation and no straight quote in the visible text or the data, no American spelling from the list
  CHECK: node history/checks/site-checks.mjs writing
  EXPECT: GATE writing OK
  EVIDENCE: pending

- [ ] G11: every page keeps the strict content security policy, loads only relative files and has no inline script but structured data, no style attribute and no cookie; site.css declares no colour, font or Vici custom property of its own
  CHECK: node history/checks/site-checks.mjs policy
  EXPECT: GATE policy OK
  EVIDENCE: pending

- [ ] G12: by keyboard alone the skip link comes first, every link and button takes the focus with a visible 2 px outline, and every target is at least 40 px high, in light and dark at 1280 and 375 px
  CHECK: node history/checks/site-checks.mjs keyboard
  EXPECT: GATE keyboard OK
  EVIDENCE: pending

- [ ] G13: with reduced motion nothing animates on load, on the theme switch or on opening the phone menu
  CHECK: node history/checks/site-checks.mjs motion
  EXPECT: GATE motion OK
  EVIDENCE: pending

- [ ] G14: README.md is true for 2.0: names the pinned commit, documents every card field site.js reads and the icon rule, and mentions no 1.x look
  CHECK: node history/checks/site-checks.mjs readme
  EXPECT: GATE readme OK
  EVIDENCE: pending

- [ ] G15: no screenshot or other image is committed outside vici/ and documents/
  CHECK: node history/checks/site-checks.mjs no-images
  EXPECT: GATE no-images OK
  EVIDENCE: pending

- [ ] G16: the review lenses (impeccable audit and critique, unslop, accessibility review, UX heuristics, refactoring-ui, genjutsu design audit, Steve Jobs review, code review, verification) ran and each finding is fixed or listed in the pull request
  EVIDENCE: pending

- [ ] G17: the pull request against main carries before and after screenshots of each page at 1920 × 1080 and 375 px in light and dark, this ledger's result, the skills and findings and the For Vici list
  EVIDENCE: pending

- [ ] G18: after the merge, the live site serves main's index.html, prototypes.html and articles.html byte for byte
  CHECK: node history/checks/site-checks.mjs live
  EXPECT: GATE live OK
  EVIDENCE: pending
