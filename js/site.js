/* Victor Pflüger's website: builds the home page's Exhibit 1 and key figures, the prototype cards and
 * the article entries from data/prototypes.js and data/articles.js.
 *
 * A plain script rather than a module, so the pages also work when opened straight from disk. Every
 * value from the data files goes into the page as text (textContent), never as markup, and everything
 * is built from Vici 2.0's components (vici/dist/vici.min.css). An entry with a missing or malformed
 * value is left out with a warning in the browser console (F12), so one typo never breaks a page.
 */
(function () {
  "use strict";

  /* The kinds of card on the Prototypes, demos and tech-showcases page: the tag's word and the card's
     hint. A kind is a category, so its tag is Vici's neutral tag with the word in it: colour is kept
     for status and for the point. */
  var SHOWCASE_KINDS = {
    prototype: { label: "Prototype",     cta: "Open the prototype" },
    demo:      { label: "Demo",          cta: "Open the demo" },
    showcase:  { label: "Tech-showcase", cta: "Open the showcase" }
  };

  /* The parts of the Prototypes, demos and tech-showcases page, in the order they appear. A card's
     group (data/prototypes.js) says which part it sits in; a card without one is functional. The
     key is also the heading's id, so prototypes.html#methodological leads straight to that part. */
  var GROUPS = {
    functional:     { heading: "Functional prototypes, demos & tech-showcases" },
    methodological: { heading: "Methodological prototypes & tools" }
  };

  /* The kinds of entry on the Articles, events & features page: the tag's label and the card's
     hint. "dated" kinds take place on a day, so the ones still to come are marked as upcoming. */
  var KINDS = {
    article:    { label: "Article",    cta: "Read on" },
    whitepaper: { label: "Whitepaper", cta: "Read on" },
    event:      { label: "Event",      cta: "Details on", dated: true },
    talk:       { label: "Talk",       cta: "Details on", dated: true },
    feature:    { label: "Feature",    cta: "Read on" },
    podcast:    { label: "Podcast",    cta: "Listen on" },
    interview:  { label: "Interview",  cta: "Read on" }
  };

  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---- small helpers ------------------------------------------------------------------------ */

  /* A Vici icon: a span that the stylesheet fills with the icon in the current text colour. */
  function icon(name) {
    var span = document.createElement("span");
    span.className = "vc-icon vc-icon--" + name;
    span.setAttribute("aria-hidden", "true");
    return span;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function hiddenText(text) { return el("span", "vc-visually-hidden", text); }

  function isText(value) { return typeof value === "string" && value.trim() !== ""; }

  function given(value) { return value !== undefined && value !== null && value !== ""; }

  /* An absolute web address (https:// or http://), or null. */
  function webUrl(value) {
    if (!isText(value)) return null;
    try {
      var url = new URL(value.trim());
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
    } catch (e) {
      return null;
    }
  }

  /* A file inside this site, such as images/prototypes/name.svg, or null. */
  function localPath(value) {
    if (!isText(value)) return null;
    var path = value.trim();
    if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.indexOf("//") === 0 || /(^|\/)\.\.(\/|$)/.test(path)) return null;
    return path.replace(/^\.?\//, "");
  }

  /* "www.detecon.com" -> "detecon.com"; github.com -> "GitHub". */
  function siteName(url) {
    var host = new URL(url).hostname.replace(/^www\./, "");
    return host === "github.com" ? "GitHub" : host;
  }

  /* "YYYY-MM-DD" or "YYYY-MM" -> { y, m, d, key, iso }, or null. */
  function parseDate(value) {
    if (!isText(value)) return null;
    var match = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(value.trim());
    if (!match) return null;
    var y = Number(match[1]), m = Number(match[2]), d = match[3] ? Number(match[3]) : 0;
    if (m < 1 || m > 12) return null;
    if (match[3] && (d < 1 || d > new Date(Date.UTC(y, m, 0)).getUTCDate())) return null;
    return { y: y, m: m, d: d, key: y * 10000 + m * 100 + d, iso: value.trim() };
  }

  /* 3 Sep 2026, or Sep 2026 when the day is not given. */
  function formatDate(date) {
    return (date.d ? date.d + " " : "") + MONTHS[date.m - 1] + " " + date.y;
  }

  function todayKey() {
    var now = new Date();
    return now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
  }

  function isUpcoming(date) {
    var today = todayKey();
    return date.d ? date.key >= today : Math.floor(date.key / 100) >= Math.floor(today / 100);
  }

  function warn(where, problem, consequence) {
    console.warn("[" + where + "] " + problem + (consequence ? " (" + consequence + ")" : "") + ".");
  }

  function readList(globalName, file) {
    var list = window[globalName];
    if (list === undefined) return null;
    if (!Array.isArray(list)) {
      warn(file, "should hold a list in square brackets: window." + globalName + " = [ … ];", "nothing is shown");
      return [];
    }
    return list;
  }

  /* A Vici tag: neutral for a category, or the info tone with an icon for a status (Upcoming). */
  function tag(text, status, iconName) {
    var t = el("span", "vc-tag" + (status ? " vc-tag--" + status : ""));
    if (iconName) t.appendChild(icon(iconName));
    t.appendChild(document.createTextNode(text));
    return t;
  }

  /* A second link in a card, such as "Source code" or "Also in German". Vici keeps it clickable
     above the card's own link. Links open in the same tab, so they carry no external icon. */
  function extraLink(url, text, hidden) {
    var a = el("a", "vc-button vc-button--ghost");
    a.href = url;
    a.appendChild(document.createTextNode(text));
    if (hidden) a.appendChild(hiddenText(hidden));
    return a;
  }

  /* The hint at the bottom of a card: what a click on the card does, with Vici's arrow. The card's
     own link carries the name for screen readers, so the hint is hidden from them. */
  function cardHint(text) {
    var hint = el("span", "site-card-cta", text);
    hint.setAttribute("aria-hidden", "true");
    hint.appendChild(icon("arrow-right"));
    return hint;
  }

  /* Vici's icon names, read once from its stylesheet, to check the icons named in the data. A page
     opened straight from disk may not let scripts read stylesheets; then every name is accepted. */
  var viciIcons = null;
  function isViciIcon(name) {
    if (!viciIcons) {
      viciIcons = {};
      Array.prototype.forEach.call(document.styleSheets, function (sheet) {
        var rules;
        try { rules = sheet.cssRules; } catch (e) { return; }
        (function collect(list) {
          Array.prototype.forEach.call(list || [], function (rule) {
            if (rule.cssRules) collect(rule.cssRules);
            var match = rule.selectorText && rule.selectorText.match(/\.vc-icon--[a-z0-9-]+/g);
            if (match) match.forEach(function (m) { viciIcons[m.slice(10)] = true; });
          });
        })(rules);
      });
    }
    return Object.keys(viciIcons).length === 0 || Object.prototype.hasOwnProperty.call(viciIcons, name);
  }

  /* ---- prototypes ----------------------------------------------------------------------------- */

  function checkPrototype(entry, index) {
    var where = "data/prototypes.js, entry " + (index + 1) + (entry && isText(entry.name) ? " (" + entry.name.trim() + ")" : "");
    if (!entry || typeof entry !== "object") { warn(where, "is not a { … } block", "skipped"); return null; }
    if (!isText(entry.name)) { warn(where, "needs a name", "skipped"); return null; }
    if (!isText(entry.description)) { warn(where, "needs a description", "skipped"); return null; }
    var url = webUrl(entry.url);
    if (!url) { warn(where, 'needs a url that starts with "https://"', "skipped"); return null; }

    var kindKey = isText(entry.kind) ? entry.kind.trim().toLowerCase() : "prototype";
    var kind = SHOWCASE_KINDS[kindKey];
    if (!kind) {
      warn(where, "kind should be one of: " + Object.keys(SHOWCASE_KINDS).join(", "), "shown as a prototype");
      kind = SHOWCASE_KINDS.prototype;
    }
    var group = "functional";
    if (given(entry.group)) {
      group = isText(entry.group) ? entry.group.trim().toLowerCase() : "";
      if (!Object.prototype.hasOwnProperty.call(GROUPS, group)) {
        warn(where, "group should be one of: " + Object.keys(GROUPS).join(", "), "shown with the functional ones");
        group = "functional";
      }
    }
    var item = {
      name: entry.name.trim(),
      kind: kind,
      group: group,
      subtitle: isText(entry.subtitle) ? entry.subtitle.trim() : "",
      description: entry.description.trim(),
      url: url,
      code: null,
      icon: null,
      tags: [],
      note: isText(entry.note) ? entry.note.trim() : ""
    };
    if (given(entry.code)) {
      item.code = webUrl(entry.code);
      if (!item.code) warn(where, 'code should start with "https://"', "the source link is left out");
    }
    if (given(entry.icon)) {
      // A Vici icon name such as "search", or an image file in this site for a prototype's own icon.
      var iconValue = isText(entry.icon) ? entry.icon.trim() : "";
      if (/^[a-z0-9-]+$/.test(iconValue)) {
        if (isViciIcon(iconValue)) item.viciIcon = iconValue;
        else warn(where, 'icon "' + iconValue + '" is not one of Vici\'s icons', "the card shows no mark");
      } else {
        item.icon = localPath(iconValue);
        if (!item.icon) warn(where, "icon should be a Vici icon name or a file in images/prototypes/", "the card shows no mark");
      }
    }
    if (Array.isArray(entry.tags)) {
      item.tags = entry.tags.filter(isText).map(function (t) { return t.trim(); });
    }
    return item;
  }

  /* The card's mark: the prototype's page icon on its own, large and in the text colour, as Vici 2.0
     sets no icon in a coloured shape. Without an icon there is no mark: the title says the rest. */
  function protoMark(item) {
    if (item.viciIcon) {
      var mark = icon(item.viciIcon);
      mark.classList.add("vc-icon--xl");
      return mark;
    }
    if (item.icon) {
      // a prototype's own picture, shown as it is at the icon's size
      var img = document.createElement("img");
      img.className = "site-card-img";
      img.src = item.icon;
      img.alt = "";
      img.width = 48;
      img.height = 48;
      img.decoding = "async";
      img.addEventListener("error", function () {
        warn("data/prototypes.js (" + item.name + ")", "the icon " + item.icon + " was not found", "the card shows no mark");
        img.remove();
      });
      return img;
    }
    return null;
  }

  function prototypeCard(item) {
    var li = el("li");
    var card = el("article", "vc-card vc-card--interactive");
    // The card's words are the prototype's own, written as its page and README write them, short forms and
    // product names included (SWOT, PESTEL, API); data-vc-verbatim tells Vici's short-form check so.
    card.setAttribute("data-vc-verbatim", "");
    li.appendChild(card);
    var body = el("div", "vc-card__body");

    var head = el("div", "site-card-head");
    var mark = protoMark(item);
    if (mark) head.appendChild(mark);
    var titles = el("div");
    // an h3 under its part's h2 heading
    var title = el("h3", "vc-card__title");
    var link = el("a", "vc-card__link", item.name);
    link.href = item.url;
    title.appendChild(link);
    titles.appendChild(title);
    if (item.subtitle) titles.appendChild(el("p", "vc-card__meta", item.subtitle));
    head.appendChild(titles);
    body.appendChild(head);

    body.appendChild(el("p", null, item.description));

    // What it is (prototype, demo or tech-showcase), then its topics.
    var tags = el("ul", "vc-cluster vc-cluster--sm site-tags");
    tags.setAttribute("aria-label", "Kind and topics");
    var kindItem = el("li");
    kindItem.appendChild(tag(item.kind.label));
    tags.appendChild(kindItem);
    item.tags.forEach(function (t) {
      var li = el("li");
      li.appendChild(tag(t));
      tags.appendChild(li);
    });
    body.appendChild(tags);

    if (item.note) {
      var note = el("p", "site-note");
      note.appendChild(icon("info"));
      note.appendChild(el("span", null, item.note));
      body.appendChild(note);
    }
    card.appendChild(body);

    var foot = el("div", "vc-card__footer");
    foot.appendChild(cardHint(item.kind.cta));
    if (item.code) foot.appendChild(extraLink(item.code, "Source code", " of " + item.name + " on " + siteName(item.code)));
    card.appendChild(foot);
    return li;
  }

  /* One part per group, in the order of GROUPS: a section labelled by its heading, holding the
     group's cards in Vici's grid in the order of the data file. A group without cards is left out. */
  function renderPrototypes(root, items) {
    root.textContent = "";
    if (!items.length) {
      root.appendChild(emptyNote("cube", "New prototypes, demos and tech-showcases are on their way.", "Until then, my code is on ", "GitHub", "https://github.com/VictorPflueger"));
      return;
    }
    Object.keys(GROUPS).forEach(function (key) {
      var cards = items.filter(function (item) { return item.group === key; });
      if (!cards.length) return;
      var section = el("section", "site-group");
      var heading = el("h2", "vc-h3", GROUPS[key].heading);
      heading.id = key;
      section.setAttribute("aria-labelledby", heading.id);
      section.appendChild(heading);
      var list = el("ul", "vc-grid site-cards");
      cards.forEach(function (item) { list.appendChild(prototypeCard(item)); });
      section.appendChild(list);
      root.appendChild(section);
    });
  }

  /* Exhibit 1 on the home page: every card by topic, a card's topic being its last tag. Topics keep the
     order in which the data file first names them; within a topic, the cards keep the file's order. */
  function renderWork(tbody, items) {
    tbody.textContent = "";
    if (!items.length) {
      tbody.appendChild(messageRow("New prototypes, demos and tech-showcases are on their way."));
      return;
    }
    var topics = [];
    var byTopic = {};
    items.forEach(function (item) {
      var topic = item.tags.length ? item.tags[item.tags.length - 1] : "Other";
      if (!byTopic[topic]) { byTopic[topic] = []; topics.push(topic); }
      byTopic[topic].push(item);
    });
    topics.forEach(function (topic) {
      byTopic[topic].forEach(function (item, index) {
        var tr = el("tr");
        if (index === 0) {
          tr.className = "site-topic-first";
          var th = el("th", null, topic);
          if (byTopic[topic].length > 1) {
            th.scope = "rowgroup";
            th.rowSpan = byTopic[topic].length;
          } else {
            th.scope = "row";
          }
          tr.appendChild(th);
        }
        var td = el("td");
        var row = el("div", "site-proto-row");
        row.setAttribute("data-vc-verbatim", "");   // the prototype's own name and subtitle, as on its card
        var link = el("a", null, item.name);
        link.href = item.url;
        row.appendChild(link);
        if (item.subtitle) row.appendChild(el("span", null, item.subtitle));
        td.appendChild(row);
        tr.appendChild(td);
        tbody.appendChild(tr);
      });
    });
  }

  /* ---- articles, events and features -------------------------------------------------------- */

  function checkArticle(entry, index) {
    var where = "data/articles.js, entry " + (index + 1) + (entry && isText(entry.title) ? " (" + entry.title.trim().slice(0, 40) + ")" : "");
    if (!entry || typeof entry !== "object") { warn(where, "is not a { … } block", "skipped"); return null; }
    if (!isText(entry.title)) { warn(where, "needs a title", "skipped"); return null; }
    if (!isText(entry.publisher)) { warn(where, "needs a publisher", "skipped"); return null; }
    var date = parseDate(entry.date);
    if (!date) { warn(where, 'needs a date written as "YYYY-MM-DD"', "skipped"); return null; }
    var url = webUrl(entry.url);
    if (!url) { warn(where, 'needs a url that starts with "https://"', "skipped"); return null; }

    var kindKey = isText(entry.kind) ? entry.kind.trim().toLowerCase() : "";
    var kind = KINDS[kindKey];
    if (!kind) {
      warn(where, "kind should be one of: " + Object.keys(KINDS).join(", "), "shown as an article");
      kind = KINDS.article;
    }
    // The same piece in other languages: each needs a language and its own web address.
    var translations = [];
    if (given(entry.translations)) {
      if (!Array.isArray(entry.translations)) {
        warn(where, 'translations should be a list: [{ language: "German", url: "https://…" }]', "left out");
      } else {
        entry.translations.forEach(function (t, i) {
          var tUrl = t && webUrl(t.url);
          if (t && isText(t.language) && tUrl) translations.push({ language: t.language.trim(), url: tUrl, host: siteName(tUrl) });
          else warn(where, "translation " + (i + 1) + ' needs a language and a url that starts with "https://"', "left out");
        });
      }
    }
    return {
      title: entry.title.trim(),
      publisher: entry.publisher.trim(),
      date: date,
      url: url,
      host: siteName(url),
      label: isText(entry.label) ? entry.label.trim() : kind.label,
      cta: kind.cta,
      upcoming: Boolean(kind.dated) && isUpcoming(date),
      place: isText(entry.place) ? entry.place.trim() : "",
      description: isText(entry.description) ? entry.description.trim() : "",
      role: isText(entry.role) ? entry.role.trim() : "",
      language: isText(entry.language) ? entry.language.trim() : "",
      translations: translations
    };
  }

  function metaItem(iconName, text) {
    var span = el("span");
    span.appendChild(icon(iconName));
    span.appendChild(document.createTextNode(text));
    return span;
  }

  /* An entry: the title first, then the kind, publisher, date and place under it, because Vici puts
     no label over a heading. */
  function articleCard(item) {
    var card = el("li", "vc-card vc-card--interactive site-entry");
    // titles, publishers and summaries as the publication words them (T-Systems, DIGITAL X, APEX)
    card.setAttribute("data-vc-verbatim", "");
    var body = el("div", "vc-card__body");

    // titles are quoted as published and often long: the text face at h5's size, not the serif
    var title = el("h3", "vc-card__title vc-h5");
    var link = el("a", "vc-card__link", item.title);
    link.href = item.url;
    link.appendChild(hiddenText(" (on " + item.host + ")"));
    title.appendChild(link);
    body.appendChild(title);

    var meta = el("p", "site-entry__meta");
    meta.appendChild(tag(item.label));
    if (item.upcoming) meta.appendChild(tag("Upcoming", "info", "clock"));
    meta.appendChild(el("span", null, item.publisher));
    var time = el("time");
    time.dateTime = item.date.iso;
    time.appendChild(icon("calendar"));
    time.appendChild(document.createTextNode(formatDate(item.date)));
    meta.appendChild(time);
    if (item.place) meta.appendChild(metaItem("pin", item.place));
    if (item.language) meta.appendChild(metaItem("globe", "In " + item.language));
    body.appendChild(meta);

    if (item.description) body.appendChild(el("p", null, item.description));

    var foot = el("div", "site-entry__foot");
    if (item.role) foot.appendChild(el("span", "site-entry__role", item.role));
    foot.appendChild(cardHint(item.cta + " " + item.host));
    item.translations.forEach(function (t) {
      foot.appendChild(extraLink(t.url, "Also in " + t.language, ": " + item.title + " (on " + t.host + ")"));
    });
    body.appendChild(foot);

    card.appendChild(body);
    return card;
  }

  function renderArticles(root, items) {
    root.textContent = "";
    if (!items.length) {
      root.appendChild(emptyNote("book", "New articles and events are on their way.", "Until then, my publications are listed on ", "LinkedIn", "https://www.linkedin.com/in/victorpflueger"));
      return;
    }
    var groups = [];
    items.forEach(function (item) {
      var group = groups[groups.length - 1];
      if (!group || group.year !== item.date.y) {
        group = { year: item.date.y, items: [] };
        groups.push(group);
      }
      group.items.push(item);
    });
    groups.forEach(function (group) {
      var section = el("section", "site-year");
      var heading = el("h2", "vc-h3", String(group.year));
      heading.id = "year-" + group.year;
      section.setAttribute("aria-labelledby", heading.id);
      section.appendChild(heading);
      var list = el("ul", "vc-stack site-entries");
      group.items.forEach(function (item) { list.appendChild(articleCard(item)); });
      section.appendChild(list);
      root.appendChild(section);
    });
  }

  /* ---- shared ----------------------------------------------------------------------------- */

  /* Vici's empty state: its icon, what is missing and where to look instead. */
  function emptyNote(iconName, title, before, linkText, linkUrl) {
    var note = el("div", "vc-empty");
    var art = el("div", "vc-empty__art");
    art.setAttribute("aria-hidden", "true");
    art.appendChild(icon(iconName));
    note.appendChild(art);
    note.appendChild(el("p", "vc-empty__title", title));
    var text = el("p", "vc-empty__text", before);
    var link = el("a", null, linkText);
    link.href = linkUrl;
    link.rel = "me";
    text.appendChild(link);
    text.appendChild(document.createTextNode("."));
    note.appendChild(text);
    return note;
  }

  // A one-cell row across the table, for when Exhibit 1 has no prototypes to show.
  function messageRow(text) {
    var row = document.createElement("tr");
    var cell = document.createElement("td");
    cell.colSpan = 2;
    cell.textContent = text;
    row.appendChild(cell);
    return row;
  }

  function setText(selector, text) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), function (node) { node.textContent = text; });
  }

  function init() {
    var rawPrototypes = readList("PROTOTYPES", "data/prototypes.js");
    var rawArticles = readList("ARTICLES", "data/articles.js");

    if (rawPrototypes) {
      var prototypes = rawPrototypes.map(checkPrototype).filter(Boolean);
      var prototypeRoot = document.getElementById("prototype-list");
      if (prototypeRoot) renderPrototypes(prototypeRoot, prototypes);
      var workRows = document.getElementById("work-rows");
      if (workRows) renderWork(workRows, prototypes);
      setText('[data-count="prototypes"]', String(prototypes.length));
      setText('[data-noun="prototypes"]', prototypes.length === 1
        ? "prototype, demo or tech-showcase" : "prototypes, demos and tech-showcases");
    } else {
      var rows = document.getElementById("work-rows");
      if (rows) {
        rows.textContent = "";
        rows.appendChild(messageRow("The list of prototypes could not be loaded."));
      }
    }

    if (rawArticles) {
      var articles = rawArticles.map(checkArticle).filter(Boolean);
      // Newest first; entries on the same date keep the order of the file.
      articles = articles
        .map(function (item, index) { return { item: item, index: index }; })
        .sort(function (a, b) { return b.item.date.key - a.item.date.key || a.index - b.index; })
        .map(function (pair) { return pair.item; });
      var articleRoot = document.getElementById("article-list");
      if (articleRoot) renderArticles(articleRoot, articles);
      setText('[data-count="articles"]', String(articles.length));

      var upcoming = articles.filter(function (item) { return item.upcoming; });
      var past = articles.filter(function (item) { return !item.upcoming; });
      var next = upcoming[upcoming.length - 1];
      var latest = past[0];
      setText('[data-latest="articles"]',
        next ? "next " + MONTHS[next.date.m - 1] + " " + next.date.y
          : latest ? "latest " + MONTHS[latest.date.m - 1] + " " + latest.date.y
          : "coming soon");
    }
  }

  /* ---- header menu -------------------------------------------------------------------------- */

  /* On phones the links fold into a menu behind Vici's toggle, but in the page they come before
     the toggle, so after opening the menu with the keyboard, Tab would skip them. When the menu
     opens from the keyboard (Enter or Space: a click without a pointer), focus moves to its first
     link; Escape closes it and returns to the toggle (vici.js). Pointer clicks keep their focus. */
  document.addEventListener("click", function (event) {
    var toggle = event.target instanceof Element ? event.target.closest(".vc-header__toggle") : null;
    if (!toggle || event.detail !== 0) return;
    window.setTimeout(function () {
      var first = document.querySelector(".vc-header__nav a");
      if (toggle.getAttribute("aria-expanded") === "true" && first) first.focus();
    }, 0);
  });

  try {
    init();
  } catch (error) {
    console.error("[js/site.js] The lists could not be built:", error);
  }
})();
