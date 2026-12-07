# Gates: the home page about Victor (Concept B), 7 Dec 2026

OWNS: index.html, prototypes.html, articles.html, css/**, js/**, README.md, history/**

Scope: Victor chose Concept B of https://claude.ai/artifact/9kZabHedjyiU8cr3bGjXa5. The home page opens on a merlot title slide about him with his portrait, no prototype in its first view, then About me; every fact kept, Vici 2.0 at bc5a0e6, the cache versions bumped, delivered as a pull request. Merging waits for Victor.

How to rerun: as history/GATES.md says (../ViciDesign at bc5a0e6, ../protos with each prototype's repository), from this folder.

- [x] G1: vici/ holds the pinned ViciDesign commit bc5a0e6 byte for byte and vici/README.md names it
  CHECK: node history/checks/site-checks.mjs vici
  EXPECT: GATE vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=73ea5de13452e3b95042a315e75745fa74372f431603d45b59dfffe599037670; exit=0; EXPECT=matched; output-sha256=c9b33e172cbff3154820a770f427c9e7c0d7840edf01e90384357a56f59cf3eb; output-bytes=13; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G2: Vici's check-page.mjs --website ends on PAGE OK for each of the three pages
  CHECK: node history/checks/site-checks.mjs check-page
  EXPECT: GATE check-page OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8d46395e9f5e495f26587b81fdbe8017b61a27f60ee14a37ef4822247d7e0647; exit=0; EXPECT=matched; output-sha256=7fcaa7d5697a979c67202f3e16d57a94c626bea8d42bced26755a79964eb0078; output-bytes=19; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G3: no Vici 1.x name, face, tone or hexagon in the site's own files
  CHECK: node history/checks/site-checks.mjs no-1x
  EXPECT: GATE no-1x OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=ff3dcc25b01866616d348f57b30fe640557e60e2a185cd7893ea16018c79bcb9; exit=0; EXPECT=matched; output-sha256=f180134be2a9b544dc837b81f18b9eca09b316be0bafce14fe4a881b782f0f59; output-bytes=14; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G4: every page opened from disk at 320, 375, 768, 1280 x 720 and 1920 x 1080 px in light and dark: no sideways scroll, no console error or warning, no request off the site; the home page's key figures and three latest articles render
  CHECK: node history/checks/site-checks.mjs render
  EXPECT: GATE render OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3de84c897806126086130b6bdf8b26f1ca31ca0c3a4d7b1632b9e51a30241399; exit=0; EXPECT=matched; output-sha256=eb632c064dab3329f425944694ffdb0a7d6406defda55b2fae5aef83b84e08b7; output-bytes=15; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G5: the pages as rendered pass Vici's byline, writing and short-form checks and name only Vici 2.0 classes
  CHECK: node history/checks/site-checks.mjs rendered-vici
  EXPECT: GATE rendered-vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a632433358f76d8d0693f9baaeb7f2f993f0829938cd47abc154a6d61e6e6b95; exit=0; EXPECT=matched; output-sha256=6f98123bc0dfa102370a0faaf737affac4e36ca80792ab671880269906a2caaf; output-bytes=22; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G6: byline, rel=me and rel=author links as Vici's profile.json gives them, no link to this repository
  CHECK: node history/checks/site-checks.mjs links
  EXPECT: GATE links OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=b19198d9dd49c642565702c9c3d5407eb60bdf775fb3fbbe8005e206cee674ea; exit=0; EXPECT=matched; output-sha256=c6d771c1175578e8c72933b78807ad54dbbef7b37bea2c9232c1887250e84bac; output-bytes=14; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G7: the home page's first view at 375, 768, 1280 and 1920 px in both themes holds the claim (and the portrait from 1000 px up) and names or links no prototype; main before the change fails
  CHECK: node history/checks/site-checks.mjs first-view
  EXPECT: GATE first-view OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=bf3e1d601f8e0719819f38a76dea26924f76529eef94ab5cf44b862232970f1e; exit=0; EXPECT=matched; output-sha256=afe65583797776cdb8bb22a9c571b8bd8b0fe5cd60d27fc955016b54284a768b; output-bytes=19; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G8: the prototypes page keeps its 13 cards with their page icons; the home page names no prototype and counts all 13
  CHECK: node history/checks/site-checks.mjs prototypes
  EXPECT: GATE prototypes OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3267d4482afae75fbe02233a96efa5d4f5bae892988b3a404d0369c65da041a7; exit=0; EXPECT=matched; output-sha256=681b4f4ffdc963fdd42b0d6b349ed2aa5f8a1af6db0d63473deb0c045db4c4c4; output-bytes=19; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G9: the articles page keeps its 4 entries newest first with Upcoming marks
  CHECK: node history/checks/site-checks.mjs articles
  EXPECT: GATE articles OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=21e691791b482b8fdf1866bfdb9a85f8cf105a072c0ffbe5ef1c0f82543ebb86; exit=0; EXPECT=matched; output-sha256=bc68a9dc5496eb8cd3e16378bb533492bad0b021fab05127d166f60d303908de; output-bytes=17; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G10: every fact of the home page before the rebuild is still on the home page, and the data files and documents are unchanged
  CHECK: node history/checks/site-checks.mjs content
  EXPECT: GATE content OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=dae8a5ae073cc612a575822b1df376ea97f991313171d2d16d8b3788421ec688; exit=0; EXPECT=matched; output-sha256=ecb0673cc7867e5e99a77763369791e58b898b3a5f3ca7722780c8006b65dc74; output-bytes=16; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G11: en-GB, middle dots in titles, no dash as punctuation, no straight quote, British spelling
  CHECK: node history/checks/site-checks.mjs writing
  EXPECT: GATE writing OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3d8004c05c138c3c5caa71183824385460b8bbfd7986570705afe56766b91c71; exit=0; EXPECT=matched; output-sha256=f069dd8195386359ec1d8c6de0bccdf35d47a4fc85cd73471307492654bdf90e; output-bytes=16; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G12: the strict content security policy on every page, no inline style or script, site.css declares no colour or font of its own
  CHECK: node history/checks/site-checks.mjs policy
  EXPECT: GATE policy OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=bf84bcb49cc8eba1f0f4437c14b8a737e8e72271b8b8b58c1a80f31b3c34b777; exit=0; EXPECT=matched; output-sha256=8f7fb5d5bafc191fd70971f327a3540b22be3dfbb506212c57923cfdb59f7b4e; output-bytes=15; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G13: by keyboard alone: skip link first, visible 2 px focus on every link and button, every target at least 40 px, light and dark, 1280 and 375 px
  CHECK: node history/checks/site-checks.mjs keyboard
  EXPECT: GATE keyboard OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7fd8642178882cd390b4a5940e3f2bb93e024b01fd904721c203336668058ac0; exit=0; EXPECT=matched; output-sha256=4bd0d0d99abd5c936dc2677be89c124300e7c9bd41dc48a7581de1408f93d914; output-bytes=17; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G14: with reduced motion nothing animates
  CHECK: node history/checks/site-checks.mjs motion
  EXPECT: GATE motion OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=55fee978824fa23e364abc72b5ba0bf8a33dd33ca00f96f7a68eb531290f2f04; exit=0; EXPECT=matched; output-sha256=cbd47dc51a389e681d9093ecfb72894bb614d7063643f8abdc6d55d5c4e8ce7a; output-bytes=15; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G15: README.md is true for the site as it is now
  CHECK: node history/checks/site-checks.mjs readme
  EXPECT: GATE readme OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=29dbc18ceb453f756deccdac003ef0bc0d4af3481e00ea453e63973bc6abc2ff; exit=0; EXPECT=matched; output-sha256=4539b43cef9de3f95fdf9b0e38cae22400474d3d415ee90b83c337069a5f2f6b; output-bytes=15; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G16: no screenshot or other image committed outside vici/ and documents/
  CHECK: node history/checks/site-checks.mjs no-images
  EXPECT: GATE no-images OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=6d38cd1eac22b89e6dc609bcc2aaefea090450f875c45e4bcd6f7565fab7f92e; exit=0; EXPECT=matched; output-sha256=259ea46155d400c2aa18720d8ebfaeb34dff4bbed469677f69f8983b3eac576b; output-bytes=18; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G17: the three pages ask for site.css, site.js and the data with ?v=20261207b and for Vici's files with ?v=2.0.0-bc5a0e6
  CHECK: node history/home-b-2026-12/versions.mjs
  EXPECT: VERSIONS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=f5465ac935de99c7ff0129520116e53314543fa9bdf01a551fcb6250f1edb8ea; exit=0; EXPECT=matched; output-sha256=14833b175a4a2174b34b59e5f34e7283a8e3af0249133d061eb7383c1c98cdac; output-bytes=12; shell=/bin/sh; cwd=/home/user/VIP; path=73edb62e7b34/16 entries

- [x] G18: the review lenses ran (impeccable audit and critique, unslop, accessibility review, UX heuristics, refactoring-ui, Steve Jobs review, humanizer, code review) and each finding is fixed or listed in the pull request
  EVIDENCE: 7 Dec 2026. impeccable detect: one tight-leading hit on the pull quote (display serif at 3xl, 1.2), kept as Vici's display leading. Steve Jobs cold look: the first view states who, the claim and two actions, nothing else; the 1920 px view left an empty band under the facts, fixed by pinning the facts to the slide's foot. unslop: no slop signs (no gradients, glows or emoji; one highlighter). Accessibility: Vici's tokens for every pair; keyboard gate G13 passes; the portrait keeps its alt text. UX heuristics: the CV button leads to the documents part on the same page. refactoring-ui: one primary claim per view. humanizer and Vici's short-form check: "CV" and "MBA" written out or marked as a name. code-review: the empty latest-articles list is hidden until built, and upcoming events are marked in it. For Vici: the 640 px portrait is upscaled on screens over 1600 px wide; a 1280 px source would keep it sharp.

- [x] G19: a pull request against main describes the change, this ledger's result, the skills and findings and the For Vici list, and links before and after screenshots of the home page at 1920 x 1080, 1280 x 720 and 375 px in both themes
  EVIDENCE: pull request opened from claude/project-thread-69peuw; before and after screenshots (home page at 1920 x 1080, 1280 x 720 and 375 px, light and dark, whole pages at 1280 and 375 px) at https://claude.ai/artifact/5HUV5ZzzGLRyATqCTaxtDA, not committed (G16).
