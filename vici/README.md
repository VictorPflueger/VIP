# Vici, copied into this site

These files come unchanged from Vici, Victor Pflüger's design system
(<https://victorpflueger.github.io/ViciDesign/index.html>), version **2.0.0**: commit `bc5a0e6` on its
main branch (`bc5a0e6c168528a2f8efdf2c28bbffa9fde5f235`, 7 December 2026). Vici has no `v2.0.0` tag yet;
its `package.json` and `dist/tokens.json` at that commit say 2.0.0. Once the tag exists, copy the same
folders from it and update this paragraph.

The site loads them from here rather than from a CDN, so every page is served from this site alone.

| Folder or file here | What it is |
|---|---|
| `dist/` | Vici's `dist/` folder as it is: the stylesheet (`vici.min.css`, and `vici.css` unminified), `vici-theme.js` (sets the reader's theme before the page is drawn), `vici.js` (theme button, phone menu, tooltips), the icon sprite and the tokens |
| `assets/` | Vici's `assets/` folder as it is: Source Serif 4, Source Sans 3 and Source Code Pro with their licences, the Vertex logo and favicon, the platforms' marks, and Victor's portrait (`brand/portrait.jpg`, 640 × 640 px, and `brand/portrait-96.jpg` for the byline). It also holds files of Vici's own docs that this site doesn't use; they stay so the folder is an exact copy |
| `LICENSE` | Vici's licence |

Keep the folder structure: the stylesheet finds the fonts at `../assets/fonts/`.

**Licence.** `LICENSE` covers all of it: Vici's code is MIT-licensed; the fonts are under the SIL
Open Font License; Victor Pflüger's name, portrait and logo are reserved for his own use; LinkedIn's
and GitHub's logos belong to them.

**Updating.** From this site's folder, with a clone of the new release in `../ViciDesign`:

```sh
rm -rf vici/dist vici/assets && cp -R ../ViciDesign/dist ../ViciDesign/assets vici/ && cp ../ViciDesign/LICENSE vici/
```

Then change the version and commit above, run the checks in `history/checks/README.md` and look at
the three pages in light and dark: a new release may rename a class or an icon.
