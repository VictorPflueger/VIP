# Victor Pflüger · personal website

A static website with three pages, built with [Vici](https://victorpflueger.github.io/ViciDesign/index.html) 2.0.0,
Victor's own design system: white paper and merlot ink, a merlot band across the top, one rose highlighter
on the point, Source Serif 4 for claims and headings, Source Sans 3 for everything else, square corners and
hairline rules. The home page is Vici's landing starter filled in. Every page ends with the "Built by"
byline, and the site is written in British English.

No build step, no framework, no backend. It runs on GitHub Pages or any static host, and it also
works when `index.html` is opened straight from disk. Live at
<https://victorpflueger.github.io/VIP/index.html>.

| Page | File | Content |
|---|---|---|
| Home | `index.html` | About me: the merlot cover with claim, two actions and the portrait filling the first view, about me, key figures, what I work on, career, education and recognition, the three latest articles, CV and project overview to download, contact. No prototype is named on it; the key figure links to their page |
| Prototypes, demos & tech-showcases | `prototypes.html` | One card per prototype, demo or tech-showcase, from `data/prototypes.js`, in two parts: functional, then methodological |
| Articles, events & features | `articles.html` | One entry per article, event or feature, from `data/articles.js`, grouped by year |

The two lists live in data files. Adding something means editing one file; the HTML stays as it is.

---

## Add a prototype, demo or tech-showcase

1. Find the prototype's **page icon**: the Vici icon in its band or favicon, read from its own repository
   (its `favicon.svg` names it, as in "Vici's search icon", and a prototype with page-icon tests fixes it
   in `tests/lib/prototype.mjs`). The card shows the same icon, so the card and the prototype are
   recognised as one. Where the prototype is still on Vici 1.x, write the icon's 2.0 name:
   <!-- 1x-names -->Vici 2.0 renamed `hexagon` to `square`, `honeycomb` to `grid` and `globe-hex` to `globe`.<!-- /1x-names -->
   Navigator's card therefore says `globe` and Sovereignty Assessment's `grid`. Vici's docs list every icon
   under Guidelines → Icons.
2. Open `data/prototypes.js`, copy one block from `{` to `},` and paste it where the card should
   appear in its part: the functional cards come first in the file, the methodological ones last,
   after their comment line. Within a part, the first block is the first card.
3. Change the values:

```js
  {
    name: "Rebate Hunter",                                   // card title (required)
    kind: "prototype",                                       // prototype, demo or showcase (default: prototype)
    group: "functional",                                     // functional or methodological (default: functional)
    subtitle: "Procurement Rebate Hunter",                   // one line under the title
    description: "An AI agent that finds supplier rebates …", // one or two sentences (required)
    url: "https://victorpflueger.github.io/PROC-Rebate-Hunter/", // a click on the card opens this (required)
    code: "https://github.com/VictorPflueger/PROC-Rebate-Hunter", // "Source code" link
    icon: "search",                                         // the prototype's page icon, a Vici icon name
    tags: ["Agentic AI", "Procurement"],                    // shown on the card after its kind
    note: "Free simulation, no API key needed.",            // optional: a short practical note
  },
```

4. Save and reload the page. The card appears, and the counter on the home page goes up.

The `kind` is the card's first tag (*Prototype*, *Demo* or *Tech-showcase*, Vici's neutral tag, as a
category takes no colour) and sets the hint at the bottom of the card (*Open the prototype*, *Open the
demo*, *Open the showcase*). The icon stands on its own in the text colour, as Vici 2.0 sets no icon in
a coloured shape. An unknown icon name logs a warning in the console and the card shows no icon. A
prototype's own picture also works: put it into `images/prototypes/` (a square image, at least 96 px) and
give its path instead; it is shown as it is, at 48 px. With no entries at all, the page shows Vici's
empty state with a link to my GitHub profile.

The `group` decides which part of the page the card sits in:
*Functional prototypes, demos & tech-showcases* (`functional`, the default) or
*Methodological prototypes & tools* (`methodological`). Each part has its own heading, and a part
without cards is left out. A link to `prototypes.html#methodological` leads straight to the
methodological part.

The card's words are the prototype's own, as its page and README write them, so they keep its short
forms and product names (SWOT, PESTEL, API); the page marks them for Vici's short-form check with
`data-vc-verbatim`.

## Add an article, event or feature

1. Open `data/articles.js`, copy one block from `{` to `},` and paste it anywhere in the list. The
   page sorts by date, newest first, and groups the entries by year.
2. Change the values:

```js
  {
    kind: "event",                 // article, whitepaper, event, talk, feature, podcast or interview (required)
    label: "Masterclass",          // optional: your own label instead of "Event"
    title: "…",                    // (required)
    publisher: "Conference name",  // who published or hosted it (required)
    date: "2027-03-18",            // YYYY-MM-DD, or YYYY-MM if the day is unknown (required)
    place: "Berlin",               // optional, for events
    url: "https://…",              // a click on the entry opens this (required)
    language: "German",            // optional: the language of that page, if not English
    translations: [                // optional: the same piece in other languages
      { language: "German", url: "https://…" },
    ],
    description: "…",              // optional, one or two sentences
    role: "Speaker",               // optional: Co-author, Speaker, Interviewed, …
  },
```

`language` adds "In German" to the entry's details. Each of the `translations` gets its own link
next to the main one ("Also in German"), as on the Detecon interview.

3. Save and reload. Events and talks dated today or later get an **Upcoming** status tag (Vici's
   information tone with a clock icon), and the key figure on the home page then shows the next one
   instead of the latest.

**If an entry does not appear**, open the browser console (F12 → Console): it names the entry and
the value that is missing or malformed, for example a `url` without `https://` or a date written as
`18.03.2027`. A broken entry is skipped; the rest of the page keeps working.

Write the data as the pages are written: British English, curly quotes (’ “ ”), no dashes as
punctuation (the en dash only in ranges such as 2017–2020) and every number with its unit.

## Update the CV and project overview

The home page's part *Curriculum vitae & project overview* offers five PDFs from `documents/`, one row each:

| File | Row on the page | Language |
|---|---|---|
| `Victor_Pflueger_CV.pdf` | CV | English |
| `Victor_Pflueger_CV_no-photo.pdf` | CV without photo | English |
| `Victor_Pflueger_Lebenslauf.pdf` | Lebenslauf | German |
| `Victor_Pflueger_Project-Overview.pdf` | Project overview | English |
| `Victor_Pflueger_Projektuebersicht.pdf` | Projektübersicht | German |

To update a document, replace its file in `documents/` with the new version under the same name.
The link keeps working, and visitors save the file under that name. Each row in `index.html` states
the file's language, page count and size (its bytes divided by 1,024, rounded, in kB), so when a new
version has other pages or another size, change its row too:

```html
<li><a class="vc-list-item" href="documents/Victor_Pflueger_CV.pdf" download hreflang="en" type="application/pdf"><span class="vc-list-item__text"><span><span class="vc-visually-hidden">Download </span>CV</span><span>English · PDF · 2 pages · 88&nbsp;kB</span></span><span class="vc-icon vc-icon--download" aria-hidden="true"></span></a></li>
```

For another document, put the PDF into `documents/`, copy a row and change the file name, the title
and the details. `hreflang` is the document's language (`en` or `de`), and a German title sits in a
`<span lang="de">`, as `Lebenslauf` does, so screen readers pronounce it in German. The `download`
attribute saves the file instead of opening it in the browser, and the hidden "Download" tells
screen readers what the link does, because the download icon is hidden from them. Everything in
`documents/` is public, like the rest of this repository.

## Replace the portrait

The portrait is Vici's: `vici/assets/brand/portrait.jpg`, 640 × 640 px. The home page shows it on the
right of the merlot cover, filling the first view's height and cropped to the window (on a phone, a wide
picture above the claim), so a square photo of head and shoulders with some room around it works best. The byline at the foot of every page uses the small copy,
`vici/assets/brand/portrait-96.jpg`, which Vici makes with `scripts/brand/portrait.py`. To change the
portrait, replace it in Vici and copy Vici again as described under [Update Vici](#update-vici).

## Preview locally

Double-click `index.html`: the site works straight from disk. To see it exactly as a web server
serves it, run this in the repository folder and open <http://localhost:8000>:

```
python -m http.server 8000
```

## Publish with GitHub Pages

1. On GitHub, open the repository → **Settings** → **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder
   **/ (root)**, and **Save**.
3. After a minute or two, the site is live at <https://victorpflueger.github.io/VIP/index.html>.

Every later push to `main` updates the site. The empty `.nojekyll` file tells GitHub to publish the
files as they are.

**Cache versions.** Browsers keep the site's styles and scripts for a while, so every page asks for them
with a version: `vici/dist/…?v=2.0.0-bc5a0e6` for Vici's files and `?v=20261207b` for `css/site.css`,
`js/site.js` and the two data files. When you change one of those files, change its `?v=` on all three
pages (the date of the change will do), or returning visitors may see the new pages with the old styles.

**Own domain.** Under **Settings → Pages → Custom domain**, enter the domain and add the DNS records
GitHub lists there at your registrar. A Pages site has one custom domain; to use both a `.com` and a
`.de` address, make one the custom domain and forward the other to it at the registrar. The site's
address in every byline comes from Vici's `src/brand/profile.json`: when the site moves, change it
there first, then the byline's globe link on the three pages and the `url` in the home page's
structured data.

**Before going live on an own domain**, add a legal notice (Impressum) and a privacy notice: for a
professional website run from Germany these are usually expected. They can be added as a fourth page,
linked from the footer.

## Shared header, navigation and footer

The three pages repeat the same header, navigation and footer. A change there, such as a new
navigation item, goes into all three files. Between 768 and 1023 px, the navigation shows only the
first word of the two long page names (`<span class="site-nav-more">` holds the rest). On phones the
links fold into a menu behind Vici's toggle; when the menu opens from the keyboard, `js/site.js` moves
focus to its first link, because in the page the links come before the toggle.

## Byline

Vici asks every page, prototype and website it builds to say who built it, this site included. Each
page ends with Vici's byline, last in the footer's bottom row: "Built by", the portrait and the name with
LinkedIn's mark as one link to LinkedIn, then a globe linking to this site's home page, with the
tooltip "Website". Both links use `rel="author"`. The profile links in the footer's "Elsewhere" list
and in the contact part use `rel="me"`, because on the personal site they point to Victor's own
profiles.

```html
<p class="vc-byline">
  <span class="vc-byline__label">Built by</span>
  <a class="vc-byline__person" href="https://www.linkedin.com/in/victorpflueger" rel="author">
    <span class="vc-avatar vc-avatar--xs"><img src="vici/assets/brand/portrait-96.jpg" alt="" width="96" height="96"></span>
    <span class="vc-byline__name">Victor Pflüger</span>
    <img class="vc-platform-mark" src="vici/assets/marks/linkedin.png" alt="" width="840" height="779">
    <span class="vc-visually-hidden"> on LinkedIn</span>
  </a>
  <span class="vc-tooltip-anchor">
    <a class="vc-byline__icon" href="https://victorpflueger.github.io/VIP/index.html" rel="author" aria-label="Victor Pflüger's website"><span class="vc-icon vc-icon--globe" aria-hidden="true"></span></a>
    <span class="vc-tooltip" aria-hidden="true">Website</span>
  </span>
</p>
```

The website address is the one in Vici's `src/brand/profile.json`. If the site moves to its own
domain, that file changes first and the byline follows it.

## Design

The look is Vici's, and the site follows its guidelines:

- `vici/` holds Vici's `dist/` and `assets/` folders, copied unchanged from ViciDesign at commit
  `bc5a0e6`, version 2.0.0 (see `vici/README.md`). Don't edit these files; change Vici and copy them again.
- `css/site.css` only arranges Vici's components. Its layout of the home page is the landing starter's
  own (`starters/landing.html` in ViciDesign), moved into a file because this site's security policy
  refuses a `<style>` element. Colours, faces, sizes and spaces come from Vici's tokens (`var(--vc-…)`);
  it declares no colour, font or Vici custom property of its own. Its classes start with `site-`; every
  other class on the pages is Vici's.
- The home page is about me and opens like a deck's title slide: the merlot field fills the first view,
  with who I am, the claim with its point under the rose highlighter and two actions on the left, the
  portrait on the right and three facts along the foot. No prototype is named on the home page; the key
  figure links to their page. Then the parts, each with its heading on the left and its body on the
  right, and the close on the merlot field.
  The two list pages open with the same merlot field.
- Colour carries meaning, as in Vici: merlot ink and the band, the rose highlighter on the claim's
  point, and Vici's info tone for a status (Upcoming). Categories, such as a prototype's kind and topics
  or an article's kind, are neutral tags with their word.
- Icons only where they help someone find or recognise something: a prototype's page icon on its card,
  the download icon on a document, the date and place on an entry, the theme and menu buttons.
- Text follows Vici's writing rules: British English (`lang="en-GB"` on every page); sentence case for
  headings, navigation and buttons; curly quotes; no dashes as punctuation, with the en dash only
  joining ranges such as 2017–2020; page titles that separate their parts with a middle dot; every
  short form written out where it first appears, except names, which stand as their holders write them.
- Links stay in the same tab, so they carry no external icon. Buttons that only show an icon have a
  tooltip with their name. Every target is at least 40 px high.
- Light and dark theme follow the system setting; the moon and sun button switches and remembers the
  choice. Vici's `vici-theme.js` applies a stored choice before the page is drawn.
- LinkedIn's [in] logo and GitHub's Invertocat are the platforms' own files, unchanged.
- Links to my profiles use their canonical addresses; the site doesn't link to its own repository.

### Update Vici

`vici/README.md` names the commit the files come from and the command that copies a newer release.
Copy `dist/` and `assets/` whole, keep `vici/README.md` in step, change the `?v=` on the `vici/dist/`
links of all three pages to the new release and commit, then run the checks below and look at the three
pages in light and dark.

### Check the pages against Vici

Clone [ViciDesign](https://github.com/VictorPflueger/ViciDesign) into a folder named `ViciDesign` next
to this repository's folder, at the commit `vici/README.md` names, and run Vici's page check on each
page from this folder:

```sh
for p in index.html prototypes.html articles.html; do node ../ViciDesign/integrations/claude/skills/vici/scripts/check-page.mjs "$p" --website; done
```

Each ends on `PAGE OK`. The check reads the HTML files; the cards and entries the data files add are
checked as rendered by `history/checks/site-checks.mjs`, which also runs the rebuild's other gates
(`history/GATES.md`, and `history/checks/README.md` for how to run them).

## Privacy

The pages load nothing from other sites: fonts, scripts and images are served from this repository,
there are no cookies and no tracking, and a content security policy in each page makes the browser
enforce it. The theme choice is kept in the browser's local storage and never leaves it.

## Files

```
index.html               Home
prototypes.html          Prototypes, demos & tech-showcases
articles.html            Articles, events & features
data/prototypes.js       ← add prototypes, demos and tech-showcases here
data/articles.js         ← add articles, events and features here
js/site.js               turns the data files into the key figures, latest articles, cards and entries; focus for the phone menu
css/site.css             layout of the pages, on top of Vici
documents/               ← the PDFs of the CV and project overview, offered on the home page
vici/                    Vici 2.0.0, copied unchanged (stylesheet, scripts, fonts, logo, marks, portrait)
history/                 the rebuild's gates and the checks that prove them
images/prototypes/       for a prototype's own picture, if one is ever used (create the folder)
```
