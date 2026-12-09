# Gates: a Vici Design System tab on the site, 9 Dec 2026

OWNS: index.html, prototypes.html, articles.html, data-science-ai.html, topic.html, vici-design.html, css/**, js/**, README.md, history/**

Scope: Victor asked for a new tab about ViciDesign: what it is at a high level, its core functions, and a link to it. He answered that the tab links to ViciDesign only through buttons, the repository through one button like the LinkedIn one. Facts come from ViciDesign main e9d245c (PR 70 merged, five starters); the site's own vici/ copy stays at bc5a0e6. Nothing merges until Victor says so.

How to rerun: from the site's folder, with ViciDesign main (e9d245c or later) in VICI_MAIN (here ../ViciDesign), the pinned bc5a0e6 clone in VICI_DIR (here ../vici-pin), and Playwright in PLAYWRIGHT_MODULE (here /opt/node22/lib/node_modules/playwright). PROTOS_DIR is not needed by these gates.

- [x] T1: every page links the tab in header and footer with the label "Vici Design System", only the tab marks it current, and the header's links keep one row at 1024, 1280 and 1920 px
  CHECK: node history/vici-tab-2026-12/check-vici-tab.mjs nav
  EXPECT: GATE nav OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=52c00ed2c1fa3915464df6f2df5124a550886bf3aa4994c67e703208807b1929; exit=0; EXPECT=matched; output-sha256=8a7b29e1b6df53adf7949e5fd277bc7433a88a68cd3ebafb01b157652989229e; output-bytes=12; shell=/bin/sh; cwd=/home/user/VIP; path=41cb66e27718/16 entries

- [x] T2: the tab's figures (icons, starters, colour pairs, themes) equal what ViciDesign main measures, and it names all five starters and the four themes
  CHECK: node history/vici-tab-2026-12/check-vici-tab.mjs facts
  EXPECT: GATE facts OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=65d42a6a6fd57c4dafb7bcc83d47e34f9089aa5e0e729bf5a034e147e7dece51; exit=0; EXPECT=matched; output-sha256=5fb686441b30f16e009ead0a0baf94b365753ec4fb9b0611915ba7d00098d577; output-bytes=14; shell=/bin/sh; cwd=/home/user/VIP; path=41cb66e27718/16 entries

- [x] T3: the tab links the docs and the repository only through buttons, the repository exactly once as a secondary large button with GitHub's mark; no other page links the repository
  CHECK: node history/vici-tab-2026-12/check-vici-tab.mjs links
  EXPECT: GATE links OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=0d1a97d8ea1b028c6e21563ebaf5fd868c0fd00b37455cb412c75ffe292a327f; exit=0; EXPECT=matched; output-sha256=c6d771c1175578e8c72933b78807ad54dbbef7b37bea2c9232c1887250e84bac; output-bytes=14; shell=/bin/sh; cwd=/home/user/VIP; path=41cb66e27718/16 entries

- [x] T4: Vici's check-page.mjs --website ends on PAGE OK for all six pages
  CHECK: node history/checks/site-checks.mjs check-page
  EXPECT: GATE check-page OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8d46395e9f5e495f26587b81fdbe8017b61a27f60ee14a37ef4822247d7e0647; exit=0; EXPECT=matched; output-sha256=7fcaa7d5697a979c67202f3e16d57a94c626bea8d42bced26755a79964eb0078; output-bytes=19; shell=/bin/sh; cwd=/home/user/VIP; path=41cb66e27718/16 entries

- [x] T5: the site-wide gates hold on all six pages: rendering at 320 to 1920 px in light and dark from disk, rendered Vici checks, byline and profile links, security policy, writing, keyboard and reduced motion
  CHECK: node history/checks/site-checks.mjs render && node history/checks/site-checks.mjs rendered-vici && node history/checks/site-checks.mjs links && node history/checks/site-checks.mjs policy && node history/checks/site-checks.mjs writing && node history/checks/site-checks.mjs keyboard && node history/checks/site-checks.mjs motion
  EXPECT: GATE motion OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=0413dcb28239bf24195b837976f92d84a2771d715fed686400e3be827e915cd8; exit=0; EXPECT=matched; output-sha256=e9e85281d7f8c0b99a13cf87b42188d5c80afdd46cb0b51d4f14832c3d3ec01d; output-bytes=114; shell=/bin/sh; cwd=/home/user/VIP; path=41cb66e27718/16 entries

- [x] T6: vici/ is still the pinned commit byte for byte, no Vici 1.x name crept in, no image committed, the home page, prototypes and articles keep their content, and nothing in data/, documents/ or js/ changed against main (so the prototype cards, whose icon gate needs the prototypes' clones, are untouched)
  CHECK: node history/checks/site-checks.mjs vici && node history/checks/site-checks.mjs no-1x && node history/checks/site-checks.mjs no-images && node history/checks/site-checks.mjs content && node history/checks/site-checks.mjs articles && git diff --quiet db329bd -- data documents js vici && echo DATA UNCHANGED
  EXPECT: DATA UNCHANGED
  EVIDENCE: automatic-evidence=v1; definition-sha256=c574be4ebbe8311c29efe9a42e1c99b6fe0a90f4a3dd68ddefe6d8536f5e3c23; exit=0; EXPECT=matched; output-sha256=7e845aa3e73c3935d7f2e8056e64f77455c5b16ca8a3c4134f46e14ac1f95307; output-bytes=93; shell=/bin/sh; cwd=/home/user/VIP; path=41cb66e27718/16 entries

- [x] T7: README.md says how to keep the tab's figures true
  CHECK: node history/vici-tab-2026-12/check-vici-tab.mjs readme
  EXPECT: GATE readme OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=35ae82463d7f5f2757f634221a4291d452dac9cab47877dcb09534b4fa9af7b9; exit=0; EXPECT=matched; output-sha256=4539b43cef9de3f95fdf9b0e38cae22400474d3d415ee90b83c337069a5f2f6b; output-bytes=15; shell=/bin/sh; cwd=/home/user/VIP; path=41cb66e27718/16 entries

- [x] T10: Impeccable's detector finds nothing in the tab's page and site.css
  CHECK: node history/vici-tab-2026-12/detect.mjs
  EXPECT: DETECT OK 0 findings
  EVIDENCE: automatic-evidence=v1; definition-sha256=94333b02b4c6fdaaf612511a23b67271bc86bab2a03a36fc20b6645c32aae8c8; exit=0; EXPECT=matched; output-sha256=48408925523a77b99a351bfce23e8b2258c540f65aae26c39962357710f8c113; output-bytes=21; shell=/bin/sh; cwd=/home/user/VIP; path=41cb66e27718/16 entries

- [x] T8: (manual) the review lenses were applied to the tab's screenshots and markup (impeccable critique, unslop, accessibility review, UX heuristics, refactoring UI, genjutsu design audit, Steve Jobs cold look, code review) and what they found is fixed or listed in the pull request
  EVIDENCE: manual, 9 Dec 2026: applied by eye on full-page screenshots at 375 and 1280 px in both themes and on the diff; only Impeccable's detector ran as a tool (T10). Found and fixed: a double gap in the GitHub button's label, five unexplained short forms (HTML, CSS, WCAG, AA, BI) caught by check-page, and a vague lead under What it does. Accessibility, focus, targets, reflow and motion are measured by T5.

- [x] T9: (manual) the pull request shows before and after screenshots of the changed pages at 1920 x 1080, 1280 x 720 and 375 px in both themes, lists the skills used and what they found, the gate result and the "For Vici" list; Victor is asked before any merge
  EVIDENCE: manual, 9 Dec 2026: PR #22 https://github.com/VictorPflueger/VIP/pull/22 opened, assigned to Victor, not merged; 66 first-view screenshots (five existing pages before and after, the new page after) at 1920 x 1080, 1280 x 720 and 375 px in light and dark plus two full pages, on the private review page https://claude.ai/artifact/BmiqLvu233MmVddhysjQ8Q linked from the PR body with the gate result, skills used and the For Vici list. Merge waits for Victor.
