# The rebuild's checks

`site-checks.mjs` holds the checks behind `history/GATES.md`, one per gate. Each prints `GATE <name> OK`
only when every assertion passed.

What they need, beside this repository's folder:

- `../ViciDesign`: a clone of ViciDesign at the commit `vici/README.md` names
  (`git clone https://github.com/VictorPflueger/ViciDesign.git ../ViciDesign && git -C ../ViciDesign checkout <commit>`),
  or its path in `VICI_DIR`.
- `../protos`: for the prototypes gate, a clone of each prototype's repository named as on GitHub
  (`PROC-Rebate-Hunter`, `dutyradar`, …), and Dispatch Lab's `gh-pages` branch as
  `mobilitychallenge-gh-pages`, since its page lives there; or their folder in `PROTOS_DIR`.
- Node.js 18 or later and Playwright with Chromium in npm's global folder (or its path in
  `PLAYWRIGHT_MODULE`).
- `git` and, for the live gate, `curl`.

Run one gate from this repository's folder, such as `node history/checks/site-checks.mjs render`, or the
whole ledger with the unlazy skill's `gate-check.mjs`. The base the content and 1.x checks compare with is
`f4e4363`, main before the rebuild.
