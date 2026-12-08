# Gates: build out the Data science & AI tab, 8 Dec 2026

OWNS: index.html, prototypes.html, articles.html, data-science-ai.html, topic.html, css/**, js/**, data/topics.js, data/topics/**, README.md, history/**

Scope: Victor approved the draft (PR #21) and chose "Go live with 13, then batches": finish the reviews, write 10 core topics from his list and the 4 missing exhibit kinds (flow, tokens, scatter, table), then ask him to merge. More topics follow in batches. The draft's ledger, history/dsai-2026-12/GATES.md, stays as it was; this ledger reruns its checks on the built tab and adds the new ones. Nothing merges until Victor says so. Vici 2.0 stays at bc5a0e6.

How to rerun: from the site's folder, with a ViciDesign clone at bc5a0e6 in ../ViciDesign (or VICI_DIR), Playwright in PLAYWRIGHT_MODULE (here /opt/node22/lib/node_modules/playwright), the prototype clones in PROTOS_DIR, and the gpt-tokenizer package (npm i gpt-tokenizer) in TOKENIZER_MODULE, default ../work/tok/node_modules/gpt-tokenizer.

- [x] B1: 13 topics are written, among them the 10 planned (tokenisation, embeddings, top-p, hallucination, rag, chunking, prompt-engineering, lora, quantisation, agentic-ai), every one marked explained in the tree, and together they use all 7 exhibit kinds
  CHECK: node history/dsai-2026-12/check-dsai.mjs build
  EXPECT: GATE build OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=95619c0207a9315a64c36604cc40da865543c0555f5f7a01b2db614ef3f126dd; exit=0; EXPECT=matched; output-sha256=e00a484ab38798acb19e224314d8e31d20ab9ca65f1f3ad50a86d8844a285e0f; output-bytes=101; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B2: every written topic follows the explanation system (one sentence with its point, picture, 3 to 5 steps, one exhibit with caption and source, why it matters, watch out, related topics that exist, https sources, checked date)
  CHECK: node history/dsai-2026-12/check-dsai.mjs explanation
  EXPECT: GATE explanation OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=f7379a6847fac8930a2e803b817ea90a1599cc739e5d2d80f700ff3ce0c01f8a; exit=0; EXPECT=matched; output-sha256=3015e68cc4b58cc1ec13f7f89604dea24120eb63fce1791753cb0c3ae874bbd6; output-bytes=20; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B3: the figures are right, worked out again from their inputs: temperature softmax, self-attention rows, the timing total, the top-p cut, LoRA parameter counts, quantisation memory, and the tokens and token counts of the tokenisation and chunking exhibits from the o200k_base tokeniser
  CHECK: node history/dsai-2026-12/check-dsai.mjs numbers
  EXPECT: GATE numbers OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=2f5c18f6bcf6d3079152370d441bb598a17ede11958e10ac619c4723ef5e03fd; exit=0; EXPECT=matched; output-sha256=37934dc92115ecfb9919697604adde6a02c85fa6f7e91ae2ef249ce14c535448; output-bytes=16; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B4: the tree is still well formed, at most 4 levels, and still covers Victor's list and the screenshot topics
  CHECK: node history/dsai-2026-12/check-dsai.mjs taxonomy && node history/dsai-2026-12/check-dsai.mjs coverage-list && node history/dsai-2026-12/check-dsai.mjs coverage-screens
  EXPECT: GATE coverage-screens OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=5ea74f343f9d81224bd3f60e950a5e3765ce8e4c061f4eb077ce51e8833c71dc; exit=0; EXPECT=matched; output-sha256=b8accb99fd7728f7e7e44d92943b337486c7e56b8a05dcf1ba2234c5d4430831; output-bytes=100; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B5: the overview and all 13 topics open from disk at 320, 375, 768, 1280 x 720 and 1920 x 1080 px in light and dark with no sideways scroll, no console message and no request off the site; Start here lists the 13 explained topics in the tree's order and the side navigation leads to it; each topic shows one exhibit and every part; a planned and an unknown topic show their states
  CHECK: node history/dsai-2026-12/check-dsai.mjs render
  EXPECT: GATE render OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=c2ecc6c7e8d9dd292309b1ae963812a67a39aaf5b5202bb2ee6b6f3953aec51e; exit=0; EXPECT=matched; output-sha256=eb632c064dab3329f425944694ffdb0a7d6406defda55b2fae5aef83b84e08b7; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B6: the overview and every topic as rendered pass Vici's byline, writing, exhibit (one point at most) and short-form checks, name only Vici 2.0 or site- classes, and every shaded matrix cell keeps 4.5:1
  CHECK: node history/dsai-2026-12/check-dsai.mjs rendered-vici
  EXPECT: GATE rendered-vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=fd75295c6cf006c539db336dc7dce46d77f0480268ecde772f02ab6849e60e44; exit=0; EXPECT=matched; output-sha256=6f98123bc0dfa102370a0faaf737affac4e36ca80792ab671880269906a2caaf; output-bytes=22; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B7: by keyboard alone on the overview and every topic: visible 2 px focus, targets of at least 40 px, the temperature control moves its bars, the search filters the tree, hides Start here while it runs and brings it back when cleared
  CHECK: node history/dsai-2026-12/check-dsai.mjs keyboard
  EXPECT: GATE keyboard OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=1aebfc857db3cf73614fd6852541fbc83d205c6d9c02d3740fa190de1903a85d; exit=0; EXPECT=matched; output-sha256=4bd0d0d99abd5c936dc2677be89c124300e7c9bd41dc48a7581de1408f93d914; output-bytes=17; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B8: every page links the tab in header and footer, and the tab's pages mark it current
  CHECK: node history/dsai-2026-12/check-dsai.mjs nav
  EXPECT: GATE nav OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=f48d050e43ea67de90d2cd07f30bcce5145ba5378c30c1bb44d77fc83e2e1cef; exit=0; EXPECT=matched; output-sha256=8a7b29e1b6df53adf7949e5fd277bc7433a88a68cd3ebafb01b157652989229e; output-bytes=12; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B9: README.md documents every field js/topics.js reads and all 7 exhibit kinds
  CHECK: node history/dsai-2026-12/check-dsai.mjs readme
  EXPECT: GATE readme OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=b2b2beb9cc1d20a1bec1e0328d5e705b3c3ddb160ea4157c88889e47c8e515cd; exit=0; EXPECT=matched; output-sha256=4539b43cef9de3f95fdf9b0e38cae22400474d3d415ee90b83c337069a5f2f6b; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B10: Vici's check-page.mjs --website ends on PAGE OK for all five pages
  CHECK: node history/checks/site-checks.mjs check-page
  EXPECT: GATE check-page OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8d46395e9f5e495f26587b81fdbe8017b61a27f60ee14a37ef4822247d7e0647; exit=0; EXPECT=matched; output-sha256=7fcaa7d5697a979c67202f3e16d57a94c626bea8d42bced26755a79964eb0078; output-bytes=19; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B11: the site-wide gates hold on all five pages: rendering, rendered Vici checks, links, security policy, writing, keyboard and reduced motion
  CHECK: node history/checks/site-checks.mjs render && node history/checks/site-checks.mjs rendered-vici && node history/checks/site-checks.mjs links && node history/checks/site-checks.mjs policy && node history/checks/site-checks.mjs writing && node history/checks/site-checks.mjs keyboard && node history/checks/site-checks.mjs motion
  EXPECT: GATE motion OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=0413dcb28239bf24195b837976f92d84a2771d715fed686400e3be827e915cd8; exit=0; EXPECT=matched; output-sha256=e9e85281d7f8c0b99a13cf87b42188d5c80afdd46cb0b51d4f14832c3d3ec01d; output-bytes=114; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B12: vici/ is still the pinned commit byte for byte, no Vici 1.x name crept in, and the prototypes and articles pages keep their cards and entries
  CHECK: node history/checks/site-checks.mjs vici && node history/checks/site-checks.mjs no-1x && node history/checks/site-checks.mjs prototypes && node history/checks/site-checks.mjs articles
  EXPECT: GATE articles OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=be6e0ae649cebb03a72d0075296b29fe087b52d263c45f1b99770483bb171607; exit=0; EXPECT=matched; output-sha256=8fdf49caabbc08880775e09be42c7db610e20d8ed820793407e3457bcb7e83b0; output-bytes=63; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B13: Impeccable's detector finds nothing in the tab's files
  CHECK: node history/dsai-build-2026-12/detect.mjs
  EXPECT: DETECT OK 0 findings
  EVIDENCE: automatic-evidence=v1; definition-sha256=9e471ff165bcd7500e0c2109f1f7fce609154baee239335a3f3980d1433d042c; exit=0; EXPECT=matched; output-sha256=48408925523a77b99a351bfce23e8b2258c540f65aae26c39962357710f8c113; output-bytes=21; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] B14: (manual) the pull request shows before and after screenshots of the changed pages at 1920 x 1080, 1280 x 720 and 375 px in both themes, lists the skills used and what they found, and the "For Vici" list; Victor is asked before any merge
  EVIDENCE: manual, 8 Dec 2026: PR #21 updated (commit 0d5c396) and marked ready for review, not merged; 246 screenshots (the overview and 13 topics before and after, plus each exhibit) at 1920 x 1080, 1280 x 720 and 375 px in light and dark on the private review page https://claude.ai/artifact/5VKa9p8odMq8QAAdUVxStR, linked from the PR body with the gate result, skills used and the For Vici list. Merge waits for Victor.
