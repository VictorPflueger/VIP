# Gates: whole-site concepts, home page about Victor (ideation only, 7 Dec 2026)

OWNS: history/concepts-2026-12/**

Scope: three full home page concepts on Vici 2.0 whose first view is about Victor with no prototype in it, shown side by side on one page and published as a private artifact. The site is not changed.

- [x] G1: the gallery and the three concepts render at 1920, 1280, 768, 375 and 320 px in light and dark with no sideways scroll, no error and nothing from another host
  CHECK: node check-concepts.cjs render
  EXPECT: RENDER OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=6db54df8640ba8ad136ae698cfa02975f3d126dfe30da86b56874ed7845665bb; exit=0; EXPECT=matched; output-sha256=60003c512755b19cabef86685efbf770172d9f1fc5a67728a8164d555d866134; output-bytes=10; shell=/bin/sh; cwd=/home/user/VIP/history/concepts-2026-12; path=815622027f70/16 entries

- [x] G2: in each concept the first 1440 x 900 px view names Victor or his claim and shows no prototype name
  CHECK: node check-concepts.cjs first-view
  EXPECT: FIRST VIEW OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=01bc5f1d360a328b9db0611189a44c1c7a0640bc14c17c95e5e0e11d809414a7; exit=0; EXPECT=matched; output-sha256=db195fe2ae795191dc68cf6b4b45cb34405392a48dc676992e9ad7a75780d48d; output-bytes=14; shell=/bin/sh; cwd=/home/user/VIP/history/concepts-2026-12; path=815622027f70/16 entries

- [x] G3: the gallery is published as a private artifact and linked in the reply
  EVIDENCE: https://claude.ai/artifact/9kZabHedjyiU8cr3bGjXa5 (version 1796676331-e61a, 33 files), 7 Dec 2026 20:45 UTC

- [x] G4: project memory records the concepts and the open choice
  EVIDENCE: /channel_private/website-design-ideas.md updated with the concepts and the home page rule
