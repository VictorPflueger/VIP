# Gates: add the Feinplaner and Fplo Lotse cards to the prototypes page

OWNS: data/prototypes.js, js/site.js, index.html, prototypes.html, articles.html, data-science-ai.html, topic.html, vici-design.html, README.md, history/checks/site-checks.mjs, history/fpe-fplo-2026-12/**

Scope: Victor's two new prototypes, Feinplaner (https://victorpflueger.github.io/FPE-Prototyp/) and Fplo Lotse (https://victorpflueger.github.io/FPLO-Prototyp/), get a card each at the end of the functional part of prototypes.html, with name, page icon and claims read from their own repositories, the German names marked lang="de", a Source code link to each repository, and every existing site check still passing with 16 cards.

How to rerun: as history/GATES.md says (../ViciDesign at the pinned commit bc5a0e6 or its path in VICI_DIR, every prototype's repository in ../protos or PROTOS_DIR, FPE-Prototyp and FPLO-Prototyp included), with PLAYWRIGHT_MODULE set if Playwright is not in npm's global folder. Then, from this folder: node <unlazy>/scripts/gate-check.mjs history/fpe-fplo-2026-12/GATES.md --cwd .

- [x] G0: this ledger states outcomes that can fail
  CHECK: node /root/.claude/skills/synced/dcbc5c36-f4ee-4c35-99d7-6a46ab2f6bf3_64fe58e5-e5a5-4447-bb79-61ebc9352f0e/unlazy/scripts/gate-lint.mjs history/fpe-fplo-2026-12/GATES.md
  EXPECT: LINT OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=edc2167731367e4284b2f375006489ffe5ac054a7bafc5584b7b893c68b1efdf; exit=0; EXPECT=matched; output-sha256=4c9e1e963670c133cb42f1420ed3a787aae60853961114f29c9895df1f00990e; output-bytes=422; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G1: the Feinplaner and Fplo Lotse cards show each prototype's own name (marked lang="de"), page icon (timetable, memo) and claims, link to the live prototype and its repository, sit last among the functional cards in that order, say the prototype is in German, and render in light and dark at 375 px with targets of at least 40 px and no console error (negative controls: main has no cards; a wrong icon or a missing lang fails)
  CHECK: node history/fpe-fplo-2026-12/check-cards.mjs
  EXPECT: GATE fpe-fplo OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=2be4974fcbefd6f2ce800cc68fdeaf94229078ce673b80be8c8c5736f65663bf; exit=0; EXPECT=matched; output-sha256=fda25cef5ed962835002f0d1594a594d68c30635b5dd6f260e408a817e19cb13; output-bytes=17; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G1b: README.md and the data file's header both explain the new lang field
  CHECK: node history/fpe-fplo-2026-12/check-docs.mjs
  EXPECT: LANG DOCUMENTED
  EVIDENCE: automatic-evidence=v1; definition-sha256=2b1836a0ab21cd203652e1f577b95fd602696772ace17d06383cd8df10381951; exit=0; EXPECT=matched; output-sha256=a163868d880436781a6b4c0c4688f62f03da32fcb24f33deee844cb5f945c833; output-bytes=16; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G2: every card's icon matches its prototype's page icon, 12 functional and 4 methodological cards, and the home page counts 16
  CHECK: node history/checks/site-checks.mjs prototypes
  EXPECT: GATE prototypes OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3267d4482afae75fbe02233a96efa5d4f5bae892988b3a404d0369c65da041a7; exit=0; EXPECT=matched; output-sha256=681b4f4ffdc963fdd42b0d6b349ed2aa5f8a1af6db0d63473deb0c045db4c4c4; output-bytes=19; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G3: every card that was there before is unchanged, Feinplaner and Fplo Lotse are the only cards added since Reefer Watch, and the home page keeps every fact
  CHECK: node history/checks/site-checks.mjs content
  EXPECT: GATE content OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=dae8a5ae073cc612a575822b1df376ea97f991313171d2d16d8b3788421ec688; exit=0; EXPECT=matched; output-sha256=ecb0673cc7867e5e99a77763369791e58b898b3a5f3ca7722780c8006b65dc74; output-bytes=16; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G4: check-page.mjs --website ends on PAGE OK for every page
  CHECK: node history/checks/site-checks.mjs check-page
  EXPECT: GATE check-page OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8d46395e9f5e495f26587b81fdbe8017b61a27f60ee14a37ef4822247d7e0647; exit=0; EXPECT=matched; output-sha256=7fcaa7d5697a979c67202f3e16d57a94c626bea8d42bced26755a79964eb0078; output-bytes=19; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G5: opened from disk at 320, 375, 768, 1280 × 720 and 1920 × 1080 px in light and dark, no sideways scroll, no console error, nothing loaded from another host
  CHECK: node history/checks/site-checks.mjs render
  EXPECT: GATE render OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3de84c897806126086130b6bdf8b26f1ca31ca0c3a4d7b1632b9e51a30241399; exit=0; EXPECT=matched; output-sha256=eb632c064dab3329f425944694ffdb0a7d6406defda55b2fae5aef83b84e08b7; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G6: the rendered pages pass Vici's byline, writing and short-form checks and name only Vici 2.0 classes
  CHECK: node history/checks/site-checks.mjs rendered-vici
  EXPECT: GATE rendered-vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a632433358f76d8d0693f9baaeb7f2f993f0829938cd47abc154a6d61e6e6b95; exit=0; EXPECT=matched; output-sha256=6f98123bc0dfa102370a0faaf737affac4e36ca80792ab671880269906a2caaf; output-bytes=22; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G7: the site's own words pass the writing check (British English, no dashes as punctuation, units)
  CHECK: node history/checks/site-checks.mjs writing
  EXPECT: GATE writing OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3d8004c05c138c3c5caa71183824385460b8bbfd7986570705afe56766b91c71; exit=0; EXPECT=matched; output-sha256=f069dd8195386359ec1d8c6de0bccdf35d47a4fc85cd73471307492654bdf90e; output-bytes=16; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G8: byline, rel=author and rel=me links still match Vici's profile.json, and no link points to this site's repository
  CHECK: node history/checks/site-checks.mjs links
  EXPECT: GATE links OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=b19198d9dd49c642565702c9c3d5407eb60bdf775fb3fbbe8005e206cee674ea; exit=0; EXPECT=matched; output-sha256=c6d771c1175578e8c72933b78807ad54dbbef7b37bea2c9232c1887250e84bac; output-bytes=14; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G9: the strict content security policy holds on every page
  CHECK: node history/checks/site-checks.mjs policy
  EXPECT: GATE policy OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=bf84bcb49cc8eba1f0f4437c14b8a737e8e72271b8b8b58c1a80f31b3c34b777; exit=0; EXPECT=matched; output-sha256=8f7fb5d5bafc191fd70971f327a3540b22be3dfbb506212c57923cfdb59f7b4e; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G10: every page works by keyboard alone with visible focus
  CHECK: node history/checks/site-checks.mjs keyboard
  EXPECT: GATE keyboard OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7fd8642178882cd390b4a5940e3f2bb93e024b01fd904721c203336668058ac0; exit=0; EXPECT=matched; output-sha256=4bd0d0d99abd5c936dc2677be89c124300e7c9bd41dc48a7581de1408f93d914; output-bytes=17; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G11: every page holds still with reduced motion
  CHECK: node history/checks/site-checks.mjs motion
  EXPECT: GATE motion OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=55fee978824fa23e364abc72b5ba0bf8a33dd33ca00f96f7a68eb531290f2f04; exit=0; EXPECT=matched; output-sha256=cbd47dc51a389e681d9093ecfb72894bb614d7063643f8abdc6d55d5c4e8ce7a; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G12: no Vici 1.x name left, README still states the icon rule, and the site shows no screenshots of prototypes
  CHECK: node history/checks/site-checks.mjs no-1x && node history/checks/site-checks.mjs readme && node history/checks/site-checks.mjs no-images
  EXPECT: GATE no-images OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=cafb9e8398c85ca68cfeaa83c57d60a16a26bb2b8c62e62f52d2288854ec10cf; exit=0; EXPECT=matched; output-sha256=013bb96c1704050a5a2e26a6a456e1ecfb7ef8151a7fe60d0d5d2227e9dedb2e; output-bytes=47; shell=/bin/sh; cwd=/home/user/vip; path=63e04d2405bb/16 entries

- [x] G13: MANUAL before and after screenshots of the prototypes page and the home page at 1920 × 1080, 1280 × 720 and 375 px in both themes are linked from the pull request
  EVIDENCE: 24 screenshots (12 before, 12 after: 2 pages, 3 widths, 2 themes) on the private review page https://claude.ai/artifact/BER3zJk4sN2qAUbZ9oo85a, linked from the pull request; checked by eye on 10 Dec 2026
