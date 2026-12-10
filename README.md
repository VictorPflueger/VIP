# Victor Pflüger · personal website

A static website with six pages, built with [Vici](https://victorpflueger.github.io/ViciDesign/index.html) 2.0.0,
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
| Data science & AI | `data-science-ai.html` | Every topic of the tab in its area and field, from `data/topics.js`, with a search; the explained ones link to their page |
| Vici Design System | `vici-design.html` | What Vici is, four figures about it, what it does, and two buttons: the docs and the ViciDesign repository. Written in the page itself; see [Update the Vici Design System page](#update-the-vici-design-system-page) |
| One topic | `topic.html?t=<id>` | One topic explained in the explanation system below, from `data/topics/<id>.js`; a topic still planned says so |

The lists live in data files. Adding something means editing one file (two for an explained topic); the HTML stays as it is.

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
    lang: "de",                                              // optional: the name's language, if not English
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

Give `lang` when the name is not English, such as `"de"` for Feinplaner: the page marks the title with
that language, so screen readers say it right. Say in the `note` when the prototype itself is only in
German.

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

## Add a Data science & AI topic

The tab collects concepts from data science, machine learning and AI, each explained so that someone without
any prior knowledge follows it. It has two kinds of page: `data-science-ai.html` lists every topic, and
`topic.html?t=<id>` shows one, such as `topic.html?t=temperature`. A topic lives in two files:

1. its place in the tree, one line in `data/topics.js`, and
2. once it is written, its explanation in `data/topics/<id>.js`.

A topic that has only the line is listed as planned: grey on the overview, and its page says it is not
explained yet. Planned topics are how the list grows without waiting for the words.

### The tree

The tree has at most four levels: **area › field › group › topic**, as in
*How AI models work › Architecture › Transformer › Self-attention*. Seven areas hold everything: How AI models
work, Training and optimisation, AI engineering, Running AI systems, Quality, safety and security, Data, and
Software engineering. Any topic on any level can be explained, the fields too: Architecture can have its own
page and also hold Transformer. The script leaves out, with a warning in the console, a topic whose parent
doesn't exist or that would sit on a fifth level.

Copy one line in `data/topics.js` and paste it under the topic it belongs to, in the order the overview should
show it:

```js
  { id: "chunking", title: "Chunking", parent: "rag-ingestion", aka: ["Chunking strategies"] },
```

| Field | What it holds |
|---|---|
| `id:` | lower case with hyphens, never changed once published, as links use it (required) |
| `title:` | the name in sentence case and British English (required) |
| `parent:` | the `id` of the topic it sits under; an area has none |
| `abbr:` | the short form, which the page writes after the title the first time: Retrieval-augmented generation (RAG) |
| `aka:` | other names people search for, such as `["Chunking strategies"]`; the overview's search finds them too |
| `summary:` | one sentence; every area and field has one, a topic may |
| `name:` | `true` when the title is a product's or a project's own name, kept as its makers write it (LangChain, uv) |
| `explained:` | `true` once `data/topics/<id>.js` holds the explanation; the overview then links the topic |

Search finds a topic by its title, its short form and every name in `aka`, so put the names people really
type there: the American spelling, the plural, the name a vendor uses.

### The explanation system

Every topic is explained in the same parts, in the same order, so a reader always knows where to look and
the hundredth topic reads like the first. The parts answer, in turn: what is it, what is it like, how does it
work, what does it look like, why should I care, what goes wrong, and where do I read on.

| Part on the page | Field | What it holds |
|---|---|---|
| The one sentence, in the merlot head | `oneLine:` | What the topic is, in one sentence a newcomer can repeat. The words that carry the point go in `[[…]]` and get the highlighter |
| Level, reading time, read first | `level:`, `minutes:`, `before:` | `basics`, `intermediate` or `advanced`; minutes to read; the ids of the topics to read first |
| Picture it | `picture:` | An everyday picture of the idea, from outside technology: a waiter, a counter, a sentence you read yourself |
| How it works | `steps:` | Three to five steps, each one sentence or two, in the order things happen |
| See it | `exhibit:` | One exhibit (below), with a `note:` that says what to look at |
| Why it matters | `matters:` | What it changes in practice: which decision it informs, what it costs or saves |
| Watch out | `watchOut:` | The mistakes and misreadings people make, one per point |
| Go deeper | `deeper:` | Optional: the technical detail and the formula in words, folded away for readers who want it |
| Words used here | `terms:` | Every term the explanation needs, each as `["Term", "what it means here"]` |
| Read next | `related:` | The ids of the topics to read next |
| Sources | `sources:`, `checked:` | Each source as `["Title (year)", "https://…"]`, and the date the text was last checked against them |

Write it as the rest of the site: British English, curly quotes, no dashes as punctuation, every number with
its unit, every short form written out the first time (“large language model (LLM)”). Say what a thing does
before what it is called. A figure that is made up to show the idea says so in the exhibit's source line.

A topic file, shortened:

```js
window.VIP_TOPIC({
  id: "temperature",                 // the same id as in data/topics.js
  checked: "2026-12-08",
  level: "basics",
  minutes: 4,
  before: ["tokenisation"],
  oneLine: "Temperature sets how adventurous a model is … : [[low keeps to the likeliest word]], …",
  picture: "Think of a waiter asked for a recommendation. …",
  steps: ["The model reads your text …", "…", "…"],
  exhibit: { kind: "bars", caption: "…, in %", source: "Source: …", note: "Pick a temperature. …", … },
  matters: "…",
  watchOut: ["…", "…"],
  deeper: ["…"],
  terms: [["Token", "the piece of text a model reads and writes one at a time"]],
  related: ["top-p", "hallucination"],
  sources: [["How to generate text, Hugging Face (2020)", "https://huggingface.co/blog/how-to-generate"]]
});
```

Then set `explained: true` on the topic's line in `data/topics.js`. `data/topics/temperature.js`,
`self-attention.js` and `time-to-first-token.js` are complete examples, one for each kind of exhibit.

### Exhibits

An exhibit is Vici's: “Exhibit 1”, a caption that says what it shows and in which unit, the figure, and a
source line that starts with “Source:”. The figure is drawn from the data, in Vici's colours, grey with one
point, so every topic's picture looks like the others. Seven kinds are drawn; each answers one kind of
question:

| `kind:` | Question it answers | Its fields |
|---|---|---|
| `bars` | How do a few values compare? | `rows:` as `[["coffee", 59.6], …]`, or `views:` of `{ label:, rows:, selected: }` with a `control:` name, which become a segmented control that switches between them; `unit:`, `digits:` after the decimal point (1 unless given), `max:` (the value of a full bar), `axis:` labels, and `point:`, the row in colour |
| `matrix` | How strongly does each item relate to each other one? | `labels:`, `values:` as one list per row (a shorter row leaves its last cells empty), `rowsLabel:`, `colsLabel:`, and `point:` as `[row, column]`; the cells are shaded on Vici's sequential ramp and keep their numbers |
| `timeline` | When does each thing happen, and how long does it take? | `end:` and `unit:` of the axis, `axis:` values, `spans:` of `{ from:, to:, label: }`, and evenly spaced events: `tokens:` of them from `first:`, every `gap:`; the first is the point |

| `flow` | What happens in which order? | `steps:` as `[["Search your documents", "a hint under it"], …]`, `point:` as the number of the step under the highlighter (counted from 0), and `loop:`, a sentence on which steps repeat; drawn as Vici's vertical stepper |
| `tokens` | How is a text cut into pieces? | `rows:` of `{ label:, unit:, pieces: }`, each piece `["text", what it stands for]` (a token's number, a sentence's length); `point:` as `[row, piece]`. A space that starts a token shows as a middle dot; pieces whose `unit:` is not `token` show in the text font |
| `scatter` | What sits close to what? | `points:` as `[["kitten", 2.6, 8.4], …]` on a square from 0 to `max:`, `groups:` as `[["animals", x, y], …]`, names written on the plot, and `point:`, the one dot in colour |
| `table` | How do a few options or kinds differ, in words? | `columns:`, `rows:` as one list of cells per row, the first cell its name, and `point:`, the row in bold |

Write a proper name that looks like a short form, such as {{OpenAI}} or {{QLoRA}}, between double braces in
any prose field: it keeps its spelling and Vici's short-form check reads it as a name. Every other short form is
written out where it first appears, such as “JavaScript Object Notation (JSON)”. A new kind is a function in
`EXHIBITS` in `js/topics.js` and a line in this table.

An exhibit may also hold the inputs its figures were worked out from, such as `scores:`, `texts:`, `tokeniser:`,
`matrix:` or `weights:`. The page ignores them; `check-dsai.mjs numbers` works the figures out again from them.

The script checks each topic file as it loads it. A file without one of the required parts, or with an
exhibit of a kind it doesn't know, logs what is missing in the console and the topic shows as planned.
`history/dsai-2026-12/check-dsai.mjs` checks the same, and that the tree keeps its four levels.

## Update the Vici Design System page

`vici-design.html` describes Vici from its own repository (`PRODUCT.md`, `README.md` and the docs). Its text
lives in the page. Two rules hold for it:

- **The figures are measured.** Each of the four values carries `data-fact="icons"`, `"starters"`, `"pairs"` or
  `"themes"`. After a Vici release, run `node history/vici-tab-2026-12/check-vici-tab.mjs facts` with a clone
  of ViciDesign main in `VICI_MAIN` (default `../ViciDesign`): it counts the icons and starters, reads the
  colour pairs from Vici's `check-tokens.mjs` and names any value that no longer matches.
- **Vici is linked only by buttons.** One button opens the docs, and the repository has exactly one button, styled
  like the profile buttons on the home page. Don't add text links to Vici's repository;
  `check-vici-tab.mjs links` fails if one appears.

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
with a version: `vici/dist/…?v=2.0.0-bc5a0e6` for Vici's files and `?v=20261210` for `css/site.css`,
`js/site.js`, `js/topics.js` and the data files. When you change one of those files, change its `?v=` on all five
pages (the date of the change will do), or returning visitors may see the new pages with the old styles.

**Own domain.** Under **Settings → Pages → Custom domain**, enter the domain and add the DNS records
GitHub lists there at your registrar. A Pages site has one custom domain; to use both a `.com` and a
`.de` address, make one the custom domain and forward the other to it at the registrar. The site's
address in every byline comes from Vici's `src/brand/profile.json`: when the site moves, change it
there first, then the byline's globe link on the six pages and the `url` in the home page's
structured data.

**Before going live on an own domain**, add a legal notice (Impressum) and a privacy notice: for a
professional website run from Germany these are usually expected. They can be added as a fourth page,
linked from the footer.

## Shared header, navigation and footer

The six pages repeat the same header, navigation and footer. A change there, such as a new
navigation item, goes into all six files. The navigation has five items; on `topic.html` the Data science
& AI item carries `aria-current="true"`, as the topic is part of that tab. Between 768 and 1023 px, the navigation shows only the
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
links of all six pages to the new release and commit, then run the checks below and look at the six
pages in light and dark.

### Check the pages against Vici

Clone [ViciDesign](https://github.com/VictorPflueger/ViciDesign) into a folder named `ViciDesign` next
to this repository's folder, at the commit `vici/README.md` names, and run Vici's page check on each
page from this folder:

```sh
for p in index.html prototypes.html articles.html data-science-ai.html topic.html; do node ../ViciDesign/integrations/claude/skills/vici/scripts/check-page.mjs "$p" --website; done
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
data/topics.js           ← add Data science & AI topics here (the tree)
data/topics/<id>.js      ← and an explained topic's explanation here
js/topics.js             draws the Data science & AI overview and each topic, with its exhibit
data-science-ai.html     Data science & AI: every topic
topic.html               one topic, chosen by the address: topic.html?t=temperature
vici-design.html         Vici Design System: what Vici is and does, with buttons to its docs and repository
js/site.js               turns the data files into the key figures, latest articles, cards and entries; focus for the phone menu
css/site.css             layout of the pages, on top of Vici
documents/               ← the PDFs of the CV and project overview, offered on the home page
vici/                    Vici 2.0.0, copied unchanged (stylesheet, scripts, fonts, logo, marks, portrait)
history/                 the rebuild's gates and the checks that prove them
images/prototypes/       for a prototype's own picture, if one is ever used (create the folder)
```
