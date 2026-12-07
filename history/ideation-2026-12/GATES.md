# Gates: design ideas for the site (ideation only, 7 Dec 2026)

OWNS: history/ideation-2026-12/**

Scope: a visual page of design proposals for Victor's site, each with a mockup or graphic built on Vici 2.0 at bc5a0e6, every idea marked as fitting Vici or "For Vici", published as a private artifact; no change to the site's pages.

- [x] G1: the proposals page loads nothing from another host and uses Vici's unchanged files (vici.min.css byte-identical to ViciDesign bc5a0e6)
  CHECK: node check-ideas.mjs static
  EXPECT: STATIC OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=23df36dba0e92620c1f9100eb9f29982cb37848dcbac240d1cbb2bac95813dfe; exit=0; EXPECT=matched; output-sha256=a3e2220db4cab360a4e20611c6c93428066c36419c6c595f7b76f7534e330084; output-bytes=46; shell=/bin/sh; cwd=/home/user/VIP/history/ideation-2026-12; path=b45f3e82f92d/16 entries

- [x] G2: at least 10 proposals, each with a mockup figure, a fit tag (Fits Vici 2.0 or For Vici), the problem it answers and a pick control; every For Vici proposal is also listed in the For Vici summary
  CHECK: node check-ideas.mjs proposals
  EXPECT: PROPOSALS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=c411da3fdcb49cf99c0b1ec76f1e5bda9f0b78420ffdc6b0105dcae6f72cbdc9; exit=0; EXPECT=matched; output-sha256=ff81d44abc9fac1b61c8eb8aad9924e26f60a1b2db45fad8c05a96b75e232045; output-bytes=40; shell=/bin/sh; cwd=/home/user/VIP/history/ideation-2026-12; path=b45f3e82f92d/16 entries

- [x] G3: the page's words use no dashes as punctuation and every number in running text that needs a unit has one (dash check automated; units reviewed by reading)
  CHECK: node check-ideas.mjs words
  EXPECT: WORDS OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=591d7fa2c7a8747f6e2b15d6d2b5fd4c545f18353e991d9112ab5622066458ec; exit=0; EXPECT=matched; output-sha256=58c033468e89df3893316f01c78f748215b83648b1dad1374e8ec540b87ad284; output-bytes=9; shell=/bin/sh; cwd=/home/user/VIP/history/ideation-2026-12; path=b45f3e82f92d/16 entries

- [x] G4: the page renders at 1920, 1280, 768, 375 and 320 px in light and dark with no sideways scroll, no console or page error, Vici's fonts loaded and no visible text under 13 px
  CHECK: node check-ideas.mjs render
  EXPECT: RENDER OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=408dd17ea5ed13483271d00309901f2698aba156ddff6411db25c75809932039; exit=0; EXPECT=matched; output-sha256=338cb12be04e1dc5bbbea28912307e7ee0c7c12726137e6e59ab6f0a384bf0c2; output-bytes=23; shell=/bin/sh; cwd=/home/user/VIP/history/ideation-2026-12; path=b45f3e82f92d/16 entries

- [x] G5: the site's own pages are unchanged by this work (index.html, prototypes.html, articles.html, css, js, data identical to main)
  CHECK: node check-ideas.mjs site-untouched
  EXPECT: SITE UNTOUCHED
  EVIDENCE: automatic-evidence=v1; definition-sha256=bfd9f60e389a4790e35990c2572f58b4a53eb5f96614ea884f916836f8f31da6; exit=0; EXPECT=matched; output-sha256=1a83289d9b6022cb95526cfe9146dba24ff15f752cf5793f54c332d3a1852121; output-bytes=15; shell=/bin/sh; cwd=/home/user/VIP/history/ideation-2026-12; path=b45f3e82f92d/16 entries

- [x] G6: the page is published as a private artifact and its link is in the reply to Victor
  EVIDENCE: published 7 Dec 2026 20:31 UTC as private artifact https://claude.ai/artifact/CMU2S683dwQ16tPHcRrk18 (version 1796675508-315b, 24 files); link given in the thread reply

- [x] G7: project memory records where the proposals live and what Victor still has to choose
  EVIDENCE: /channel_private/website-design-ideas.md written (1353 bytes) and pointer added to MEMORY.md
