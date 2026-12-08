/* Victor Pflüger's website: the Data science & AI tab. Draws the overview of every topic (data-science-ai.html)
 * and one topic's explanation (topic.html?t=<id>) from data/topics.js and data/topics/<id>.js.
 *
 * A plain script rather than a module, so the pages also work when opened straight from disk. Every value
 * from the data files goes into the page as text (textContent), never as markup; the one exception is
 * [[…]] in a topic's one sentence, which becomes Vici's highlighter (<mark>). Everything is built from
 * Vici 2.0's components. A topic with a missing or malformed value is skipped with a warning in the browser
 * console (F12), so one typo never breaks the page. README.md, "Add a Data science & AI topic", explains
 * every field read here.
 */
(function () {
  "use strict";

  var MAX_DEPTH = 4;
  var LEVELS = { basics: "Basics", intermediate: "Intermediate", advanced: "Advanced" };
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  /* The version of the topic files, so a browser fetches an explanation again after it changes. */
  var VERSION = "20261208";

  /* ---- small helpers ------------------------------------------------------------------------ */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }
  function icon(name) {
    var span = el("span", "vc-icon vc-icon--" + name);
    span.setAttribute("aria-hidden", "true");
    return span;
  }
  function isText(value) { return typeof value === "string" && value.trim() !== ""; }
  function warn(where, problem, consequence) {
    console.warn("[" + where + "] " + problem + (consequence ? " (" + consequence + ")" : "") + ".");
  }
  function topicHref(id) { return "topic.html?t=" + encodeURIComponent(id); }
  /* A number as the page writes it: 59.6, 0.5, 1,470; with a unit after a no-break space. */
  function num(value, digits) {
    return Number(value).toLocaleString("en-GB", { minimumFractionDigits: digits || 0, maximumFractionDigits: digits === undefined ? 2 : digits });
  }
  function withUnit(value, unit, digits) { return num(value, digits) + (unit ? " " + unit : ""); }
  function longDate(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || "");
    return m ? Number(m[3]) + " " + MONTHS[Number(m[2]) - 1] + " " + m[1] : "";
  }
  /* Text with [[…]] around the words that carry the point: those words go under the highlighter. */
  function marked(text) {
    var frag = document.createDocumentFragment();
    String(text).split(/(\[\[[\s\S]*?\]\])/).forEach(function (part) {
      if (!part) return;
      var m = /^\[\[([\s\S]*)\]\]$/.exec(part);
      frag.appendChild(m ? el("mark", null, m[1]) : document.createTextNode(part));
    });
    return frag;
  }

  /* ---- the tree --------------------------------------------------------------------------------- */

  /* Reads data/topics.js into a tree: every node with its children, its parent and its depth (1 for an
     area). A block without an id or a title, with an id used twice, a parent that doesn't exist or a place
     deeper than four levels is left out with a warning. */
  function readTree() {
    var list = window.VIP_TOPICS;
    if (!Array.isArray(list)) {
      warn("data/topics.js", "should hold a list in square brackets: window.VIP_TOPICS = [ … ];", "nothing is shown");
      list = [];
    }
    var byId = {}, nodes = [];
    list.forEach(function (entry, index) {
      var where = "data/topics.js, entry " + (index + 1);
      if (!entry || typeof entry !== "object") { warn(where, "is not a { … } block", "skipped"); return; }
      if (!isText(entry.id) || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(entry.id)) { warn(where, "needs an id in lower case with hyphens", "skipped"); return; }
      where += " (" + entry.id + ")";
      if (!isText(entry.title)) { warn(where, "needs a title", "skipped"); return; }
      if (byId[entry.id]) { warn(where, "uses an id that an earlier entry already has", "skipped"); return; }
      var node = {
        id: entry.id,
        title: entry.title.trim(),
        abbr: isText(entry.abbr) ? entry.abbr.trim() : "",
        aka: Array.isArray(entry.aka) ? entry.aka.filter(isText) : [],
        summary: isText(entry.summary) ? entry.summary.trim() : "",
        name: entry.name === true,
        explained: entry.explained === true,
        parentId: isText(entry.parent) ? entry.parent.trim() : "",
        children: [],
        index: nodes.length
      };
      byId[node.id] = node;
      nodes.push(node);
    });
    var kept = [];
    nodes.forEach(function (node) {
      var depth = 1, p = node.parentId, seen = {};
      while (p) {
        if (!byId[p]) { warn("data/topics.js (" + node.id + ")", 'has the parent "' + p + '", which is not in the list', "skipped"); return; }
        if (seen[p]) { warn("data/topics.js (" + node.id + ")", "sits under itself", "skipped"); return; }
        seen[p] = true;
        depth += 1;
        p = byId[p].parentId;
      }
      if (depth > MAX_DEPTH) { warn("data/topics.js (" + node.id + ")", "is on level " + depth + "; the tree has at most " + MAX_DEPTH, "skipped"); return; }
      node.depth = depth;
      kept.push(node);
    });
    var tree = { byId: {}, areas: [], all: kept };
    kept.forEach(function (node) { tree.byId[node.id] = node; });
    kept.forEach(function (node) {
      if (!node.parentId) tree.areas.push(node);
      else if (tree.byId[node.parentId]) { node.parent = tree.byId[node.parentId]; node.parent.children.push(node); }
    });
    return tree;
  }

  /* The name of a topic as the page shows it: the title, with its short form after it in brackets. */
  function label(node) { return node.title + (node.abbr ? " (" + node.abbr + ")" : ""); }
  function descendants(node) {
    var out = [];
    node.children.forEach(function (c) { out.push(c); out.push.apply(out, descendants(c)); });
    return out;
  }
  function ancestors(node) {
    var out = [];
    for (var p = node.parent; p; p = p.parent) out.unshift(p);
    return out;
  }
  function areaOf(node) { return ancestors(node)[0] || node; }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  /* A topic's name as a link to its page, or as text while it is planned. */
  function topicName(node, tag) {
    var out;
    if (node.explained) {
      out = el("a", "site-topic-link", label(node));
      out.href = topicHref(node.id);
    } else {
      out = el(tag || "span", "site-topic-planned", label(node));
    }
    // a topic's name is a name: its short forms stay as people write them, which data-vc-verbatim tells
    // Vici's short-form check; the explanation itself writes every short form out
    out.setAttribute("data-vc-verbatim", "");
    return out;
  }

  /* ---- the overview: data-science-ai.html ------------------------------------------------------ */

  function renderOverview(tree, root) {
    var areaNav = document.getElementById("area-nav");
    root.textContent = "";
    var total = tree.all.length - tree.areas.length;
    var explained = tree.all.filter(function (n) { return n.explained; }).length;

    var legend = el("p", "site-dsai__legend");
    legend.appendChild(document.createTextNode(plural(total, "topic", "topics") + " in " + plural(tree.areas.length, "area", "areas") + ", " + explained + " of them explained so far. "));
    legend.appendChild(el("span", "site-topic-link-sample", "Underlined names"));
    legend.appendChild(document.createTextNode(" open an explanation; the others are planned."));
    root.appendChild(legend);

    tree.areas.forEach(function (area) {
      if (areaNav) {
        var li = el("li");
        var a = el("a", null, area.title);
        a.href = "#area-" + area.id;
        li.appendChild(a);
        areaNav.appendChild(li);
      }
      var under = descendants(area);
      var section = el("section", "site-area");
      section.id = "area-" + area.id;
      section.setAttribute("data-topic", area.id);
      var head = el("div", "site-area__head");
      var h2 = el("h2", null, area.title);
      h2.id = "area-title-" + area.id;
      section.setAttribute("aria-labelledby", h2.id);
      head.appendChild(h2);
      if (area.summary) head.appendChild(el("p", null, area.summary));
      head.appendChild(el("p", "site-area__count", plural(under.length, "topic", "topics") + ", " + under.filter(function (n) { return n.explained; }).length + " explained"));
      section.appendChild(head);

      var fields = el("div", "site-area__fields");
      area.children.forEach(function (field) {
        var box = el("div", "site-field");
        box.setAttribute("data-topic", field.id);
        var h3 = el("h3");
        h3.appendChild(topicName(field));
        box.appendChild(h3);
        if (field.summary) box.appendChild(el("p", "site-field__summary", field.summary));
        if (field.children.length) box.appendChild(topicList(field.children));
        fields.appendChild(box);
      });
      section.appendChild(fields);
      root.appendChild(section);
    });

    var nav = document.querySelector(".site-dsai__nav");
    if (nav) nav.hidden = !tree.areas.length;
    setUpSearch(tree, root, total);
  }

  /* Topics on levels 3 and 4: a ruled list, a topic's own topics indented under it. */
  function topicList(nodes) {
    var ul = el("ul", "site-topic-list");
    nodes.forEach(function (node) {
      var li = el("li");
      li.setAttribute("data-topic", node.id);
      li.appendChild(topicName(node));
      if (node.children.length) li.appendChild(topicList(node.children));
      ul.appendChild(li);
    });
    return ul;
  }

  /* The search: shows the topics whose name, short form or other names hold every word typed, with the
     fields and areas they sit in, and hides the rest. */
  function setUpSearch(tree, root, total) {
    var field = document.querySelector(".site-dsai__search");
    var input = document.getElementById("topic-search");
    var count = document.getElementById("topic-count");
    if (!field || !input || !count) return;
    field.hidden = false;
    var idle = "Search " + plural(total, "topic", "topics") + " by name or short form, such as retrieval or temperature.";
    count.textContent = idle;
    var fold = function (s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, " ").trim(); };
    var haystack = {};
    tree.all.forEach(function (n) { haystack[n.id] = fold([n.title, n.abbr].concat(n.aka).join(" ")); });
    var elements = root.querySelectorAll("[data-topic]");
    var empty = el("p", "site-dsai__none");
    empty.hidden = true;
    root.appendChild(empty);

    input.addEventListener("input", function () {
      var words = fold(input.value).split(" ").filter(Boolean);
      if (!words.length) {
        Array.prototype.forEach.call(elements, function (e) { e.hidden = false; });
        empty.hidden = true;
        count.textContent = idle;
        return;
      }
      var show = {}, hits = 0;
      tree.all.forEach(function (n) {
        var hay = haystack[n.id];
        if (!words.every(function (w) { return hay.indexOf(w) !== -1; })) return;
        if (n.depth > 1) hits += 1;
        show[n.id] = true;
        ancestors(n).forEach(function (a) { show[a.id] = true; });
        descendants(n).forEach(function (d) { show[d.id] = true; });
      });
      Array.prototype.forEach.call(elements, function (e) { e.hidden = !show[e.getAttribute("data-topic")]; });
      empty.hidden = hits > 0;
      empty.textContent = "No topic matches “" + input.value.trim() + "”. Try a shorter word, or clear the search to see every topic.";
      count.textContent = hits ? plural(hits, "topic matches", "topics match") + " “" + input.value.trim() + "”." : "No topic matches.";
    });
  }

  /* ---- one topic: topic.html?t=<id> ------------------------------------------------------------- */

  function renderTopicPage(tree, article) {
    var id = new URLSearchParams(window.location.search).get("t") || "";
    var node = tree.byId[id];
    var h1 = document.getElementById("page-title");
    if (!node) {
      h1.textContent = "Topic not found";
      document.title = "Topic not found · Data science & AI · Victor Pflüger";
      article.appendChild(emptyState("search", id ? "There is no topic called “" + id + "” here." : "This address names no topic.", "Every topic is listed on ", "Data science & AI", "data-science-ai.html"));
      return;
    }
    h1.textContent = label(node);
    h1.setAttribute("data-vc-verbatim", "");
    document.title = node.title + " · Data science & AI · Victor Pflüger";

    var path = document.getElementById("topic-path");
    ancestors(node).forEach(function (a) {
      var li = el("li");
      var link = el("a", null, label(a));
      link.setAttribute("data-vc-verbatim", "");
      link.href = a.depth === 1 ? "data-science-ai.html#area-" + a.id : topicHref(a.id);
      li.appendChild(link);
      path.appendChild(li);
    });
    var here = el("li");
    var current = el("span", null, label(node));
    current.setAttribute("data-vc-verbatim", "");
    current.setAttribute("aria-current", "page");
    here.appendChild(current);
    path.appendChild(here);

    renderNearby(node);

    if (!node.explained) { renderPlanned(node, article); return; }
    window.VIP_TOPIC = function (body) {
      window.VIP_TOPIC = function () {};
      var problem = checkBody(body, node, tree);
      if (problem) { warn("data/topics/" + node.id + ".js", problem, "shown as planned"); renderPlanned(node, article); return; }
      renderBody(body, node, tree, article);
    };
    var script = document.createElement("script");
    script.src = "data/topics/" + node.id + ".js?v=" + VERSION;
    script.addEventListener("error", function () {
      warn("data/topics.js (" + node.id + ")", "is marked explained, but data/topics/" + node.id + ".js was not found", "shown as planned");
      renderPlanned(node, article);
    });
    document.head.appendChild(script);
  }

  function emptyState(iconName, title, before, linkText, href) {
    var box = el("div", "vc-empty");
    var art = el("div", "vc-empty__art");
    art.setAttribute("aria-hidden", "true");
    art.appendChild(icon(iconName));
    box.appendChild(art);
    box.appendChild(el("p", "vc-empty__title", title));
    var text = el("p", "vc-empty__text", before);
    var a = el("a", null, linkText);
    a.href = href;
    text.appendChild(a);
    text.appendChild(document.createTextNode("."));
    box.appendChild(text);
    return box;
  }

  /* A topic without its explanation yet: says so, and lists the topics under it, which may be. */
  function renderPlanned(node, article) {
    article.textContent = "";
    var area = areaOf(node);
    article.appendChild(emptyState("clock", "This topic is not explained yet.", "It is planned under " + (node.parent ? label(node.parent) : area.title) + ". Until then, every topic that is explained is on ", "Data science & AI", "data-science-ai.html#area-" + area.id));
    if (node.children.length) {
      var section = part("Topics under " + node.title, "under");
      section.appendChild(topicList(node.children));
      article.appendChild(section);
    }
  }

  /* The side navigation: the topic's parent and the topics beside it, this one marked. */
  function renderNearby(node) {
    var nav = document.getElementById("topic-nav");
    if (!nav || !node.parent) return;
    var box = el("div");
    var title = el("p", "vc-sidenav__title", label(node.parent));
    title.setAttribute("data-vc-verbatim", "");
    box.appendChild(title);
    var ul = el("ul");
    node.parent.children.forEach(function (sib) {
      var li = el("li");
      var a = el("a", sib.explained ? null : "site-topic-planned", label(sib));
      a.href = topicHref(sib.id);
      if (sib === node) a.setAttribute("aria-current", "page");
      a.setAttribute("data-vc-verbatim", "");
      li.appendChild(a);
      ul.appendChild(li);
    });
    box.appendChild(ul);
    nav.appendChild(box);
    nav.hidden = false;
  }

  /* What a topic's file must hold; the first thing missing, or "". */
  function checkBody(b, node, tree) {
    if (!b || typeof b !== "object") return "does not call VIP_TOPIC({ … })";
    if (b.id !== node.id) return 'has the id "' + b.id + '" instead of "' + node.id + '"';
    var need = ["oneLine", "picture", "matters"];
    for (var i = 0; i < need.length; i++) if (!isText(b[need[i]])) return "needs " + need[i];
    if (!Array.isArray(b.steps) || b.steps.length < 3 || b.steps.length > 5 || !b.steps.every(isText)) return "needs 3 to 5 steps";
    if (!Array.isArray(b.watchOut) || !b.watchOut.length) return "needs at least one point under watchOut";
    if (!b.exhibit || !EXHIBITS[b.exhibit.kind]) return "needs an exhibit of one of these kinds: " + Object.keys(EXHIBITS).join(", ");
    if (!isText(b.exhibit.caption) || !/^Source: /.test(b.exhibit.source || "")) return 'needs an exhibit caption and a source that starts with "Source: "';
    if (!Array.isArray(b.sources) || !b.sources.length) return "needs at least one source";
    return "";
  }

  /* A part of the explanation: a section with its heading. */
  function part(heading, key) {
    var section = el("section", "site-topic__part");
    var h2 = el("h2", null, heading);
    h2.id = "part-" + key;
    section.setAttribute("aria-labelledby", h2.id);
    section.appendChild(h2);
    return section;
  }

  function renderBody(b, node, tree, article) {
    article.textContent = "";
    var lead = document.getElementById("topic-lead");
    lead.textContent = "";
    lead.appendChild(marked(b.oneLine));
    lead.hidden = false;

    // what it takes: level, reading time and what to read first
    var meta = el("div", "site-topic__meta");
    var facts = el("ul", "vc-cluster vc-cluster--sm site-tags");
    facts.setAttribute("aria-label", "About this explanation");
    if (LEVELS[b.level]) { var lv = el("li"); lv.appendChild(el("span", "vc-tag", LEVELS[b.level])); facts.appendChild(lv); }
    if (b.minutes) { var mn = el("li"); var t = el("span", "vc-tag"); t.appendChild(icon("clock")); t.appendChild(document.createTextNode(withUnit(b.minutes, "min") + " read")); mn.appendChild(t); facts.appendChild(mn); }
    meta.appendChild(facts);
    var before = (b.before || []).map(function (id) { return tree.byId[id]; }).filter(Boolean);
    if (before.length) {
      var p = el("p", "site-topic__before", "Read first: ");
      before.forEach(function (n, i) {
        if (i) p.appendChild(document.createTextNode(i === before.length - 1 ? " and " : ", "));
        var a = el("a", null, label(n));
        a.href = topicHref(n.id);
        p.appendChild(a);
      });
      meta.appendChild(p);
    }
    article.appendChild(meta);

    var s = part("Picture it", "picture");
    s.appendChild(el("p", "site-topic__prose", b.picture));
    article.appendChild(s);

    s = part("How it works", "steps");
    var ol = el("ol", "site-topic__steps");
    b.steps.forEach(function (step) { ol.appendChild(el("li", null, step)); });
    s.appendChild(ol);
    article.appendChild(s);

    s = part("See it", "exhibit");
    if (isText(b.exhibit.note)) s.appendChild(el("p", "site-topic__prose", b.exhibit.note));
    s.appendChild(exhibit(b.exhibit));
    article.appendChild(s);

    s = part("Why it matters", "matters");
    s.appendChild(el("p", "site-topic__prose", b.matters));
    article.appendChild(s);

    s = part("Watch out", "watch");
    var ul = el("ul", "site-topic__prose");
    b.watchOut.forEach(function (w) { ul.appendChild(el("li", null, w)); });
    s.appendChild(ul);
    article.appendChild(s);

    if (Array.isArray(b.deeper) && b.deeper.length) {
      s = part("Go deeper", "deeper");
      var acc = el("div", "vc-accordion");
      var det = el("details");
      det.appendChild(el("summary", null, "The details, for readers who want them"));
      var inner = el("div", "vc-accordion__content");
      b.deeper.forEach(function (d) { inner.appendChild(el("p", null, d)); });
      det.appendChild(inner);
      acc.appendChild(det);
      s.appendChild(acc);
      article.appendChild(s);
    }

    if (Array.isArray(b.terms) && b.terms.length) {
      s = part("Words used here", "terms");
      var wrap = el("div", "vc-table-wrap site-topic__terms");
      var table = el("table", "vc-table vc-table--compact");
      var thead = el("thead");
      var hr = el("tr");
      hr.appendChild(el("th", null, "Word")).setAttribute("scope", "col");
      hr.appendChild(el("th", null, "What it means here")).setAttribute("scope", "col");
      thead.appendChild(hr);
      table.appendChild(thead);
      var tbody = el("tbody");
      b.terms.forEach(function (pair) {
        var tr = el("tr");
        tr.appendChild(el("th", null, pair[0])).setAttribute("scope", "row");
        tr.appendChild(el("td", null, pair[1]));
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      wrap.appendChild(table);
      s.appendChild(wrap);
      article.appendChild(s);
    }

    var related = (b.related || []).map(function (id) { return tree.byId[id]; }).filter(Boolean);
    if (related.length) {
      s = part("Read next", "next");
      var rl = el("ul", "site-topic-list");
      related.forEach(function (n) {
        var li = el("li");
        var a = el("a", n.explained ? "site-topic-link" : "site-topic-link site-topic-planned", label(n));
        a.href = topicHref(n.id);
        a.setAttribute("data-vc-verbatim", "");
        li.appendChild(a);
        if (!n.explained) li.appendChild(el("span", "site-topic-list__note", " (planned)"));
        rl.appendChild(li);
      });
      s.appendChild(rl);
      article.appendChild(s);
    }

    s = part("Sources", "sources");
    var src = el("ol", "site-topic__sources");
    // a source keeps its own title, short forms included, as a citation does
    src.setAttribute("data-vc-verbatim", "");
    b.sources.forEach(function (pair) {
      var li = el("li");
      var a = el("a", null, pair[0]);
      a.href = pair[1];
      li.appendChild(a);
      src.appendChild(li);
    });
    s.appendChild(src);
    if (longDate(b.checked)) s.appendChild(el("p", "site-topic__checked", "Checked against these sources on " + longDate(b.checked) + "."));
    article.appendChild(s);

    if (window.Vici && typeof window.Vici.init === "function") window.Vici.init(article);
  }

  /* ---- exhibits ---------------------------------------------------------------------------------- */

  /* Every exhibit is Vici's: a numbered caption over an ink rule, the figure, and a source line. One kind
     of figure per kind of question; README.md lists them. */
  function exhibit(x) {
    var fig = el("figure", "vc-exhibit");
    var cap = el("figcaption");
    cap.appendChild(el("span", "vc-exhibit__no", "Exhibit 1"));
    cap.appendChild(document.createTextNode(x.caption));
    fig.appendChild(cap);
    fig.appendChild(EXHIBITS[x.kind](x));
    // the source line is a citation and keeps its names as written (NVIDIA)
    var source = el("p", "vc-exhibit__source", x.source);
    source.setAttribute("data-vc-verbatim", "");
    fig.appendChild(source);
    return fig;
  }

  var EXHIBITS = {
    /* bars: how a few values compare. With several views, a segmented control picks the one on show. */
    bars: function (x) {
      var box = el("div", "site-exhibit");
      var views = Array.isArray(x.views) && x.views.length ? x.views : [{ label: "", rows: x.rows || [] }];
      var chosen = Math.max(0, views.findIndex(function (v) { return v.selected; }));
      var bars = el("div", "vc-bars");
      bars.setAttribute("role", "img");
      if (x.axis && x.axis.length > 1) bars.style.setProperty("--vc-bars-ticks", String(x.axis.length - 1));
      var max = x.max || 100;
      var rows = views[chosen].rows.map(function (r) {
        var row = el("div", "vc-bars__row" + (r[0] === x.point ? " is-point" : ""));
        row.appendChild(el("span", "vc-bars__label", r[0]));
        var track = el("span", "vc-bars__track");
        var bar = el("span", "vc-bars__bar");
        track.appendChild(bar);
        row.appendChild(track);
        var value = el("span", "vc-bars__value");
        row.appendChild(value);
        bars.appendChild(row);
        return { bar: bar, value: value, name: r[0] };
      });
      if (x.axis) {
        var axis = el("div", "vc-bars__axis");
        axis.setAttribute("aria-hidden", "true");
        x.axis.forEach(function (a) { axis.appendChild(el("span", null, a)); });
        bars.appendChild(axis);
      }
      function show(i) {
        var view = views[i];
        var said = [];
        view.rows.forEach(function (r, j) {
          var row = rows[j];
          if (!row) return;
          row.bar.style.setProperty("--value", String(Math.min(100, (r[1] / max) * 100)));
          row.value.textContent = withUnit(r[1], x.unit, 1);
          said.push(r[0] + " " + withUnit(r[1], x.unit, 1));
        });
        bars.setAttribute("aria-label", (view.label ? x.control + " " + view.label + ": " : "") + said.join(", "));
      }
      if (views.length > 1) {
        var seg = el("div", "vc-segmented site-exhibit__control");
        seg.setAttribute("role", "radiogroup");
        seg.setAttribute("aria-label", x.control || "View");
        var name = "view-" + Math.random().toString(36).slice(2, 8);
        var labelText = el("span", "site-exhibit__control-label", x.control);
        labelText.setAttribute("aria-hidden", "true");
        box.appendChild(labelText);
        views.forEach(function (v, i) {
          var lab = el("label");
          var input = el("input");
          input.type = "radio";
          input.name = name;
          input.value = String(i);
          if (i === chosen) input.checked = true;
          input.addEventListener("change", function () { if (input.checked) show(i); });
          lab.appendChild(input);
          lab.appendChild(el("span", null, v.label));
          seg.appendChild(lab);
        });
        box.appendChild(seg);
      }
      box.appendChild(bars);
      show(chosen);
      return box;
    },

    /* matrix: how strongly each item relates to each other one, as a table shaded on Vici's sequential
       ramp. The values stay in the cells, so the table reads without the colour. */
    matrix: function (x) {
      var wrap = el("div", "vc-table-wrap site-matrix-wrap");
      var table = el("table", "site-matrix");
      var thead = el("thead");
      var hr = el("tr");
      var corner = el("th", "site-matrix__corner");
      corner.appendChild(el("span", null, x.rowsLabel + " ↓"));
      corner.appendChild(el("span", null, x.colsLabel + " →"));
      corner.setAttribute("scope", "col");
      hr.appendChild(corner);
      x.labels.forEach(function (l) { var th = el("th", null, l); th.setAttribute("scope", "col"); hr.appendChild(th); });
      thead.appendChild(hr);
      table.appendChild(thead);
      var tbody = el("tbody");
      x.labels.forEach(function (rowLabel, i) {
        var tr = el("tr");
        var th = el("th", null, rowLabel);
        th.setAttribute("scope", "row");
        tr.appendChild(th);
        x.labels.forEach(function (colLabel, j) {
          var v = (x.values[i] || [])[j];
          var td = el("td");
          if (v === undefined || v === null) {
            td.className = "site-heat site-heat--off";
            td.appendChild(el("span", "vc-visually-hidden", "not looked at"));
          } else {
            // six steps of the ramp; step 4 is skipped, as site.css says
            var shade = v < 10 ? 1 : v < 20 ? 2 : v < 35 ? 3 : v < 50 ? 5 : v < 75 ? 6 : 7;
            td.className = "site-heat site-heat--" + shade;
            var isPoint = x.point && x.point[0] === i && x.point[1] === j;
            td.appendChild(document.createTextNode(num(v)));
            if (isPoint) td.classList.add("is-point");
          }
          tr.appendChild(td);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
      wrap.appendChild(table);
      return wrap;
    },

    /* timeline: when things happen, on one time axis: spans with their length in words over a track of
       events, the first of them the point. */
    timeline: function (x) {
      var box = el("div", "site-timeline");
      var pct = function (t) { return String((t / x.end) * 100); };
      var spans = el("div", "site-timeline__spans");
      (x.spans || []).forEach(function (s) {
        var span = el("div", "site-timeline__span", s.label);
        span.style.setProperty("--from", pct(s.from));
        span.style.setProperty("--to", pct(s.to));
        spans.appendChild(span);
      });
      box.appendChild(spans);
      var track = el("div", "site-timeline__track");
      for (var i = 0; i < x.tokens; i++) {
        var tick = el("span", "site-timeline__tick" + (i === 0 ? " is-point" : ""));
        tick.style.setProperty("--at", pct(x.first + i * x.gap));
        track.appendChild(tick);
      }
      box.appendChild(track);
      var axis = el("div", "site-timeline__axis");
      (x.axis || []).forEach(function (t) {
        var a = el("span", null, withUnit(t, x.unit));
        a.style.setProperty("--at", pct(t));
        axis.appendChild(a);
      });
      box.appendChild(axis);
      box.setAttribute("role", "img");
      box.setAttribute("aria-label", x.note || x.caption);
      return box;
    }
  };

  /* ---- start --------------------------------------------------------------------------------------- */

  function start() {
    var tree = readTree();
    var overview = document.getElementById("topic-tree");
    if (overview) renderOverview(tree, overview);
    var article = document.getElementById("topic");
    if (article) renderTopicPage(tree, article);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
