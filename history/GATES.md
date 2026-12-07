# Gates: rebuild the personal site on Vici 2.0

OWNS: index.html, prototypes.html, articles.html, css/**, js/**, data/**, vici/**, README.md, history/**

Scope: the three pages rebuilt from Vici 2.0's landing starter on a pinned copy of Vici, with every fact kept, every Vici check passing, merged into main and served live.

How to rerun: clone VictorPflueger/ViciDesign at the commit vici/README.md names into ../ViciDesign, and, for G7, every prototype's repository into ../protos (see history/checks/README.md). Then, from this folder: node <unlazy>/scripts/gate-check.mjs history/GATES.md --cwd .

- [x] G0: this ledger states outcomes that can fail
  CHECK: node /root/.claude/skills/synced/dcbc5c36-f4ee-4c35-99d7-6a46ab2f6bf3_64fe58e5-e5a5-4447-bb79-61ebc9352f0e/unlazy/scripts/gate-lint.mjs history/GATES.md
  EXPECT: LINT OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=e636acd1b8197d687ea4dc5f5c1959f012f636d922afe0019f9bf2fce2919e04; exit=0; EXPECT=matched; output-sha256=dcb0a9c106177e62e068a52098e5f01449ba420b8f50fff8e1e5feec6322c05f; output-bytes=553; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G1: vici/ holds the pinned ViciDesign commit's dist/ and assets/ byte for byte, its tokens say 2.0.0 and vici/README.md names the commit
  CHECK: node history/checks/site-checks.mjs vici
  EXPECT: GATE vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=73ea5de13452e3b95042a315e75745fa74372f431603d45b59dfffe599037670; exit=0; EXPECT=matched; output-sha256=c9b33e172cbff3154820a770f427c9e7c0d7840edf01e90384357a56f59cf3eb; output-bytes=13; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G2: check-page.mjs --website ends on PAGE OK for each of the three pages
  CHECK: node history/checks/site-checks.mjs check-page
  EXPECT: GATE check-page OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8d46395e9f5e495f26587b81fdbe8017b61a27f60ee14a37ef4822247d7e0647; exit=0; EXPECT=matched; output-sha256=7fcaa7d5697a979c67202f3e16d57a94c626bea8d42bced26755a79964eb0078; output-bytes=19; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G3: no Vici 1.x name, face, tone or hexagon is left in the site's own files, scripts and data included (negative control: the base commit fails)
  CHECK: node history/checks/site-checks.mjs no-1x
  EXPECT: GATE no-1x OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=ff3dcc25b01866616d348f57b30fe640557e60e2a185cd7893ea16018c79bcb9; exit=0; EXPECT=matched; output-sha256=f180134be2a9b544dc837b81f18b9eca09b316be0bafce14fe4a881b782f0f59; output-bytes=14; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G4: opened from disk at 320, 375, 768, 1280 × 720 and 1920 × 1080 px in light and dark, no page scrolls sideways, logs a console error or warning, or requests anything but its own files
  CHECK: node history/checks/site-checks.mjs render
  EXPECT: GATE render OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3de84c897806126086130b6bdf8b26f1ca31ca0c3a4d7b1632b9e51a30241399; exit=0; EXPECT=matched; output-sha256=eb632c064dab3329f425944694ffdb0a7d6406defda55b2fae5aef83b84e08b7; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G5: the pages as rendered, cards and entries included, pass Vici's byline, writing and short-form checks and name only Vici 2.0 classes
  CHECK: node history/checks/site-checks.mjs rendered-vici
  EXPECT: GATE rendered-vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a632433358f76d8d0693f9baaeb7f2f993f0829938cd47abc154a6d61e6e6b95; exit=0; EXPECT=matched; output-sha256=6f98123bc0dfa102370a0faaf737affac4e36ca80792ab671880269906a2caaf; output-bytes=22; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G6: every page ends with the byline (LinkedIn and the site's own home page, both rel=author, the globe icon); footer and contact profile links take rel=me; every profile address equals ViciDesign's src/brand/profile.json; no link to this site's repository
  CHECK: node history/checks/site-checks.mjs links
  EXPECT: GATE links OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=b19198d9dd49c642565702c9c3d5407eb60bdf775fb3fbbe8005e206cee674ea; exit=0; EXPECT=matched; output-sha256=c6d771c1175578e8c72933b78807ad54dbbef7b37bea2c9232c1887250e84bac; output-bytes=14; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G7: the prototypes page shows 13 cards, 9 functional then 4 methodological in file order, each with its Source code link and with the page icon read from its prototype's repository (2.0 names for renamed icons)
  CHECK: node history/checks/site-checks.mjs prototypes
  EXPECT: GATE prototypes OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3267d4482afae75fbe02233a96efa5d4f5bae892988b3a404d0369c65da041a7; exit=0; EXPECT=matched; output-sha256=681b4f4ffdc963fdd42b0d6b349ed2aa5f8a1af6db0d63473deb0c045db4c4c4; output-bytes=19; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G8: the articles page shows the 4 entries grouped by year, newest first, and an event dated in the future is marked Upcoming
  CHECK: node history/checks/site-checks.mjs articles
  EXPECT: GATE articles OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=21e691791b482b8fdf1866bfdb9a85f8cf105a072c0ffbe5ef1c0f82543ebb86; exit=0; EXPECT=matched; output-sha256=bc68a9dc5496eb8cd3e16378bb533492bad0b021fab05127d166f60d303908de; output-bytes=17; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G9: every fact of the base home page (figures, fields of work, career, education, recognition, documents, portrait) is on the new home page, and the data files differ from the base only in the two renamed icons
  CHECK: node history/checks/site-checks.mjs content
  EXPECT: GATE content OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=dae8a5ae073cc612a575822b1df376ea97f991313171d2d16d8b3788421ec688; exit=0; EXPECT=matched; output-sha256=ecb0673cc7867e5e99a77763369791e58b898b3a5f3ca7722780c8006b65dc74; output-bytes=16; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G10: lang="en-GB" on every page, titles and og:title use a middle dot, no dash as punctuation and no straight quote in the visible text or the data, no American spelling from the list
  CHECK: node history/checks/site-checks.mjs writing
  EXPECT: GATE writing OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3d8004c05c138c3c5caa71183824385460b8bbfd7986570705afe56766b91c71; exit=0; EXPECT=matched; output-sha256=f069dd8195386359ec1d8c6de0bccdf35d47a4fc85cd73471307492654bdf90e; output-bytes=16; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G11: every page keeps the strict content security policy, loads only relative files and has no inline script but structured data, no style attribute and no cookie; site.css declares no colour, font or Vici custom property of its own
  CHECK: node history/checks/site-checks.mjs policy
  EXPECT: GATE policy OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=bf84bcb49cc8eba1f0f4437c14b8a737e8e72271b8b8b58c1a80f31b3c34b777; exit=0; EXPECT=matched; output-sha256=8f7fb5d5bafc191fd70971f327a3540b22be3dfbb506212c57923cfdb59f7b4e; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G12: by keyboard alone the skip link comes first, every link and button takes the focus with a visible 2 px outline, and every target is at least 40 px high, in light and dark at 1280 and 375 px
  CHECK: node history/checks/site-checks.mjs keyboard
  EXPECT: GATE keyboard OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7fd8642178882cd390b4a5940e3f2bb93e024b01fd904721c203336668058ac0; exit=0; EXPECT=matched; output-sha256=4bd0d0d99abd5c936dc2677be89c124300e7c9bd41dc48a7581de1408f93d914; output-bytes=17; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G13: with reduced motion nothing animates on load, on the theme switch or on opening the phone menu
  CHECK: node history/checks/site-checks.mjs motion
  EXPECT: GATE motion OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=55fee978824fa23e364abc72b5ba0bf8a33dd33ca00f96f7a68eb531290f2f04; exit=0; EXPECT=matched; output-sha256=cbd47dc51a389e681d9093ecfb72894bb614d7063643f8abdc6d55d5c4e8ce7a; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G14: README.md is true for 2.0: names the pinned commit, documents every card field site.js reads and the icon rule, and mentions no 1.x look
  CHECK: node history/checks/site-checks.mjs readme
  EXPECT: GATE readme OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=29dbc18ceb453f756deccdac003ef0bc0d4af3481e00ea453e63973bc6abc2ff; exit=0; EXPECT=matched; output-sha256=4539b43cef9de3f95fdf9b0e38cae22400474d3d415ee90b83c337069a5f2f6b; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G15: no screenshot or other image is committed outside vici/ and documents/
  CHECK: node history/checks/site-checks.mjs no-images
  EXPECT: GATE no-images OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=6d38cd1eac22b89e6dc609bcc2aaefea090450f875c45e4bcd6f7565fab7f92e; exit=0; EXPECT=matched; output-sha256=259ea46155d400c2aa18720d8ebfaeb34dff4bbed469677f69f8983b3eac576b; output-bytes=18; shell=/bin/sh; cwd=/home/user/vip; path=94b7354a471c/16 entries

- [x] G16: the review lenses (impeccable audit and critique, unslop, accessibility review, UX heuristics, refactoring-ui, genjutsu design audit, Steve Jobs review, code review, verification) ran and each finding is fixed or listed in the pull request
  EVIDENCE: 7 Dec 2026, run in the build thread. impeccable detector: one cramped-padding hit on .site-cover, a false positive (subgrid edge column). Accessibility: contrast script OK for every text pair in both themes; keyboard gate G12. unslop: no slop signs. UX heuristics: trunk test passes on all three pages (brand, aria-current, page title), one primary action per view. refactoring-ui: 8 of 8 diagnostic rows. Steve Jobs review: 9 of 10, the 404 page is GitHub's own. humanizer: no tells in the new text. code-review: 1 important (theme button visible without scripts) and 5 nits, all fixed in b747e6d. genjutsu audit.py: hover without transition fixed in eb548d1; reduced motion handled by Vici's tokens (G13); the setTimeout moves focus, it animates nothing; middle-dot runs are Vici's meta style.

- [x] G17: the pull request against main carries before and after screenshots of each page at 1920 × 1080 and 375 px in light and dark, this ledger's result, the skills and findings and the For Vici list
  EVIDENCE: 7 Dec 2026, pull request #15 (https://github.com/VictorPflueger/VIP/pull/15). Its body has the GATES result, a table of skills and findings, the For Vici list, the icon table and the wording changes. The screenshots (3 pages at 1920 × 1080, 1280 × 720 and 375 px, light and dark, before and after: 36 images) are on a private review page linked from the body, https://claude.ai/artifact/5rqPMhwgxBXAz3HL56Hu18, because the brief forbids committing them and pushing is allowed only to this branch.

- [ ] G18: after the merge, the live site serves main's index.html, prototypes.html and articles.html byte for byte
  CHECK: node history/checks/site-checks.mjs live
  EXPECT: GATE live OK
  EVIDENCE: pending
