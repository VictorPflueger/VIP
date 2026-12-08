# Gates: a Data science & AI tab, draft for review, 8 Dec 2026

OWNS: index.html, prototypes.html, articles.html, data-science-ai.html, topic.html, css/**, js/**, data/topics.js, data/topics/**, README.md, history/**

Scope: Victor asked for a new tab "Data Science & AI" that explains data science, machine learning and AI concepts to someone with no prior knowledge, with a visual where it helps: (1) one explanation system for every topic, (2) a draft of the tab on his site, (3) his topic list, plus the topics from the 19 screenshots he sent, grouped into a hierarchy of at most 4 levels that is easy to extend. This is a draft for his review: the tree, the overview page, the topic page and three topics written out in the system. Nothing merges until he says so. Vici 2.0 stays at bc5a0e6.

How to rerun: from this folder, with a ViciDesign clone at bc5a0e6 in ../ViciDesign (or VICI_DIR) and Playwright in PLAYWRIGHT_MODULE (here /opt/node22/lib/node_modules/playwright). The site-wide gates use history/checks/site-checks.mjs, whose page list now holds the two new pages; the prototypes gate also needs ../protos (history/checks/README.md).

- [x] G1: the topic tree in data/topics.js is well formed: unique kebab-case ids, every parent exists, no cycle, no node deeper than 4 levels, 7 areas, at least one node on level 4, no two nodes with the same title
  CHECK: node history/dsai-2026-12/check-dsai.mjs taxonomy
  EXPECT: GATE taxonomy OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=2a8d864e417df8f5da058446bba0d3948920236da1054e22e4ddf6db82ada688; exit=0; EXPECT=matched; output-sha256=13beea7bacb1eebf4558cbe7ff6b2107e9b53318a4872896f3f75f464c2fc9ed; output-bytes=53; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G2: every item of Victor's list (history/dsai-2026-12/victor-list.txt, as he typed it) maps to a node of the tree, and the doubled "Data Visualization" to one node
  CHECK: node history/dsai-2026-12/check-dsai.mjs coverage-list
  EXPECT: GATE coverage-list OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=ba30b33e46bd0addafbd2669a2f98d073dfcee94bda2ba3abfc0000e68305a95; exit=0; EXPECT=matched; output-sha256=97f3ecd45474f80cb5f6213219db662f56d216744a8c4bce2e4aa2ac10199f5d; output-bytes=22; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G3: every topic read from Victor's 19 screenshots (history/dsai-2026-12/screens-list.txt) maps to a node of the tree
  CHECK: node history/dsai-2026-12/check-dsai.mjs coverage-screens
  EXPECT: GATE coverage-screens OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=c0434d5329aa26dd3fc8b77c7eea9490ae28c5d099085feb5bf54e8af44bdd58; exit=0; EXPECT=matched; output-sha256=43721b03d1c2e5b0da9eb03a7699b34bce5a56fa6b8871e5a1832c05a25dcdf0; output-bytes=25; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G4: every written topic in data/topics/ follows the explanation system: one sentence, picture, 3 to 5 steps, one exhibit of a kind from the fixed set with caption and source, why it matters, watch out, related topics that exist, at least one https source and a checked date; at least 3 topics with 3 different exhibit kinds
  CHECK: node history/dsai-2026-12/check-dsai.mjs explanation
  EXPECT: GATE explanation OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=f7379a6847fac8930a2e803b817ea90a1599cc739e5d2d80f700ff3ce0c01f8a; exit=0; EXPECT=matched; output-sha256=3015e68cc4b58cc1ec13f7f89604dea24120eb63fce1791753cb0c3ae874bbd6; output-bytes=20; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G5: the figures in the written topics are right: the temperature exhibit's shares equal a softmax of its scores worked out independently, and the timing example's total equals time to first token plus the gaps
  CHECK: node history/dsai-2026-12/check-dsai.mjs numbers
  EXPECT: GATE numbers OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=2f5c18f6bcf6d3079152370d441bb598a17ede11958e10ac619c4723ef5e03fd; exit=0; EXPECT=matched; output-sha256=37934dc92115ecfb9919697604adde6a02c85fa6f7e91ae2ef249ce14c535448; output-bytes=16; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G6: Vici's check-page.mjs --website ends on PAGE OK for all five pages
  CHECK: node history/checks/site-checks.mjs check-page
  EXPECT: GATE check-page OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=8d46395e9f5e495f26587b81fdbe8017b61a27f60ee14a37ef4822247d7e0647; exit=0; EXPECT=matched; output-sha256=7fcaa7d5697a979c67202f3e16d57a94c626bea8d42bced26755a79964eb0078; output-bytes=19; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G7: the overview and every written topic open from disk at 320, 375, 768, 1280 x 720 and 1920 x 1080 px in light and dark with no sideways scroll, no console error or warning and no request off the site; the overview lists every node; each topic shows its exhibit; an unknown topic shows a not-found state
  CHECK: node history/dsai-2026-12/check-dsai.mjs render
  EXPECT: GATE render OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=c2ecc6c7e8d9dd292309b1ae963812a67a39aaf5b5202bb2ee6b6f3953aec51e; exit=0; EXPECT=matched; output-sha256=eb632c064dab3329f425944694ffdb0a7d6406defda55b2fae5aef83b84e08b7; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G8: the overview and each written topic as rendered pass Vici's byline, writing, exhibit and short-form checks and name only Vici 2.0 classes
  CHECK: node history/dsai-2026-12/check-dsai.mjs rendered-vici
  EXPECT: GATE rendered-vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=fd75295c6cf006c539db336dc7dce46d77f0480268ecde772f02ab6849e60e44; exit=0; EXPECT=matched; output-sha256=6f98123bc0dfa102370a0faaf737affac4e36ca80792ab671880269906a2caaf; output-bytes=22; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G9: every page's header and footer link to the tab with the same words as its title, and the tab's pages mark it as current
  CHECK: node history/dsai-2026-12/check-dsai.mjs nav
  EXPECT: GATE nav OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=f48d050e43ea67de90d2cd07f30bcce5145ba5378c30c1bb44d77fc83e2e1cef; exit=0; EXPECT=matched; output-sha256=8a7b29e1b6df53adf7949e5fd277bc7433a88a68cd3ebafb01b157652989229e; output-bytes=12; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G10: by keyboard alone on the new pages: visible 2 px focus on every control, every target at least 40 px, the temperature exhibit’s control moves its bars from the keyboard, and the overview’s search filters the topics
  CHECK: node history/dsai-2026-12/check-dsai.mjs keyboard
  EXPECT: GATE keyboard OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=1aebfc857db3cf73614fd6852541fbc83d205c6d9c02d3740fa190de1903a85d; exit=0; EXPECT=matched; output-sha256=4bd0d0d99abd5c936dc2677be89c124300e7c9bd41dc48a7581de1408f93d914; output-bytes=17; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G11: README.md explains the explanation system and how to add a topic, documents every field js/topics.js reads and every exhibit kind it draws
  CHECK: node history/dsai-2026-12/check-dsai.mjs readme
  EXPECT: GATE readme OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=b2b2beb9cc1d20a1bec1e0328d5e705b3c3ddb160ea4157c88889e47c8e515cd; exit=0; EXPECT=matched; output-sha256=4539b43cef9de3f95fdf9b0e38cae22400474d3d415ee90b83c337069a5f2f6b; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G12: the site-wide rendering gate holds on all five pages
  CHECK: node history/checks/site-checks.mjs render
  EXPECT: GATE render OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3de84c897806126086130b6bdf8b26f1ca31ca0c3a4d7b1632b9e51a30241399; exit=0; EXPECT=matched; output-sha256=eb632c064dab3329f425944694ffdb0a7d6406defda55b2fae5aef83b84e08b7; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G13: the site-wide rendered Vici checks hold on all five pages
  CHECK: node history/checks/site-checks.mjs rendered-vici
  EXPECT: GATE rendered-vici OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=a632433358f76d8d0693f9baaeb7f2f993f0829938cd47abc154a6d61e6e6b95; exit=0; EXPECT=matched; output-sha256=6f98123bc0dfa102370a0faaf737affac4e36ca80792ab671880269906a2caaf; output-bytes=22; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G14: byline, rel=me and rel=author links as profile.json gives them, no link to this repository, on all five pages
  CHECK: node history/checks/site-checks.mjs links
  EXPECT: GATE links OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=b19198d9dd49c642565702c9c3d5407eb60bdf775fb3fbbe8005e206cee674ea; exit=0; EXPECT=matched; output-sha256=c6d771c1175578e8c72933b78807ad54dbbef7b37bea2c9232c1887250e84bac; output-bytes=14; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G15: strict security policy on all five pages, no inline style or script, site.css declares no colour or font of its own
  CHECK: node history/checks/site-checks.mjs policy
  EXPECT: GATE policy OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=bf84bcb49cc8eba1f0f4437c14b8a737e8e72271b8b8b58c1a80f31b3c34b777; exit=0; EXPECT=matched; output-sha256=8f7fb5d5bafc191fd70971f327a3540b22be3dfbb506212c57923cfdb59f7b4e; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G16: British English, no dash as punctuation, no straight quote on all five pages
  CHECK: node history/checks/site-checks.mjs writing
  EXPECT: GATE writing OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=3d8004c05c138c3c5caa71183824385460b8bbfd7986570705afe56766b91c71; exit=0; EXPECT=matched; output-sha256=f069dd8195386359ec1d8c6de0bccdf35d47a4fc85cd73471307492654bdf90e; output-bytes=16; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G17: keyboard, focus and 40 px targets on all five pages
  CHECK: node history/checks/site-checks.mjs keyboard
  EXPECT: GATE keyboard OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=7fd8642178882cd390b4a5940e3f2bb93e024b01fd904721c203336668058ac0; exit=0; EXPECT=matched; output-sha256=4bd0d0d99abd5c936dc2677be89c124300e7c9bd41dc48a7581de1408f93d914; output-bytes=17; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G18: with reduced motion nothing animates on all five pages
  CHECK: node history/checks/site-checks.mjs motion
  EXPECT: GATE motion OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=55fee978824fa23e364abc72b5ba0bf8a33dd33ca00f96f7a68eb531290f2f04; exit=0; EXPECT=matched; output-sha256=cbd47dc51a389e681d9093ecfb72894bb614d7063643f8abdc6d55d5c4e8ce7a; output-bytes=15; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G19: vici/ is still the pinned commit byte for byte, and no Vici 1.x name crept in
  CHECK: node history/checks/site-checks.mjs vici && node history/checks/site-checks.mjs no-1x
  EXPECT: GATE no-1x OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=c0060b412227237f58fd2a9f137dcb98f2efc4cba0a910c9f13c61c862cd908c; exit=0; EXPECT=matched; output-sha256=3c110bf851c88b3bf578f7b8b2afa7a60c7a83bda75ab58f8780530606f6b627; output-bytes=27; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G20: the prototypes and articles pages keep their cards and entries
  CHECK: node history/checks/site-checks.mjs prototypes && node history/checks/site-checks.mjs articles
  EXPECT: GATE articles OK
  EVIDENCE: automatic-evidence=v1; definition-sha256=4933bf9dfc7e0b1c62b843942e93898505449ea3b831062c7fa3eef706cd1099; exit=0; EXPECT=matched; output-sha256=26cad7b954cdaf96a55c46ac7ee9d9e5559b69a6d324858d2993d24abd5fe4e2; output-bytes=36; shell=/bin/sh; cwd=/home/user/vip; path=f47a47f43f49/16 entries

- [x] G21: a draft pull request is open with the before and after screenshots of every changed page at 1920 x 1080, 1280 x 720 and 375 px in both themes, and it is not merged; merging waits for Victor
  EVIDENCE: manual, 8 Dec 2026: draft PR #21 opened, assigned to Victor, not merged; 66 screenshots (index, prototypes and articles before and after; the overview, three topics and a planned topic after) at 1920 x 1080, 1280 x 720 and 375 px in light and dark on the private review page https://claude.ai/artifact/5VKa9p8odMq8QAAdUVxStR, linked from the PR.
