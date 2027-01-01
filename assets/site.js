/* Draws the pages from the files in the content folder. To change the site,
   edit those files; this one can stay as it is. */
(async function () {
  "use strict";
  const app = document.getElementById("app");
  const atHome = location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname);
  const jobs = [];                         // what is left to do before publishing
  const isTodo = (t) => /^\s*TODO\b/i.test(t || "");

  // h("a.go", { href: "x" }, "text", otherElement, ...)
  function h(what, attrs, ...kids) {
    const [tag, ...classes] = what.split(".");
    const e = document.createElement(tag);
    if (classes.length) e.className = classes.join(" ");
    for (const [k, v] of Object.entries(attrs || {})) if (v !== null && v !== undefined && v !== false) e.setAttribute(k, v);
    e.append(...kids.flat().filter((k) => k !== null && k !== undefined && k !== false));
    return e;
  }

  // Text that may still be a TODO: marked at home, left out on the web.
  function text(t, where) {
    if (!t) return null;
    if (!isTodo(t)) return t;
    jobs.push(["Fill in: " + t.replace(/^\s*TODO:?\s*/i, ""), where]);
    return atHome ? h("span.todo", null, t.replace(/^\s*TODO:?\s*/i, "To fill in: ")) : null;
  }

  function load(id) {
    return new Promise((done) => {
      const s = h("script", { src: "content/projects/" + id + ".js" });
      const file = "content/projects/" + id + ".js";
      s.onload = () => {
        if (!site.projects[id]) jobs.push(["This project is not shown. Its file has a typing mistake, such as a missing comma or quotation mark, or its id is not \"" + id + "\".", file]);
        done();
      };
      s.onerror = () => { jobs.push(["This project is not shown, because its file was not found.", file]); done(); };
      document.head.append(s);
    });
  }

  const me = site.profile, list = site.list;
  if (!me || !list) {
    app.append(h("p.wrap", { style: "padding-block:3rem" }, "The site cannot be shown, because " + (!me ? "content/profile.js" : "content/list.js") + " has a typing mistake, such as a missing comma or quotation mark."));
    return;
  }
  for (const [id, size] of list) if (!["large", "small", "off"].includes(size)) jobs.push(['"' + id + '" has to say large, small or off. It is left out until then.', "content/list.js"]);
  const on = list.filter(([, size]) => size === "large" || size === "small");
  await Promise.all(on.map(([id]) => load(id)));
  const shown = on.filter(([id]) => site.projects[id]).map(([id, size]) => Object.assign({ size }, site.projects[id]));

  for (const p of shown) {
    const file = "content/projects/" + p.id + ".js";
    if (p.repo && !p.repoPublic) jobs.push(["Visitors cannot open the code of " + p.title + ", so the site does not link to it. Make the repository public, then set repoPublic to true, or leave it.", file]);
    if (!p.repo) jobs.push(["Decide whether " + p.title + " should link to its code. Now it does not.", file]);
  }

  function picture(im, eager) {
    const img = h("img", { src: "images/" + im.file, alt: im.alt || "", loading: eager ? null : "lazy", decoding: "async" });
    img.onerror = () => { if (atHome) img.replaceWith(h("span.todo", null, "Picture not found: images/" + im.file)); };
    if (!im.still) return img;
    return h("picture", null, h("source", { media: "(prefers-reduced-motion: reduce)", srcset: "images/" + im.still }), img);
  }
  const pageOf = (p) => "project.html#" + p.id;
  const shot = (p, eager) => p.images && p.images[0] ? h("a.shot" + (p.images[0].fit === "contain" ? ".contain" : ""), { href: pageOf(p), tabindex: "-1", "aria-hidden": "true" }, picture(p.images[0], eager)) : null;
  const demo = (p, main) => p.demo ? h("a" + (main ? ".go" : ""), { href: "demos/" + p.demo.file, target: "_blank", rel: "noopener" }, main ? "Open the demo" : "Demo") : null;

  // Runs after a page is drawn, so that it knows every TODO.
  function privateNotice() {
    if (!atHome) return;
    const n = jobs.length;
    app.prepend(h("details.private", null,
      h("summary.wrap", null, n ? "Your private copy: " + n + (n === 1 ? " thing" : " things") + " to look at before you publish" : "Your private copy: nothing left to do before you publish"),
      h("div.wrap", null, h("ol", null, jobs.map(([t, where]) => h("li", null, t + " ", h("em", null, "(" + where + ")")))),
        h("p", { style: "padding-bottom:1rem" }, "Visitors of a published site do not see this notice."))));
  }

  function drawIndex() {
    document.title = me.name + ": " + me.headline.charAt(0).toLowerCase() + me.headline.slice(1);
    const withDemo = shown.filter((p) => p.demo).length;
    const study = text(me.study, "content/profile.js, study");
    app.append(h("header.top.wrap", null,
      h("h1", null, me.name),
      h("p.headline", null, me.headline),
      study && h("p", null, study),
      h("p.intro", null, me.intro + (withDemo ? " " + withDemo + " of the " + shown.length + " run right here in the browser." : "")),
      h("nav", { "aria-label": "On this page" }, h("a", { href: "#projects" }, "Projects"), h("a", { href: "#about" }, "How I worked"), h("a", { href: "#contact" }, "Contact"))));

    const contact = () => {
      const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg");
      s.setAttribute("viewBox", "0 0 88 32"); s.setAttribute("aria-hidden", "true");
      s.innerHTML = '<rect x="37" y="3" width="14" height="26"/><path d="M0 16H36M52 16H88M36 3V29M52 3V29"/>';
      return s;
    };
    const large = h("ul.rungs", null), small = h("ul.cards", null), items = [];
    shown.forEach((p, i) => {
      const fact = p.facts && p.facts[0];
      const el = p.size === "large"
        ? h("li.rung", null, contact(), shot(p, i < 2), h("div.text", null,
            h("p.kind", null, p.kind), h("h3", null, h("a", { href: pageOf(p) }, p.title)), h("p", null, p.tagline),
            fact && h("p.key", null, fact.text),
            h("div.acts", null, demo(p, true), h("a", { href: pageOf(p) }, "More about it"))))
        : h("li.card", null, shot(p), h("div.text", null,
            h("p.kind", null, p.kind), h("h3", null, h("a", { href: pageOf(p) }, p.title)), h("p", null, p.tagline),
            p.demo && h("div.acts", null, demo(p))));
      items.push([p, el]); (p.size === "large" ? large : small).append(el);
    });
    const sub = h("h2.sub", null, "More projects");

    const topics = (site.topics || []).filter(([t]) => shown.some((p) => (p.topics || []).includes(t)));
    const buttons = [["", "All"], ...topics].map(([t, label]) => {
      const b = h("button", { type: "button", "aria-pressed": String(!t) }, label);
      b.onclick = () => {
        buttons.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        items.forEach(([p, el]) => { el.hidden = !!t && !(p.topics || []).includes(t); });
        large.hidden = ![...large.children].some((e) => !e.hidden);
        sub.hidden = ![...small.children].some((e) => !e.hidden);
      };
      return b;
    });
    sub.hidden = !small.children.length; large.hidden = !large.children.length;
    app.append(h("main.wrap", { id: "projects" },
      h("h2.sub", { style: "margin-top:0" }, "Projects"),
      topics.length > 1 && h("div.filters", { role: "group", "aria-label": "Show projects on one topic" }, buttons),
      large, sub, small));

    const role = text(me.role, "content/profile.js, role");
    const contacts = (me.contact || []).map((c) => {
      const t = text(c.text, "content/profile.js, contact, " + c.label);
      return t && h("li", null, h("span", null, c.label), " ", c.link ? h("a", { href: c.link }, t) : h("span", null, t));
    });
    app.append(h("section.about.wrap", null,
      h("div", { id: "about" }, h("h2", null, "How I worked"),
        role && h("p", null, role),
        h("p", null, "Every checked result on a project page names the file it comes from, and every project page lists what the project cannot do.")),
      h("div", { id: "contact" }, h("h2", null, "Contact"), h("ul.contact", null, contacts))));
    app.append(h("footer.wrap", null, h("p", null, "Some demos include material by others: ", h("a", { href: "sources.html" }, "sources and licences"), ".")));

    // the rung nearest to the middle of the window is live
    const rungs = [...large.children];
    let waiting = false;
    const light = () => {
      waiting = false;
      const mid = innerHeight * 0.45;
      let best = null, d = Infinity;
      for (const r of rungs) if (!r.hidden) { const b = r.getBoundingClientRect(), x = Math.abs((b.top + b.bottom) / 2 - mid); if (x < d) { d = x; best = r; } }
      rungs.forEach((r) => r.classList.toggle("on", r === best));
    };
    addEventListener("scroll", () => { if (!waiting) { waiting = true; requestAnimationFrame(light); } }, { passive: true });
    addEventListener("resize", light);
    light();
    privateNotice();
    if (location.hash.length > 1) { const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
  }

  function drawProject() {
    const before = jobs.length;
    app.replaceChildren();
    const id = decodeURIComponent(location.hash.slice(1)), i = shown.findIndex((p) => p.id === id), p = shown[i];
    const back = h("nav.back.wrap", null, h("a", { href: "index.html" }, "All projects"));
    if (!p) {
      document.title = "Project not found: " + me.name;
      app.append(back, h("main.wrap", null, h("h1", null, "This project is not on the site"), h("p", null, "The list on the first page has every project that is.")));
      privateNotice(); return;
    }
    document.title = p.title + ": " + me.name;
    const fig = (im, eager) => h("figure" + (im.small ? ".small" : ""), null, picture(im, eager), im.caption && h("figcaption", null, im.caption));
    const src = (f) => p.repo && p.repoPublic ? h("a", { href: p.repo + "/blob/HEAD/" + f.source }, f.source) : f.source;
    const role = text(p.role, "content/projects/" + p.id + ".js, role");
    const imgs = p.images || [], facts = p.facts || [], limits = p.limits || [];
    const prev = shown[i - 1], next = shown[i + 1];
    app.append(back, h("main.wrap", null,
      h("header.head", null, h("p.kind", null, p.kind), h("h1", null, p.title), h("p.tagline", null, p.tagline),
        h("div.acts", null, demo(p, true), p.repo && p.repoPublic && h("a", { href: p.repo }, "Code on GitHub"), p.demo && p.demo.note && h("span.note", null, p.demo.note))),
      imgs[0] && fig(imgs[0], true),
      h("div.body", null,
        h("div", null,
          (p.summary || []).map((t) => h("p", null, t)),
          role && [h("h2", null, "My part"), h("p", null, role)],
          facts.length > 0 && [h("h2", null, "Checked results"), h("ul.list.checked", null, facts.map((f) => h("li", null, f.text, f.source && h("small", null, "From ", src(f)))))],
          limits.length > 0 && [h("h2", null, "Limits"), h("ul.list", null, limits.map((t) => h("li", null, t)))]),
        h("aside", null, h("dl", null,
          p.skills && h("div", null, h("dt", null, "What it shows"), p.skills.map((s) => h("dd", null, s))),
          p.tech && h("div", null, h("dt", null, "Made with"), h("dd", null, p.tech.join(", "))),
          p.credit && h("div", null, h("dt", null, "Data by others"), h("dd", null, p.credit))))),
      imgs.length > 1 && h("div.more", null, imgs.slice(1).map((im) => fig(im))),
      h("nav.pager", { "aria-label": "Other projects" },
        prev ? h("a", { href: pageOf(prev) }, "Previous: " + prev.title) : h("span"),
        next ? h("a", { href: pageOf(next) }, "Next: " + next.title) : h("span"))));
    privateNotice();
    jobs.length = before;
    scrollTo(0, 0);
  }

  if (document.body.dataset.page === "project") { addEventListener("hashchange", drawProject); drawProject(); }
  else {
    for (const p of shown) if (isTodo(p.role)) jobs.push([p.title + ": " + p.role.replace(/^\s*TODO:?\s*/i, ""), "content/projects/" + p.id + ".js, role"]);
    drawIndex();
  }
  document.documentElement.dataset.ready = "yes";
})();
