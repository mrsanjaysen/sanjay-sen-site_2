/* Sanjay Sen - site behaviour */
(() => {
  const SITE = {
    email: "mrsanjaysen@gmail.com",
    phone: "+1 416 818 3634",
    phoneHref: "tel:+14168183634",
    linkedin: "https://www.linkedin.com/in/sensanjay/",
    instagram: "https://www.instagram.com/sencanvasstudio/",
    medium: "https://medium.com/@sanjaysen",
    mediumUser: "sanjaysen",
    location: "Ontario, Canada · Working across North America",
    // Instagram feed for the "When I'm not designing" mosaic on Profile (latest 12 posts).
    // Instagram does not let a website read posts directly, so the feed comes from a free
    // Behold.so account connected to @sencanvasstudio. Paste its JSON feed URL here.
    // Left empty, the strip shows the four artwork images in assets/img.
    instagramFeed: "",
  };
  // SHA-256 of the Work page password. To change it, run:
  //   printf 'newpassword' | shasum -a 256
  // and paste the result here.
  const WORK_HASH = "b7791363d5971b2d817f9b0a655dda2734738cbec312333148d61271ef042dcf";

  const page = document.body.dataset.page || "home";
  const icons = {
    in: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.5c0-1.3-.02-3-1.83-3-1.83 0-2.1 1.43-2.1 2.9V21H9z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>',
    md: '<svg viewBox="0 0 24 24" fill="currentColor"><ellipse cx="7" cy="12" rx="6" ry="6.5"/><ellipse cx="17" cy="12" rx="3" ry="6.2"/><ellipse cx="22.2" cy="12" rx="1.1" ry="5.6"/></svg>',
    up: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
  };

  /* ---------- nav + footer ---------- */
  const navItems = [
    ["my-work.html", "My work", "work"],
    ["my-story.html", "My story", "profile"],
    ["ai-practice.html", "AI Practice", "ai"],
    ["my-perspectives.html", "My perspectives", "notes"],
    ["resume.html", "Resume", "resume"],
    ["contact.html", "Contact", "contact"],
  ];
  const link = (href, label, key) =>
    `<a href="${href}" class="${key === page ? "active" : ""}"><span data-t="${label}">${label}</span></a>`;
  const nav = document.createElement("nav");
  nav.className = "nav";
  nav.innerHTML =
    `<a href="index.html" class="brand"><span data-t="Sanjay Sen">Sanjay Sen</span></a>` +
    `<div class="links" style="display:contents">${navItems.map((n) => link(...n)).join("")}</div>` +
    `<button class="menu-btn" aria-label="Menu">Menu</button>`;
  document.body.prepend(nav);
  const menuBtn = nav.querySelector(".menu-btn");
  const closeIcon = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" fill="none"/></svg>`;
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuBtn.innerHTML = open ? closeIcon : "Menu";
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Menu");
    menuBtn.setAttribute("aria-expanded", open);
  };
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
  // On small screens the links need their own block to stack.
  const mq = matchMedia("(max-width: 900px)");
  const fixLinks = () => (nav.querySelector(".links").style.display = mq.matches ? "" : "contents");
  mq.addEventListener("change", fixLinks); fixLinks();

  const wipe = document.createElement("div");
  wipe.className = "wipe";
  document.body.prepend(wipe);

  if (!document.body.hasAttribute("data-no-footer")) {
    const f = document.createElement("footer");
    f.className = "footer";
    // The footer is the contact block (same as the Contact page, which hides it).
    const copy = (v) => `<span data-copy="${v}" style="text-decoration:underline;cursor:copy">copy</span>`;
    f.innerHTML = `
      <button class="to-top" aria-label="Back to top">${icons.up}</button>
      <div class="contact-head">
        <div>
          <div class="tag reveal">Contact</div>
          <h2 class="h-xl" data-lines="0.2">Building an agent?<br><span class="accent">Let’s talk.</span></h2>
        </div>
        <p class="muted reveal d2">From strategy to hands-on design, I help teams build AI agents people trust. Open to leadership, fractional and advisory roles.</p>
      </div>
      <div class="contact-grid">
        <a class="c-item reveal" href="mailto:${SITE.email}" target="_blank" rel="noopener"><span class="tag">Email</span><span class="val">${SITE.email}</span><span class="small muted">The best way to reach me about roles</span><span class="go">→</span></a>
        <a class="c-item reveal d1" href="${SITE.phoneHref}"><span class="tag">Phone</span><span class="val">${SITE.phone}</span><span class="small muted">I’m on Eastern Time</span><span class="go">→</span></a>
        <a class="c-item reveal" href="${SITE.linkedin}" target="_blank" rel="noopener"><span class="tag">LinkedIn</span><span class="val">in/sensanjay</span><span class="small muted">My career, recommendations and updates</span><span class="go">↗</span></a>
        <a class="c-item reveal d1" href="${SITE.instagram}" target="_blank" rel="noopener"><span class="tag">Instagram</span><span class="val">@sencanvasstudio</span><span class="small muted">My paintings, sketches and pyrography</span><span class="go">↗</span></a>
      </div>
      <div class="footer-legal"><span>© ${new Date().getFullYear()} Sanjay Sen</span><span>AI Product &amp; Design Leader</span><span>${SITE.location}</span></div>`;
    document.body.append(f);
    f.querySelector(".to-top").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ---------- testimonials: click an avatar, or let it rotate every 7s ---------- */
  const testi = document.querySelector("[data-testimonials]");
  if (testi) {
    const items = [...testi.querySelectorAll(".testi-item")];
    const btns = [...testi.querySelectorAll(".testi-avatars button")];
    let cur = 0, paused = false;
    const show = (n) => {
      cur = (n + items.length) % items.length;
      items.forEach((it, i) => it.classList.toggle("is-active", i === cur));
      btns.forEach((b, i) => { b.classList.toggle("is-active", i === cur); b.setAttribute("aria-selected", i === cur); });
    };
    btns.forEach((b, i) => b.addEventListener("click", () => show(i)));
    testi.addEventListener("mouseenter", () => (paused = true));
    testi.addEventListener("mouseleave", () => (paused = false));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) setInterval(() => !paused && show(cur + 1), 7000);
  }

  /* ---------- page transitions ---------- */
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("ready")));
  setTimeout(() => document.body.classList.add("ready"), 400);
  addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("leaving"); });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a || a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey) return;
    const href = a.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || /^https?:/.test(href)) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => (location.href = href), 480);
  });

  /* ---------- text splitting ---------- */
  document.querySelectorAll("[data-lines]").forEach((el) => {
    el.classList.add("lines");
    el.innerHTML = el.innerHTML
      .split(/<br\s*\/?>/i)
      .map((l, i) => `<span class="ln"><span style="transition-delay:${0.08 * i + (+el.dataset.lines || 0)}s">${l}</span></span>`)
      .join("");
  });
  document.querySelectorAll(".scrub").forEach((el) => {
    const walk = (node, hl) => {
      [...node.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((t) => {
            if (!t) return;
            if (/^\s+$/.test(t)) return frag.append(t);
            const s = document.createElement("span");
            s.className = "w" + (hl ? " hl" : "");
            s.textContent = t;
            frag.append(s);
          });
          c.replaceWith(frag);
        } else if (c.nodeType === 1) walk(c, hl || c.classList.contains("hl"));
      });
    };
    walk(el, false);
  });

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(
    (ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }),
    { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
  );
  const observe = (root = document) =>
    root.querySelectorAll(".reveal, .lines, .img-reveal, .draw, [data-count]").forEach((el) => { if (!el.closest(".intro") || !el.closest(".intro").querySelector(".scrub")) io.observe(el); });
  observe();
  window.__observe = observe;

  /* ---------- count-up numbers ---------- */
  const countIO = new IntersectionObserver((ents) => ents.forEach((en) => {
    if (!en.isIntersecting) return;
    countIO.unobserve(en.target);
    const el = en.target, end = +el.dataset.count, pad = el.dataset.pad ? +el.dataset.pad : 0, t0 = performance.now(), dur = 1800;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = Math.round(end * (1 - Math.pow(1 - p, 4)));
      el.firstChild.textContent = String(v).padStart(pad, "0");
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }), { threshold: 0.4 });
  document.querySelectorAll("[data-count]").forEach((el) => {
    if (!el.firstChild || el.firstChild.nodeType !== 3) el.prepend(document.createTextNode(""));
    el.firstChild.textContent = "0".padStart(+el.dataset.pad || 1, "0");
    countIO.observe(el);
  });

  /* ---------- scroll-linked effects ---------- */
  const scrubs = [...document.querySelectorAll(".scrub")];
  const drifts = [...document.querySelectorAll("[data-drift]")];
  const parallax = [...document.querySelectorAll("[data-parallax]")];
  const progress = [...document.querySelectorAll("[data-progress]")];
  const onScroll = () => {
      // White header once the first section (hero or page heading) has scrolled under it.
      const first = document.querySelector(".hero, .page-head");
      nav.classList.toggle("scrolled", first ? first.getBoundingClientRect().bottom <= nav.offsetHeight : scrollY > 10);
    const vh = innerHeight;
    scrubs.forEach((el) => {
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const words = el.querySelectorAll(".w"), n = Math.floor(p * words.length * 1.05);
      words.forEach((w, i) => w.classList.toggle("on", i < n));
      // Text below a scroll-coloured sentence (paragraph, button) appears only once the sentence is fully coloured.
      if (n >= words.length) el.closest(".intro")?.querySelectorAll(".reveal:not(.in)").forEach((r) => r.classList.add("in"));
    });
    drifts.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      const p = (vh - r.top) / (vh + r.height);
      el.style.transform = `translateX(${(-p * 45 + 8).toFixed(2)}%)`;
    });
    // data-progress: sets --p from 0 to 1 as the element crosses the middle of the screen.
    progress.forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--p", Math.min(1, Math.max(0, (vh * 0.75 - r.top) / (r.height + vh * 0.25))).toFixed(3));
    });
    parallax.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      el.style.transform = `translateY(${(r.top * -(+el.dataset.parallax || 0.15)).toFixed(1)}px)`;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();

  /* ---------- work page: password gate ---------- */
  const gate = document.querySelector("#gate-form");
  if (gate) {
    const KEY = "ss-work-unlocked";
    const unlock = () => {
      document.body.classList.add("unlocked");
      document.querySelectorAll("[data-file]").forEach((a) => (a.href = a.dataset.file));
      document.querySelectorAll("iframe[data-src]").forEach((f) => (f.src = f.dataset.src));
      observe(document.querySelector(".vault"));
      scrollTo(0, 0);
      onScroll();
    };
    const sha = async (s) => {
      if (!crypto.subtle) return null;
      const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    };
    if (sessionStorage.getItem(KEY) === WORK_HASH) unlock();
    const msg = gate.querySelector(".gate-msg"), input = gate.querySelector("input");
    const eyeBtn = gate.querySelector(".pw-toggle");
    if (eyeBtn) eyeBtn.addEventListener("click", () => {
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      eyeBtn.setAttribute("aria-pressed", show);
      eyeBtn.setAttribute("aria-label", show ? "Hide password" : "Show password");
      input.focus();
    });
    gate.addEventListener("submit", async (e) => {
      e.preventDefault();
      const h = await sha(input.value.trim());
      if (h === WORK_HASH) {
        sessionStorage.setItem(KEY, h);
        msg.className = "gate-msg"; msg.textContent = "Access granted. Opening…";
        document.body.classList.add("leaving");
        setTimeout(() => { unlock(); document.body.classList.remove("leaving"); }, 520);
      } else {
        msg.className = "gate-msg err";
        msg.textContent = h === null ? "This browser can't check the password here. Open the site over https." : "That password didn't work. It's on my resume, or ask me for it.";
        gate.classList.remove("shake"); void gate.offsetWidth; gate.classList.add("shake");
        input.select();
      }
    });
    document.querySelector("#lock-again")?.addEventListener("click", () => {
      sessionStorage.removeItem(KEY); location.reload();
    });
  }

  /* ---------- Medium posts (My perspectives, AI Practice, My story) ----------
     Every post lives in posts.json, which a daily GitHub Action keeps up to date
     (.github/workflows/medium-posts.yml). Medium's feed only returns the latest 10,
     so the saved list is what lets the site show and count older posts. The live
     feed is also read, so a new post appears before the next daily run.
     Any element with data-medium gets posts. Options:
     data-limit="3"   how many to show (default: all)
     data-filter="ai|agent"   only posts whose title or tags match (case-insensitive)
     data-featured   make the first post large
     data-offset="1"  skip the first N matching posts
     data-exclude="slug-text"  leave out posts whose link matches (e.g. one featured by hand)
     An element with id="post-count" shows the total number of posts. */
  const postsEls = [...document.querySelectorAll("[data-medium]")];
  if (postsEls.length) {
    const feed = `https://medium.com/feed/@${SITE.mediumUser}`;
    const strip = (html) => { const d = document.createElement("div"); d.innerHTML = html; return d.textContent.replace(/\s+/g, " ").trim(); };
    const firstImg = (html) => ([...html.matchAll(/<img[^>]+src="([^"]+)"/g)].map((m) => m[1]).find((u) => !/medium\.com\/_\/stat/.test(u))) || "";
    const fmt = (d) => new Date(d.replace(" ", "T")).toLocaleDateString("en-US", { month: "short", day: "2-digit", year: "numeric" });
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const idOf = (link) => (link.match(/-([0-9a-f]{10,})(?:\?|$)/) || [])[1] || link;

    // Turn an rss2json feed item into the same shape as a posts.json entry.
    const fromFeed = (it) => {
      const body = it.content || it.description || "";
      const text = strip(body);
      const link = it.link.split("?")[0];
      return {
        id: idOf(link), title: it.title, link, pubDate: it.pubDate, categories: it.categories || [],
        excerpt: text.slice(0, 260), minutes: Math.max(1, Math.round(text.split(" ").length / 230)),
        thumbnail: it.thumbnail && /^https?:/.test(it.thumbnail) ? it.thumbnail : firstImg(body),
      };
    };
    // Saved list plus live feed, newest first; the feed wins for posts in both.
    const merge = (saved, live) => {
      const byId = new Map(saved.map((p) => [p.id, p]));
      live.forEach((p) => byId.set(p.id, { ...byId.get(p.id), ...p, thumbnail: p.thumbnail || (byId.get(p.id) || {}).thumbnail || "" }));
      return [...byId.values()].sort((a, b) => (a.pubDate < b.pubDate ? 1 : -1));
    };

    const renderOne = (postsEl, all) => {
      const limit = +postsEl.dataset.limit || Infinity;
      const offset = +postsEl.dataset.offset || 0;
      const filter = postsEl.dataset.filter ? new RegExp(postsEl.dataset.filter, "i") : null;
      const exclude = postsEl.dataset.exclude ? new RegExp(postsEl.dataset.exclude, "i") : null;
      const featured = postsEl.hasAttribute("data-featured");
      let pool = exclude ? all.filter((p) => !exclude.test(p.link)) : all;
      let items = filter ? pool.filter((p) => filter.test(p.title + " " + p.categories.join(" "))) : pool;
      if (filter && !items.length) items = pool;
      items = items.slice(offset, offset + limit);
      if (!items.length) return;
      postsEl.innerHTML = items.map((p, i) => `
        <a class="post reveal ${featured && i === 0 ? "featured" : ""} ${p.thumbnail ? "" : "no-thumb"}" href="${esc(p.link)}" target="_blank" rel="noopener">
          <div class="date">${fmt(p.pubDate)}<br>${p.minutes} min read</div>
          <div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.excerpt)}</p>
            <div class="chips">${p.categories.slice(0, 4).map((c) => `<span>${esc(c)}</span>`).join("")}</div>
          </div>
          <div class="thumb">${p.thumbnail ? `<img src="${esc(p.thumbnail)}" alt="" loading="lazy">` : ""}</div>
        </a>`).join("");
      observe(postsEl);
    };

    let saved = [], live = [], shown = "";
    const render = () => {
      const all = merge(saved, live);
      const key = JSON.stringify(all);
      if (!all.length || key === shown) return;
      shown = key;
      postsEls.forEach((el) => renderOne(el, all));
      const count = document.querySelector("#post-count");
      if (count) count.textContent = all.length;
    };
    const fail = () => {
      if (shown) return;
      postsEls.forEach((el) => el.innerHTML = `<div class="notes-empty">The latest posts couldn't load just now. <a class="accent" href="${SITE.medium}" target="_blank" rel="noopener">Read them on Medium →</a></div>`);
    };

    // Medium's RSS can't be read from a browser on another site, so it goes through rss2json
    // (which refreshes about once an hour). The last copy is kept so pages draw instantly.
    const CACHE = "ss-medium-cache";
    try { const c = JSON.parse(localStorage.getItem(CACHE) || "null"); if (c && c.items) live = c.items.map(fromFeed); } catch (e) {}
    const savedReq = fetch("posts.json", { cache: "no-cache" }).then((r) => r.json()).then((d) => { saved = d; render(); }).catch(() => {});
    const liveReq = fetch(`https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed)}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.status !== "ok") throw new Error(d.message);
        localStorage.setItem(CACHE, JSON.stringify({ t: Date.now(), items: d.items }));
        live = d.items.map(fromFeed);
        render();
      }).catch(() => {});
    Promise.all([savedReq, liveReq]).then(() => { render(); if (!shown) fail(); });
  }

  /* ---------- contact: copy to clipboard ---------- */
  document.querySelectorAll("[data-copy]").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (!navigator.clipboard) return;
      e.preventDefault();
      navigator.clipboard.writeText(el.dataset.copy).then(() => {
        let t = document.querySelector(".copy-toast");
        if (!t) { t = document.createElement("div"); t.className = "copy-toast"; document.body.append(t); }
        t.textContent = `Copied ${el.dataset.copy}`;
        t.classList.add("show");
        setTimeout(() => t.classList.remove("show"), 1800);
      });
    });
  });

  /* ---------- Instagram strip (Profile) ---------- */
  const igEl = document.querySelector("[data-instagram]");
  if (igEl && SITE.instagramFeed) {
    const esc = (s) => String(s || "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const render = (data) => {
      // Up to 12 posts fill the mosaic; if the feed has fewer, the remaining tiles keep their artwork images.
      const posts = (Array.isArray(data) ? data : data.posts || []).slice(0, 12);
      if (!posts.length) return;
      const tiles = [...igEl.children];
      posts.forEach((p, i) => {
        const img = (p.sizes && p.sizes.medium && p.sizes.medium.mediaUrl) || (p.mediaType === "VIDEO" ? p.thumbnailUrl : p.mediaUrl);
        const alt = (p.prunedCaption || p.caption || "Artwork by Sanjay Sen").split("\n")[0].slice(0, 120);
        if (!tiles[i] || !img) return;
        tiles[i].href = p.permalink || SITE.instagram;
        tiles[i].classList.remove("empty");
        tiles[i].innerHTML = `<img src="${esc(img)}" alt="${esc(alt)}" loading="lazy"><span class="tile-ig" aria-hidden="true">@sencanvasstudio</span>`;
      });
      observe(igEl);
    };
    const KEY = "ss-ig-cache";
    const cached = JSON.parse(localStorage.getItem(KEY) || "null");
    if (cached && Date.now() - cached.t < 3600e3) render(cached.d);
    else fetch(SITE.instagramFeed).then((r) => r.json()).then((d) => {
      localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d }));
      render(d);
    }).catch(() => cached && render(cached.d)); // on failure the artwork images stay
  }


  /* ---------- skills wheel (Profile, "My approach") ----------
     Data lives in <script id="wheel-data"> on my-story.html. */
  const wheelEl = document.querySelector("[data-wheel]");
  const wheelData = document.getElementById("wheel-data");
  if (wheelEl && wheelData) {
    const { groups, skills } = JSON.parse(wheelData.textContent);
    const N = skills.length, step = 360 / N, R = [46, 92, 138, 184];
    const pt = (r, a) => { const t = (a * Math.PI) / 180; return `${(r * Math.cos(t)).toFixed(2)} ${(r * Math.sin(t)).toFixed(2)}`; };
    const sector = (r0, r1, a0, a1) =>
      `M${pt(r1, a0)}A${r1} ${r1} 0 0 1 ${pt(r1, a1)}L${pt(r0, a1)}A${r0} ${r0} 0 0 0 ${pt(r0, a0)}Z`;
    // Labels in the lower half run the other way so they read left to right.
    const labelArc = (r, a0, a1) => {
      const mid = (((a0 + a1) / 2) % 360 + 360) % 360, low = mid > 0 && mid < 180;
      const rr = low ? r + 10 : r, big = a1 - a0 > 180 ? 1 : 0;
      return low ? `M${pt(rr, a1)}A${rr} ${rr} 0 ${big} 0 ${pt(rr, a0)}` : `M${pt(rr, a0)}A${rr} ${rr} 0 ${big} 1 ${pt(rr, a1)}`;
    };
    const order = [2, 1, 0]; // AI fills first, then Design, then Product and business
    let svg = `<svg viewBox="-270 -270 540 540" role="img" aria-label="Skills wheel: ${groups.map((g) => g.name).join(", ")}">`;
    skills.forEach((s, i) => {
      const a0 = i * step - 0.001, a1 = (i + 1) * step, tone = groups[s.group].tone;
      svg += `<g class="seg" tabindex="0" data-i="${i}" aria-label="${s.name}">`;
      for (let k = 0; k < 3; k++) {
        const d = (order.indexOf(s.group) * 0.3 + k * 0.14).toFixed(2);
        svg += `<path class="${k < s.depth ? `t-${tone} r${k}` : "empty"}" style="--d:${d}s" d="${sector(R[k], R[k + 1], a0, a1)}"/>`;
      }
      // Long names go on two lines, ordered to read top to bottom on screen.
      const words = s.name.split(" ");
      let lines = [s.name];
      if (s.name.length > 13 && words.length > 1) {
        let best = 1;
        for (let w = 1; w < words.length; w++) if (Math.abs(words.slice(0, w).join(" ").length - s.name.length / 2) < Math.abs(words.slice(0, best).join(" ").length - s.name.length / 2)) best = w;
        lines = [words.slice(0, best).join(" "), words.slice(best).join(" ")];
      }
      const mid = (((a0 + a1) / 2) % 360 + 360) % 360, low = mid > 0 && mid < 180;
      const radii = lines.length === 1 ? [low ? 200 : 192] : low ? [198, 210] : [202, 190];
      lines.forEach((ln, li) => {
        svg += `<path id="wl${i}_${li}" d="${labelArc(low ? radii[li] - 10 : radii[li], a0, a1)}" fill="none"/><text class="w-label"><textPath href="#wl${i}_${li}" startOffset="50%" text-anchor="middle">${ln}</textPath></text>`;
      });
      svg += `</g>`;
    });
    groups.forEach((g, gi) => {
      const idx = skills.map((s, i) => (s.group === gi ? i : -1)).filter((i) => i >= 0);
      const a0 = idx[0] * step + 1.5, a1 = (idx[idx.length - 1] + 1) * step - 1.5;
      svg += `<path class="g-arc t-${g.tone}" d="M${pt(224, a0)}A224 224 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${pt(224, a1)}"/>`;
      svg += `<path id="gl${gi}" d="${labelArc(238, a0, a1)}" fill="none"/><text class="g-label"><textPath href="#gl${gi}" startOffset="50%" text-anchor="middle">${g.name}</textPath></text>`;
    });
    svg += `<circle class="w-core" r="44"/><text class="w-me" text-anchor="middle" dy="7">Me</text></svg>`;
    wheelEl.innerHTML = svg;

    // Compact legend, used on small screens where the curved labels are too small to read.
    const legend = document.createElement("div");
    legend.className = "wheel-legend";
    legend.innerHTML = order.map((gi) => `<div><span class="lg-h t-${groups[gi].tone}">${groups[gi].name}</span>${skills.map((s, i) => (s.group === gi ? `<button type="button" data-i="${i}">${s.name}</button>` : "")).join("")}</div>`).join("");
    wheelEl.parentElement.append(legend); // below the description, so a tap shows the text right under the wheel

    const info = wheelEl.parentElement.querySelector(".wheel-info");
    const initial = info.innerHTML;
    const segs = [...wheelEl.querySelectorAll(".seg")];
    const select = (i) => {
      const s = skills[i], g = groups[s.group];
      wheelEl.classList.add("focus");
      segs.forEach((el, j) => el.classList.toggle("on", j === i));
      legend.querySelectorAll("button").forEach((b) => b.classList.toggle("on", +b.dataset.i === i));
      info.innerHTML = `<span class="wi-group">${g.name}</span><b class="wi-name">${s.name}</b><p class="wi-desc">${s.desc}</p>`;
    };
    const reset = () => {
      wheelEl.classList.remove("focus");
      segs.forEach((el) => el.classList.remove("on"));
      legend.querySelectorAll("button").forEach((b) => b.classList.remove("on"));
      info.innerHTML = initial;
    };
    segs.forEach((el) => {
      const i = +el.dataset.i;
      el.addEventListener("mouseenter", () => select(i));
      el.addEventListener("focus", () => select(i));
      el.addEventListener("click", () => select(i));
    });
    wheelEl.addEventListener("mouseleave", () => { if (!wheelEl.contains(document.activeElement)) reset(); });
    legend.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => select(+b.dataset.i)));
  }

})();

/* How I decide (home): keep the "+" midway between the end of the Design text and the start of the Business column */
(() => {
  const cols = document.querySelector(".dc-cols");
  if (!cols) return;
  const plus = cols.querySelector(".dc-plus"), [left, right] = cols.querySelectorAll(".dc-col");
  const place = () => {
    plus.style.translate = "0 0";
    if (innerWidth <= 900) return;
    const r = document.createRange();
    const textR = Math.max(...[...left.querySelectorAll("h3, dd")].map((e) => { r.selectNodeContents(e); return r.getBoundingClientRect().right; }));
    const mid = (textR + right.getBoundingClientRect().left) / 2;
    const p = plus.getBoundingClientRect();
    plus.style.translate = `${Math.round(mid - (p.left + p.width / 2))}px 0`;
  };
  addEventListener("load", place);
  addEventListener("resize", place);
  if (document.fonts) document.fonts.ready.then(place);
  place();
})();
