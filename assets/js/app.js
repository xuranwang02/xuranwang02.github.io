/**
 * Xuran Wang — Academic Homepage Runtime (60-30-10 + Local GSAP Edition)
 * Zero external CDN dependencies · Works via file:// or GitHub Pages
 */
(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  // Inline crisp SVG icons (offline-safe, zero CDN dependency)
  const ICONS = {
    location:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.15-.02-2.09-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.02 11.02 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.08 0 4.41-2.7 5.39-5.27 5.67.41.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    scholar:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm0 13.72L5.5 13.2v4.3c0 2.02 2.91 3.5 6.5 3.5s6.5-1.48 6.5-3.5v-4.3L12 16.72z"/></svg>',
    cv:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM8.4 17H6.9V9.6h1.5V17zm-.75-8.5a.95.95 0 1 1 0-1.9.95.95 0 0 1 0 1.9zM17.2 13.3c0 2.4-1.7 3.7-4.1 3.7h-2.9V9.6h2.9c2.5 0 4.1 1.4 4.1 3.7zm-1.6 0c0-1.5-.9-2.4-2.5-2.4h-1.4v4.8h1.4c1.6 0 2.5-.9 2.5-2.4z"/></svg>',
    email:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>',
    x:
      '<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>',
    dblp:
      '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>'
  };

  const state = {
    activeAckId: null,
    emailVisible: false,
    messageOpen: false,
    activeNavId: "about-me",
    lightboxIndex: -1,
    theme: resolveInitialTheme()
  };

  function resolveInitialTheme() {
    try {
      const saved = window.localStorage.getItem("homepage_glass_theme");
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return "light";
  }

  /* ------------------------------------------------------------------------
     Procedural SVG Rim-Lens Displacement Filter Generator
     Exact 6-Layer Liquid Glass Formula:
       offset = 1.1 * rim * (1 - d / rim)^2.6 + 5% toward middle
       Chromatic Dispersion (±15%): R × 1.15, G × 1.00, B × 0.85
     ------------------------------------------------------------------------ */
  function createRimLensDataUrl(width, height, radius, rimPx) {
    const off = document.createElement("canvas");
    off.width = width;
    off.height = height;
    const c = off.getContext("2d");
    if (!c) return "";

    const img = c.createImageData(width, height);
    const buf = img.data;
    const hw = width * 0.5;
    const hh = height * 0.5;
    const bx = Math.max(1, hw - radius);
    const by = Math.max(1, hh - radius);
    const maxOffset = Math.max(1, 1.1 * rimPx);

    for (let y = 0; y < height; y++) {
      const py = y + 0.5 - hh;
      for (let x = 0; x < width; x++) {
        const px = x + 0.5 - hw;

        // Signed distance to rounded rectangle (negative inside, 0 at edge)
        const qx = Math.abs(px) - bx;
        const qy = Math.abs(py) - by;
        const ox = Math.max(qx, 0);
        const oy = Math.max(qy, 0);
        const outside = Math.hypot(ox, oy);
        const inside = Math.min(Math.max(qx, qy), 0);
        const sdf = outside + inside - radius;
        const d = Math.max(0, -sdf);

        // Inward normal direction toward the interior of the rounded rect
        let nx = 0;
        let ny = 0;
        if (qx > 0 && qy > 0) {
          const len = Math.hypot(qx, qy) || 1;
          nx = -(Math.sign(px) * qx) / len;
          ny = -(Math.sign(py) * qy) / len;
        } else if (qx > qy) {
          nx = -Math.sign(px);
        } else {
          ny = -Math.sign(py);
        }

        // Exact bevel refraction curve: 1.1 * rim * (1 - d / rim)^2.6
        let dispX = 0;
        let dispY = 0;
        if (d < rimPx) {
          const edgeRatio = 1 - d / rimPx;
          const mag = 1.1 * rimPx * Math.pow(edgeRatio, 2.6);
          dispX += nx * mag;
          dispY += ny * mag;
        }

        // Gentle 5% center magnification toward middle
        dispX += -px * 0.05;
        dispY += -py * 0.05;

        const r = Math.max(0, Math.min(255, Math.round(128 + (dispX / maxOffset) * 127)));
        const g = Math.max(0, Math.min(255, Math.round(128 + (dispY / maxOffset) * 127)));
        const idx = (y * width + x) * 4;
        buf[idx] = r;
        buf[idx + 1] = g;
        buf[idx + 2] = 128;
        buf[idx + 3] = 255;
      }
    }

    c.putImageData(img, 0, 0);
    return off.toDataURL("image/png");
  }

  function buildLiquidGlassFilterMarkup(id, mapUrl, baseScale) {
    const scaleR = (baseScale * 1.15).toFixed(2); // Red +15%
    const scaleG = baseScale.toFixed(2);          // Green 0%
    const scaleB = (baseScale * 0.85).toFixed(2); // Blue -15%

    // Preserve Alpha=1 on all three channels and combine via feBlend mode="screen":
    // screen((R,0,0,1), (0,G,0,1)) = (R,G,0,1); screen((R,G,0,1), (0,0,B,1)) = (R,G,B,1)
    return `
      <filter id="${id}" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
        <feImage href="${mapUrl}" x="0%" y="0%" width="100%" height="100%" result="lensMap" preserveAspectRatio="none" />

        <feDisplacementMap in="SourceGraphic" in2="lensMap" scale="${scaleR}" xChannelSelector="R" yChannelSelector="G" result="dispR" />
        <feColorMatrix in="dispR" type="matrix"
          values="1 0 0 0 0
                  0 0 0 0 0
                  0 0 0 0 0
                  0 0 0 1 0" result="chanR" />

        <feDisplacementMap in="SourceGraphic" in2="lensMap" scale="${scaleG}" xChannelSelector="R" yChannelSelector="G" result="dispG" />
        <feColorMatrix in="dispG" type="matrix"
          values="0 0 0 0 0
                  0 1 0 0 0
                  0 0 0 0 0
                  0 0 0 1 0" result="chanG" />

        <feDisplacementMap in="SourceGraphic" in2="lensMap" scale="${scaleB}" xChannelSelector="R" yChannelSelector="G" result="dispB" />
        <feColorMatrix in="dispB" type="matrix"
          values="0 0 0 0 0
                  0 0 0 0 0
                  0 0 1 0 0
                  0 0 0 1 0" result="chanB" />

        <feBlend in="chanR" in2="chanG" mode="screen" result="chanRG" />
        <feBlend in="chanRG" in2="chanB" mode="screen" result="glassOut" />
      </filter>
    `;
  }

  function buildLiquidGlassLenses() {
    const svg = document.getElementById("liquid-glass-svg-defs");
    if (!svg) return;

    const cardMap = createRimLensDataUrl(220, 140, 16, 26);
    svg.innerHTML = `<defs>
      ${buildLiquidGlassFilterMarkup("liquid-lens-card", cardMap, 16)}
    </defs>`;

    // Pre-decode the displacement PNG before activating SVG backdrop-filter so the very first paint is luminous
    const preloader = new Image();
    const activate = () => {
      window.requestAnimationFrame(() => {
        document.documentElement.classList.add("glass-lens-ready");
      });
    };
    preloader.onload = activate;
    preloader.src = cardMap;
    if (typeof preloader.decode === "function") {
      preloader.decode().then(activate, activate);
    }
  }

  /* ------------------------------------------------------------------------
     Light / Dark Liquid Glass Theme Controller
     ------------------------------------------------------------------------ */
  function applyGlassTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    try {
      window.localStorage.setItem("homepage_glass_theme", state.theme);
    } catch (_) {}

    const btn = document.getElementById("theme-toggle");
    const icon = document.getElementById("theme-toggle-icon");
    if (btn && icon) {
      if (state.theme === "dark") {
        btn.setAttribute("aria-label", "Switch to light glass theme");
        icon.innerHTML =
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
      } else {
        btn.setAttribute("aria-label", "Switch to dark glass theme");
        icon.innerHTML =
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
      }
    }
  }

  function setupThemeToggle() {
    applyGlassTheme(state.theme);
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const next = state.theme === "dark" ? "light" : "dark";
      applyGlassTheme(next);
      if (window.gsap && !prefersReducedMotion()) {
        window.gsap.fromTo(
          btn,
          { rotate: -28, scale: 0.9 },
          { rotate: 0, scale: 1, duration: 0.38, ease: "back.out(1.7)", clearProps: "transform" }
        );
      }
    });
  }

  let gsapMM = null;

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function refreshScrollTriggers() {
    if (window.ScrollTrigger) {
      window.requestAnimationFrame(() => window.ScrollTrigger.refresh());
    }
  }

  function t(val) {
    if (val == null) return "";
    if (typeof val === "string") return val;
    return val.en || "";
  }

  function listOf(val) {
    if (Array.isArray(val)) return val;
    if (val && Array.isArray(val.en)) return val.en;
    return [];
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isSectionEnabled(sectionId) {
    if (sectionId === "acknowledgements") {
      return Boolean(data.acknowledgements && data.acknowledgements.people && data.acknowledgements.people.length);
    }
    if (sectionId === "projects") {
      return Boolean(data.projects && data.projects.items && data.projects.items.length);
    }
    if (sectionId === "honors-skills") {
      return Boolean(data.honorsSkills);
    }
    return true;
  }

  function getSortedAckPeople() {
    const list = (data.acknowledgements && data.acknowledgements.people ? data.acknowledgements.people : []).slice();
    if (data.acknowledgements && data.acknowledgements.sortAlphabetically) {
      list.sort((a, b) => a.name.localeCompare(b.name, "en", { sensitivity: "base" }));
    }
    return list;
  }

  function renderSectionHeading(emoji, text) {
    const emojiSpan = emoji
      ? `<span class="section-heading__emoji" aria-hidden="true">${emoji}</span>`
      : "";
    return `<h1 class="section-heading">${emojiSpan}<span>${escapeHtml(text)}</span></h1>`;
  }

  /* ------------------------------------------------------------------------
     1. Masthead Navigation
     ------------------------------------------------------------------------ */
  function renderMasthead() {
    document.documentElement.lang = "en";
    document.title = t(data.meta.title);

    const brandText = document.querySelector("#site-brand .brand-text");
    if (brandText) brandText.textContent = t(data.profile.name) || t(data.meta.brand);

    const navList = document.getElementById("nav-list");
    if (navList) {
      navList.innerHTML = data.nav
        .filter((item) => isSectionEnabled(item.id) && item.id !== "contact")
        .map((item) => {
          const activeClass = state.activeNavId === item.id ? " is-active" : "";
          return `<li><a class="nav-link${activeClass}" href="#${escapeHtml(item.id)}" data-section="${escapeHtml(item.id)}">${escapeHtml(t(item.label))}</a></li>`;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     2. Sticky Left Profile Sidebar Card
     ------------------------------------------------------------------------ */
  function renderSidebar() {
    const sidebar = document.getElementById("profile-sidebar");
    if (!sidebar) return;

    const linksHtml = (data.profile.links || [])
      .map((link) => {
        const iconSvg = ICONS[link.icon] || ICONS.cv;
        const label = escapeHtml(t(link.label));
        if (!link.url) {
          return `
            <li class="author__url-item">
              <span class="author__url-icon">${iconSvg}</span>
              <span>${label}</span>
            </li>`;
        }
        const isExternal = /^https?:\/\//i.test(link.url);
        const targetAttrs = isExternal ? ' target="_blank" rel="noopener"' : "";
        return `
          <li class="author__url-item">
            <a class="author__url-link" href="${escapeHtml(link.url)}"${targetAttrs}>
              <span class="author__url-icon">${iconSvg}</span>
              <span>${label}</span>
            </a>
          </li>`;
      })
      .join("");

    sidebar.innerHTML = `
      <div class="author__avatar-stage">
        <div class="author__avatar-wrap" id="avatar-wrap">
          <div class="author__avatar-inner">
            <img class="author__avatar" src="${escapeHtml(data.profile.avatar)}" alt="${escapeHtml(t(data.profile.avatarAlt))}" />
          </div>
          <span class="author__status-dot" title="Active Researcher at ISRC, ISCAS" aria-hidden="true"></span>
        </div>
      </div>
      <div class="author__identity">
        <h2 class="author__name">${escapeHtml(t(data.profile.name))}</h2>
        <p class="author__bio">${escapeHtml(t(data.profile.bio))}</p>
        <ul class="author__urls">${linksHtml}</ul>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     3. About Me
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const el = document.getElementById("about-me");
    if (!el) return;

    const paragraphs = listOf(data.about.paragraphs)
      .map((p) => `<p>${p}</p>`)
      .join("");
    const interests = listOf(data.about.interests)
      .map((item) => `<li class="interest-item">${item}</li>`)
      .join("");
    const closing = t(data.about.closingNote)
      ? `<p class="about-closing">${t(data.about.closingNote)}</p>`
      : "";

    el.innerHTML = `
      ${renderSectionHeading(data.about.emoji, t(data.about.heading))}
      <div class="about-card">
        <span class="card-accent-line" aria-hidden="true"></span>
        <div class="section-prose">
          ${paragraphs}
          <ul class="interest-list">${interests}</ul>
          ${closing}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     4. News
     ------------------------------------------------------------------------ */
  function renderNews() {
    const el = document.getElementById("news");
    if (!el) return;

    const itemsHtml = (data.news.items || [])
      .map(
        (item) => `
        <li class="news-item">
          <span class="news-date">${escapeHtml(t(item.date))}</span>
          <span class="news-text">${t(item.html)}</span>
        </li>`
      )
      .join("");

    el.innerHTML = `
      ${renderSectionHeading(data.news.emoji, t(data.news.heading))}
      <div class="news-card">
        <ul class="news-list">${itemsHtml}</ul>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     5. Selected Research (.paper-box) + Abstract Toggle + Figure Lightbox
     ------------------------------------------------------------------------ */
  function renderPublications() {
    const el = document.getElementById("selected-research");
    if (!el) return;

    const cardsHtml = (data.publications.items || [])
      .map((paper, idx) => {
        const authorsHtml = (paper.authors || [])
          .map((author) => {
            const nameText = escapeHtml(author.name);
            const notePart = author.note
              ? author.note.length <= 2
                ? `<sup>${escapeHtml(author.note)}</sup>`
                : ` <span style="color: var(--text-muted); font-size: 0.86em;">(${escapeHtml(author.note)})</span>`
              : "";
            return author.isOwner
              ? `<strong>${nameText}</strong>${notePart}`
              : `${nameText}${notePart}`;
          })
          .join(", ");

        const titleHtml =
          paper.titleUrl && paper.titleUrl !== "#"
            ? `<a href="${escapeHtml(paper.titleUrl)}" target="_blank" rel="noopener">${escapeHtml(paper.title)}</a>`
            : `<span>${escapeHtml(paper.title)}</span>`;

        const notes = listOf(paper.notes);
        const hasAward = notes.some((n) => /paper-award|Finalist/i.test(String(n)));
        const notesHtml = notes.length
          ? `<ul class="paper-meta-list">${notes
              .map((n) => {
                const isAwardNote = /paper-award|Finalist/i.test(String(n));
                return isAwardNote
                  ? `<li><span class="paper-award-line">${n}</span></li>`
                  : `<li>${n}</li>`;
              })
              .join("")}</ul>`
          : "";

        const abstractText = t(paper.abstract);
        const abstractId = `paper-abstract-${idx}`;
        const linkPills = (paper.links || []).map((lk) => {
          const ext = /^https?:\/\//i.test(lk.url) ? ' target="_blank" rel="noopener"' : "";
          return `<a class="paper-link-pill" href="${escapeHtml(lk.url)}"${ext}>${escapeHtml(lk.label)} ↗</a>`;
        });
        if (abstractText) {
          linkPills.push(
            `<button type="button" class="paper-link-pill paper-abstract-toggle" aria-expanded="false" aria-controls="${abstractId}">Abstract</button>`
          );
        }

        const linksHtml = linkPills.length
          ? `<div class="paper-links">${linkPills.join("")}</div>`
          : "";

        const abstractHtml = abstractText
          ? `<div class="paper-abstract" id="${abstractId}" hidden><p>${escapeHtml(abstractText)}</p></div>`
          : "";

        return `
          <article class="paper-box${hasAward ? " paper-box--featured" : ""}">
            <span class="card-accent-line" aria-hidden="true"></span>
            <div class="paper-box__image">
              <div class="paper-badge">${escapeHtml(paper.badge)}</div>
              <button type="button" class="paper-box__figure-btn" data-paper-idx="${idx}" aria-label="Zoom architecture figure for ${escapeHtml(paper.title)}">
                <img class="paper-box__img" src="${escapeHtml(paper.image)}" alt="${escapeHtml(t(paper.imageAlt))}" loading="lazy" />
                <span class="paper-figure-hint" aria-hidden="true">Zoom</span>
              </button>
            </div>
            <div class="paper-box__text">
              <h2 class="paper-title">${titleHtml}</h2>
              <p class="paper-authors">${authorsHtml}</p>
              ${notesHtml}
              ${linksHtml}
              ${abstractHtml}
            </div>
          </article>
        `;
      })
      .join("");

    el.innerHTML = `
      ${renderSectionHeading(data.publications.emoji, t(data.publications.heading))}
      <div class="paper-list">${cardsHtml}</div>
    `;

    // Bind Abstract Accordion with GSAP reveal + ScrollTrigger refresh
    el.querySelectorAll(".paper-abstract-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const panelId = btn.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (!panel) return;
        const nextOpen = btn.getAttribute("aria-expanded") !== "true";
        btn.setAttribute("aria-expanded", String(nextOpen));
        panel.hidden = !nextOpen;

        if (nextOpen && window.gsap && !prefersReducedMotion()) {
          window.gsap.fromTo(
            panel,
            { y: -8, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.3,
              ease: "power2.out",
              clearProps: "transform,opacity,visibility"
            }
          );
        }
        refreshScrollTriggers();
      });
    });

    // Bind Paper Figure Lightbox
    el.querySelectorAll(".paper-box__figure-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lightboxIndex = Number(btn.dataset.paperIdx);
        renderLightbox();
      });
    });
  }

  /* ------------------------------------------------------------------------
     5b. High-Res Paper Figure Lightbox
     ------------------------------------------------------------------------ */
  function renderLightbox() {
    const box = document.getElementById("lightbox");
    if (!box) return;

    const papers = (data.publications && data.publications.items) || [];
    if (state.lightboxIndex < 0 || state.lightboxIndex >= papers.length) {
      box.hidden = true;
      box.innerHTML = "";
      document.body.style.overflow = "";
      return;
    }

    const paper = papers[state.lightboxIndex];
    box.hidden = false;
    document.body.style.overflow = "hidden";
    box.innerHTML = `
      <button type="button" class="lightbox__close" id="lb-close" aria-label="Close preview">&times;</button>
      <button type="button" class="lightbox__nav lightbox__nav--prev" id="lb-prev" aria-label="Previous figure">&#8249;</button>
      <div class="lightbox__dialog">
        <img class="lightbox__img" src="${escapeHtml(paper.image)}" alt="${escapeHtml(t(paper.imageAlt))}" />
        <div class="lightbox__bar">
          <span><span class="lightbox__badge">${escapeHtml(paper.badge)}</span>${escapeHtml(paper.title)}</span>
          <span class="lightbox__counter">${state.lightboxIndex + 1} / ${papers.length}</span>
        </div>
      </div>
      <button type="button" class="lightbox__nav lightbox__nav--next" id="lb-next" aria-label="Next figure">&#8250;</button>
    `;

    document.getElementById("lb-close").addEventListener("click", () => {
      state.lightboxIndex = -1;
      renderLightbox();
    });
    document.getElementById("lb-prev").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + papers.length) % papers.length;
      renderLightbox();
    });
    document.getElementById("lb-next").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % papers.length;
      renderLightbox();
    });
    box.onclick = (event) => {
      if (event.target === box) {
        state.lightboxIndex = -1;
        renderLightbox();
      }
    };

    if (window.gsap && !prefersReducedMotion()) {
      window.gsap.from(".lightbox__dialog", {
        scale: 0.94,
        autoAlpha: 0,
        duration: 0.28,
        ease: "power2.out",
        clearProps: "transform,opacity,visibility"
      });
    }
  }

  function bindLightboxKeyboard() {
    document.addEventListener("keydown", (event) => {
      if (state.lightboxIndex < 0) return;
      const papers = (data.publications && data.publications.items) || [];
      if (!papers.length) return;
      if (event.key === "Escape") {
        state.lightboxIndex = -1;
        renderLightbox();
      } else if (event.key === "ArrowLeft") {
        state.lightboxIndex = (state.lightboxIndex - 1 + papers.length) % papers.length;
        renderLightbox();
      } else if (event.key === "ArrowRight") {
        state.lightboxIndex = (state.lightboxIndex + 1) % papers.length;
        renderLightbox();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. Selected Projects (Hidden when empty)
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const el = document.getElementById("projects");
    if (!el) return;

    if (!isSectionEnabled("projects")) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }

    el.hidden = false;
    const rowsHtml = data.projects.items
      .map((proj) => {
        const badgeHtml = proj.badge
          ? `<span class="paper-badge" style="position:static;box-shadow:none;">${escapeHtml(t(proj.badge))}</span>`
          : "";
        return `
          <article class="paper-box">
            <span class="card-accent-line" aria-hidden="true"></span>
            <div class="paper-box__text">
              <div class="timeline-header">
                <h2 class="paper-title">${escapeHtml(t(proj.title))} ${badgeHtml}</h2>
                <time class="timeline-time">${escapeHtml(t(proj.period))}</time>
              </div>
              <p class="timeline-role">${escapeHtml(t(proj.role))}</p>
              <p style="margin:0.45rem 0 0;">${t(proj.summary)}</p>
            </div>
          </article>
        `;
      })
      .join("");

    el.innerHTML = `
      ${renderSectionHeading(data.projects.emoji, t(data.projects.heading))}
      <div class="paper-list">${rowsHtml}</div>
    `;
  }

  /* ------------------------------------------------------------------------
     7. Experience & Education Timeline Cards
     ------------------------------------------------------------------------ */
  function renderExperience() {
    const el = document.getElementById("experience");
    if (!el) return;

    const groupsHtml = (data.experience.groups || [])
      .map((group) => {
        const rowsHtml = (group.items || [])
          .map((item) => {
            const logoModifier = item.logoClass ? ` timeline-logo--${escapeHtml(item.logoClass)}` : "";
            const dotModifier = item.active ? " timeline-dot--active" : "";
            const rowModifier = item.active ? " timeline-item--active" : "";
            const labPart =
              item.lab && item.lab.name
                ? ` · <a href="${escapeHtml(item.lab.url || "#")}"${
                    /^https?:\/\//i.test(item.lab.url || "") ? ' target="_blank" rel="noopener"' : ""
                  }>${escapeHtml(t(item.lab.name))}</a>`
                : "";

            return `
              <li class="timeline-item${rowModifier}">
                <span class="card-accent-line" aria-hidden="true"></span>
                <div class="timeline-logo-cell">
                  <img class="timeline-logo${logoModifier}" src="${escapeHtml(item.logo)}" alt="${escapeHtml(t(item.org))} logo" loading="lazy" />
                </div>
                <div class="timeline-rail" aria-hidden="true">
                  <span class="timeline-dot${dotModifier}"></span>
                </div>
                <div class="timeline-body">
                  <div class="timeline-header">
                    <h3 class="timeline-org">${escapeHtml(t(item.org))}</h3>
                    <time class="timeline-time">${escapeHtml(t(item.period))}</time>
                  </div>
                  <p class="timeline-role">${escapeHtml(t(item.role))}${labPart}</p>
                </div>
              </li>
            `;
          })
          .join("");

        return `
          <div class="timeline-group">
            <h2 class="timeline-group__title">${escapeHtml(t(group.title))}</h2>
            <ol class="experience-timeline">${rowsHtml}</ol>
          </div>
        `;
      })
      .join("");

    el.innerHTML = `
      ${renderSectionHeading(data.experience.emoji, t(data.experience.heading))}
      ${groupsHtml}
    `;
  }

  /* ------------------------------------------------------------------------
     8. Honors & Awards
     ------------------------------------------------------------------------ */
  function renderHonorsSkills() {
    const el = document.getElementById("honors-skills");
    if (!el) return;

    if (!isSectionEnabled("honors-skills")) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }

    el.hidden = false;
    const hs = data.honorsSkills;
    const honorsItems = listOf(hs.honors);
    const honorsList = honorsItems.map((item) => `<li>${item}</li>`).join("");

    el.innerHTML = `
      ${renderSectionHeading(hs.emoji, t(hs.heading))}
      <div class="honors-card">
        <span class="card-accent-line" aria-hidden="true"></span>
        <ul class="honors-list">${honorsList}</ul>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     9. Acknowledgements Interactive ARIA Tablist / Tabpanel
     ------------------------------------------------------------------------ */
  function renderAcknowledgements(animatePanel = false) {
    const el = document.getElementById("acknowledgements");
    if (!el) return;

    const people = getSortedAckPeople();
    if (!people.length) {
      el.hidden = true;
      el.innerHTML = "";
      return;
    }

    el.hidden = false;
    if (!state.activeAckId || !people.some((p) => p.id === state.activeAckId)) {
      state.activeAckId = people[0].id;
    }

    const activePerson = people.find((p) => p.id === state.activeAckId) || people[0];

    const tabsHtml = people
      .map((person) => {
        const selected = person.id === activePerson.id;
        return `
          <button
            type="button"
            role="tab"
            class="ack-tab"
            id="ack-tab-${escapeHtml(person.id)}"
            aria-selected="${selected}"
            aria-controls="ack-panel"
            tabindex="${selected ? "0" : "-1"}"
            data-ack-id="${escapeHtml(person.id)}"
          >${escapeHtml(person.name)}</button>
        `;
      })
      .join("");

    const nameMarkup =
      activePerson.url && activePerson.url !== "#"
        ? `<a href="${escapeHtml(activePerson.url)}" target="_blank" rel="noopener">${escapeHtml(activePerson.name)} ↗</a>`
        : escapeHtml(activePerson.name);

    el.innerHTML = `
      ${renderSectionHeading(data.acknowledgements.emoji, t(data.acknowledgements.heading))}
      <div class="ack-card">
        <p class="ack-intro">${escapeHtml(t(data.acknowledgements.intro))}</p>
        <div class="acknowledgement-index">
          <div class="ack-sidebar">
            <div class="ack-tablist" role="tablist" aria-label="${escapeHtml(t(data.acknowledgements.heading))}">
              ${tabsHtml}
            </div>
            <p class="ack-note">${escapeHtml(t(data.acknowledgements.note))}</p>
          </div>
          <div
            class="ack-panel"
            id="ack-panel"
            role="tabpanel"
            aria-labelledby="ack-tab-${escapeHtml(activePerson.id)}"
            tabindex="0"
          >
            <h2 class="ack-panel__name">${nameMarkup}</h2>
            <p class="ack-panel__affiliation">${escapeHtml(t(activePerson.affiliation))}</p>
            <p class="ack-panel__text">${escapeHtml(t(activePerson.text))}</p>
          </div>
        </div>
      </div>
    `;

    if (animatePanel && window.gsap && !prefersReducedMotion()) {
      window.gsap.fromTo(
        "#ack-panel",
        { y: 10, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility"
        }
      );
    }

    const tabButtons = Array.from(el.querySelectorAll(".ack-tab"));
    tabButtons.forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        if (state.activeAckId === btn.dataset.ackId) return;
        state.activeAckId = btn.dataset.ackId;
        renderAcknowledgements(true);
      });

      btn.addEventListener("keydown", (event) => {
        let nextIdx = null;
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          nextIdx = (idx + 1) % tabButtons.length;
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
        } else if (event.key === "Home") {
          nextIdx = 0;
        } else if (event.key === "End") {
          nextIdx = tabButtons.length - 1;
        }
        if (nextIdx !== null) {
          event.preventDefault();
          const targetId = tabButtons[nextIdx].dataset.ackId;
          state.activeAckId = targetId;
          renderAcknowledgements(true);
          const newFocus = document.getElementById(`ack-tab-${targetId}`);
          if (newFocus) newFocus.focus();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     10. Contact Section (Anti-scraper Email Reveal + Copy + Formspree Form)
     ------------------------------------------------------------------------ */
  function renderContact(animateBoxId = null) {
    const el = document.getElementById("contact");
    if (!el) return;

    const ui = data.contact.ui;
    const emailAddress = `${data.contact.emailUser}@${data.contact.emailDomain}`;

    el.innerHTML = `
      ${renderSectionHeading(data.contact.emoji, t(data.contact.heading))}
      <div class="contact-card">
        <span class="card-accent-line" aria-hidden="true"></span>
        <p class="contact-intro">${escapeHtml(t(data.contact.intro))}</p>
        <div class="contact-actions">
          <button
            type="button"
            class="btn-primary"
            id="toggle-email-btn"
            aria-expanded="${state.emailVisible}"
            aria-controls="email-reveal-box"
          >${escapeHtml(state.emailVisible ? t(ui.hideEmail) : t(ui.showEmail))}</button>
          <button
            type="button"
            class="btn-outline"
            id="toggle-message-btn"
            aria-expanded="${state.messageOpen}"
            aria-controls="message-form-panel"
          >${escapeHtml(state.messageOpen ? t(ui.closeMessage) : t(ui.leaveMessage))}</button>
        </div>

        <div id="email-reveal-box" class="email-reveal" ${state.emailVisible ? "" : "hidden"}>
          <a class="email-reveal__address" id="revealed-email-link" href="${state.emailVisible ? `mailto:${escapeHtml(emailAddress)}` : "#"}">
            ${state.emailVisible ? escapeHtml(emailAddress) : ""}
          </a>
          <button type="button" class="btn-outline btn-outline--small" id="copy-email-btn">
            ${escapeHtml(t(ui.copy))}
          </button>
          <span class="copy-feedback" id="copy-feedback" aria-live="polite"></span>
        </div>

        <div id="message-form-panel" class="message-panel" ${state.messageOpen ? "" : "hidden"}>
          <form id="contact-message-form" novalidate>
            <div class="form-field">
              <label class="form-label" for="msg-name">${escapeHtml(t(ui.nameLabel))}</label>
              <input class="form-input" id="msg-name" name="name" type="text" value="${escapeHtml(t(ui.nameDefault))}" />
            </div>
            <div class="form-field">
              <label class="form-label" for="msg-email">${escapeHtml(t(ui.emailLabel))}</label>
              <input class="form-input" id="msg-email" name="email" type="email" placeholder="${escapeHtml(t(ui.emailPlaceholder))}" />
            </div>
            <div class="form-field">
              <label class="form-label" for="msg-body">${escapeHtml(t(ui.messageLabel))}</label>
              <textarea class="form-textarea" id="msg-body" name="message" required placeholder="${escapeHtml(t(ui.messagePlaceholder))}"></textarea>
            </div>
            <div class="form-footer">
              <button type="submit" class="btn-primary" id="msg-submit-btn">${escapeHtml(t(ui.sendButton))}</button>
              <p class="form-status" id="msg-status" aria-live="polite"></p>
            </div>
          </form>
        </div>
      </div>
    `;

    if (animateBoxId && window.gsap && !prefersReducedMotion()) {
      const target = document.getElementById(animateBoxId);
      if (target && !target.hidden) {
        window.gsap.fromTo(
          target,
          { y: -8, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.28,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility"
          }
        );
      }
    }

    const toggleEmailBtn = document.getElementById("toggle-email-btn");
    toggleEmailBtn.addEventListener("click", () => {
      state.emailVisible = !state.emailVisible;
      renderContact(state.emailVisible ? "email-reveal-box" : null);
      refreshScrollTriggers();
    });

    const copyBtn = document.getElementById("copy-email-btn");
    const copyFeedback = document.getElementById("copy-feedback");
    copyBtn.addEventListener("click", () => {
      copyTextToClipboard(emailAddress).then((ok) => {
        if (!ok) return;
        copyFeedback.textContent = t(ui.copied);
        window.setTimeout(() => {
          if (copyFeedback) copyFeedback.textContent = "";
        }, 2000);
      });
    });

    const toggleMsgBtn = document.getElementById("toggle-message-btn");
    toggleMsgBtn.addEventListener("click", () => {
      state.messageOpen = !state.messageOpen;
      renderContact(state.messageOpen ? "message-form-panel" : null);
      refreshScrollTriggers();
      if (state.messageOpen) {
        const bodyInput = document.getElementById("msg-body");
        if (bodyInput) bodyInput.focus();
      }
    });

    const form = document.getElementById("contact-message-form");
    const statusEl = document.getElementById("msg-status");
    const submitBtn = document.getElementById("msg-submit-btn");

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const messageVal = (document.getElementById("msg-body").value || "").trim();
      if (!messageVal) {
        statusEl.textContent = t(ui.emptyError);
        statusEl.className = "form-status form-status--error";
        return;
      }

      const endpoint = (data.contact.formspreeEndpoint || "").trim();
      if (!endpoint) {
        statusEl.textContent = t(ui.notConfigured);
        statusEl.className = "form-status";
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = t(ui.sending);
      statusEl.textContent = "";
      statusEl.className = "form-status";

      try {
        const formData = new FormData(form);
        const res = await fetch(endpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });
        if (res.ok) {
          form.reset();
          document.getElementById("msg-name").value = t(ui.nameDefault);
          statusEl.textContent = t(ui.sentSuccess);
          statusEl.className = "form-status form-status--success";
        } else {
          throw new Error("Non-2xx status");
        }
      } catch (_) {
        statusEl.textContent = t(ui.sentError);
        statusEl.className = "form-status form-status--error";
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = t(ui.sendButton);
      }
    });
  }

  /* ------------------------------------------------------------------------
     11. Minimal Academic Footer
     ------------------------------------------------------------------------ */
  function renderFooter() {
    const el = document.getElementById("site-footer");
    if (!el) return;
    const year = new Date().getFullYear();
    el.innerHTML = `
      <div class="footer-inner">
        <span>&copy; ${year} ${escapeHtml(t(data.profile.name))} · ISRC, Institute of Software, Chinese Academy of Sciences</span>
        <a class="footer-backtop" href="#top">Back to Top ↑</a>
      </div>
    `;
  }

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(
        () => true,
        () => fallbackCopy(text)
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  /* ------------------------------------------------------------------------
     Scroll-Spy for Active Nav Link
     ------------------------------------------------------------------------ */
  function setupScrollSpy() {
    if (typeof IntersectionObserver === "undefined") return;
    const sections = data.nav
      .filter((item) => isSectionEnabled(item.id) && item.id !== "contact")
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          state.activeNavId = visible[0].target.id;
          document.querySelectorAll(".nav-link").forEach((link) => {
            link.classList.toggle("is-active", link.dataset.section === state.activeNavId);
          });
        }
      },
      {
        rootMargin: "-16% 0px -65% 0px",
        threshold: 0
      }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  /* ------------------------------------------------------------------------
     GSAP + ScrollTrigger Motion Choreography (Inspired by Editorial Reference)
     ------------------------------------------------------------------------ */
  function bindCardHoverGlide(card, scaleVal = 1.015, yLift = -3) {
    if (!window.gsap || prefersReducedMotion() || !card) return;
    card.addEventListener("mouseenter", () => {
      window.gsap.to(card, {
        scale: scaleVal,
        y: yLift,
        duration: 0.26,
        ease: "power2.out",
        overwrite: "auto"
      });
    });
    card.addEventListener("mouseleave", () => {
      window.gsap.to(card, {
        scale: 1,
        y: 0,
        duration: 0.28,
        ease: "power2.out",
        overwrite: "auto"
      });
    });
  }

  function setupGsapMotion() {
    if (!window.gsap) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

    if (gsapMM) {
      gsapMM.revert();
      gsapMM = null;
    }

    gsapMM = gsap.matchMedia();
    gsapMM.add("(prefers-reduced-motion: no-preference)", () => {
      // 1. Reading progress hairline pinned to bottom of sticky header
      if (ScrollTrigger) {
        gsap.to("#scroll-progress", {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.15
          }
        });
      }

      // 1b. Gentle parallax drift on the fluid silk backdrop so glass rims refract visibly on scroll
      if (ScrollTrigger) {
        gsap.to(".backdrop-ribbons", {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6
          }
        });
      }

      // 2. Crisp initial entrance choreography (Masthead + Sidebar + About Card)
      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });
      introTl
        .from(".masthead", { y: -14, autoAlpha: 0, duration: 0.45, clearProps: "transform,opacity,visibility" }, 0)
        .from("#profile-sidebar", { x: -24, autoAlpha: 0, duration: 0.65, clearProps: "transform,opacity,visibility" }, 0.06)
        .from("#avatar-wrap", { scale: 0.9, autoAlpha: 0, duration: 0.65, clearProps: "transform,opacity,visibility" }, 0.12)
        .from("#about-me .section-heading", { x: -16, autoAlpha: 0, duration: 0.5, clearProps: "transform,opacity,visibility" }, 0.08)
        .from("#about-me .about-card", { y: 20, autoAlpha: 0, duration: 0.6, clearProps: "transform,opacity,visibility" }, 0.14)
        .from("#about-me .about-card .card-accent-line", { scaleX: 0, duration: 0.55, ease: "power2.out", clearProps: "transform" }, 0.18)
        .from("#about-me .interest-item", { y: 14, autoAlpha: 0, duration: 0.45, stagger: 0.06, clearProps: "transform,opacity,visibility" }, 0.24);

      // 2a. Subtle cursor micro-parallax on sidebar portrait (gsap.quickTo)
      const sidebarEl = document.getElementById("profile-sidebar");
      const avatarWrap = document.getElementById("avatar-wrap");
      if (sidebarEl && avatarWrap) {
        const xTo = gsap.quickTo(avatarWrap, "x", { duration: 0.45, ease: "power2.out" });
        const yTo = gsap.quickTo(avatarWrap, "y", { duration: 0.45, ease: "power2.out" });
        sidebarEl.addEventListener("mousemove", (event) => {
          const rect = sidebarEl.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const relX = (event.clientX - rect.left) / rect.width - 0.5;
          const relY = (event.clientY - rect.top) / rect.height - 0.5;
          xTo(relX * 8);
          yTo(relY * 8);
        });
        sidebarEl.addEventListener("mouseleave", () => {
          xTo(0);
          yTo(0);
        });
      }

      if (!ScrollTrigger) return;

      // 3. Section headings subtle slide-in
      gsap.utils.toArray(".main-content .content-section:not(#about-me) .section-heading").forEach((heading) => {
        gsap.from(heading, {
          x: -16,
          autoAlpha: 0,
          duration: 0.48,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: heading,
            start: "clamp(top 92%)",
            toggleActions: "play none none none"
          }
        });
      });

      // 5. News items staggered reveal
      const newsItems = gsap.utils.toArray("#news .news-item");
      if (newsItems.length) {
        gsap.from(newsItems, {
          y: 16,
          autoAlpha: 0,
          duration: 0.46,
          stagger: 0.055,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: "#news .news-card",
            start: "clamp(top 90%)",
            toggleActions: "play none none none"
          }
        });
      }

      // 6. Selected Research: per-paper top hairline draw + opposing image/text glide + hover lift
      gsap.utils.toArray("#selected-research .paper-box").forEach((card) => {
        const line = card.querySelector(".card-accent-line");
        const imgCol = card.querySelector(".paper-box__image");
        const txtCol = card.querySelector(".paper-box__text");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: "clamp(top 90%)",
            toggleActions: "play none none none"
          }
        });
        if (line) tl.from(line, { scaleX: 0, duration: 0.52, ease: "power2.out" }, 0);
        tl.from(card, { y: 26, autoAlpha: 0, duration: 0.56, ease: "power3.out" }, 0);
        if (imgCol) tl.from(imgCol, { x: -20, autoAlpha: 0, duration: 0.52, ease: "power3.out" }, 0.06);
        if (txtCol) tl.from(txtCol, { x: 20, autoAlpha: 0, duration: 0.54, ease: "power3.out" }, 0.08);

        bindCardHoverGlide(card, 1.012, -3);
      });

      // 7. Experience & Education: per-row top hairline + logo left / body right glide + hover lift
      gsap.utils.toArray("#experience .timeline-group__title").forEach((title) => {
        gsap.from(title, {
          x: -14,
          autoAlpha: 0,
          duration: 0.44,
          ease: "power2.out",
          clearProps: "transform,opacity,visibility",
          scrollTrigger: {
            trigger: title,
            start: "clamp(top 92%)",
            toggleActions: "play none none none"
          }
        });
      });

      gsap.utils.toArray("#experience .timeline-item").forEach((row) => {
        const line = row.querySelector(".card-accent-line");
        const logo = row.querySelector(".timeline-logo-cell");
        const body = row.querySelector(".timeline-body");

        const rowTl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "clamp(top 92%)",
            toggleActions: "play none none none"
          }
        });
        if (line) rowTl.from(line, { scaleX: 0, duration: 0.48, ease: "power2.out" }, 0);
        rowTl.from(row, { y: 24, autoAlpha: 0, duration: 0.52, ease: "power3.out" }, 0);
        if (logo) rowTl.from(logo, { x: -20, autoAlpha: 0, duration: 0.48, ease: "power3.out" }, 0.05);
        if (body) rowTl.from(body, { x: 20, autoAlpha: 0, duration: 0.52, ease: "power3.out" }, 0.07);

        bindCardHoverGlide(row, 1.014, -3);
      });

      // 8. Honors, Acknowledgements, Contact smooth reveals (clamp guarantees bottom sections never stay hidden)
      const revealCard = (selector) => {
        const target = document.querySelector(selector);
        if (!target) return;
        const line = target.querySelector(".card-accent-line");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: target,
            start: "clamp(top 92%)",
            toggleActions: "play none none none"
          }
        });
        if (line) tl.from(line, { scaleX: 0, duration: 0.48, ease: "power2.out" }, 0);
        tl.from(target, { y: 22, autoAlpha: 0, duration: 0.54, ease: "power3.out", clearProps: "transform,opacity,visibility" }, 0);
      };

      revealCard("#honors-skills .honors-card");
      revealCard("#acknowledgements .ack-card");
      revealCard("#contact .contact-card");
    });

    refreshScrollTriggers();
  }

  /* ------------------------------------------------------------------------
     6-Layer Physical Optical Shockwave + iOS 27.3 Edge Refraction Marquee
     Inspired by Dia Opening Halo & iOS 27.3 Screen-Edge Glow:
       1. Fast ease-out radial wavefront launch from click origin
       2. Physical lens distortion (backdrop optical glass ring + radial card flex)
       3. 8% RGB chromatic aberration (+8% R / 0% G / -8% B wavefront & text/border)
       4. 4 smooth concentric feathered color rings (Light-mode tint harmony)
       5. iOS 27.3 beveled-glass edge refraction & rotating marquee rim on perimeter hit
       6. Real-time specular border / divider reflection as wavefront sweeps cards
     ------------------------------------------------------------------------ */
  function setupEdgeMarqueeGlow() {
    const overlay = document.getElementById("edge-marquee-glow");
    const canvas = document.getElementById("shockwave-canvas");
    const lensEl = document.getElementById("shockwave-lens");
    if (!overlay || !canvas) return;

    const ctx = canvas.getContext("2d");
    const bloomSpinner = overlay.querySelector('[data-marquee-spinner="bloom"]');
    const ringSpinner = overlay.querySelector('[data-marquee-spinner="ring"]');
    const originEl = document.getElementById("edge-marquee-origin");

    const INTERACTIVE_SELECTOR =
      "a, button, input, textarea, select, label, [role='tab'], [role='button']";
    const CARD_SELECTOR =
      ".sidebar, .about-card, .news-card, .paper-box, .timeline-item, .honors-card, .ack-card, .contact-card";

    // Airy pastel 4-ring spectral tint (soft mist-blue, lavender, warm apricot-gold)
    const RING_PALETTE = [
      { rgb: "110, 158, 255", offset: 1.0, alpha: 0.12 },  // Outer: Soft Mist-Cobalt
      { rgb: "184, 162, 255", offset: 0.89, alpha: 0.10 }, // Mid-outer: Pastel Lavender
      { rgb: "252, 198, 126", offset: 0.78, alpha: 0.10 }, // Mid-inner: Soft Warm Amber
      { rgb: "254, 232, 186", offset: 0.67, alpha: 0.08 }  // Inner tail: Pale Morning Gold
    ];

    let activeAngle = 0;
    let marqueeTl = null;
    let originTween = null;
    let waveRafId = null;
    let activeCards = [];

    function syncCanvasSize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize);

    // Gentle ease-out curve (smooth launch + soft lingering deceleration tail)
    function fastEaseOut(t) {
      return 1 - Math.pow(1 - t, 2.45);
    }

    function computeClickAngle(clientX, clientY) {
      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.5;
      return (Math.atan2(clientY - cy, clientX - cx) * 180) / Math.PI + 90;
    }

    function clearCardWaveStates() {
      activeCards.forEach(({ el }) => {
        el.classList.remove("is-wave-lit");
        el.style.removeProperty("--wave-hit");
        el.style.removeProperty("--wave-rx");
        el.style.removeProperty("--wave-ry");
        if (window.gsap) {
          window.gsap.to(el, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.28,
            ease: "power2.out",
            overwrite: "auto"
          });
        }
      });
      activeCards = [];
    }

    function triggerEdgeRefractionMarquee(clientX, clientY, intensity = 1, delaySec = 0) {
      const gsap = window.gsap;
      const reduced = prefersReducedMotion();

      if (originEl) {
        originEl.style.left = `${clientX}px`;
        originEl.style.top = `${clientY}px`;
      }

      if (!gsap || reduced) {
        overlay.style.visibility = "visible";
        overlay.style.opacity = String(0.85 * intensity);
        window.clearTimeout(overlay._fadeTimer);
        overlay._fadeTimer = window.setTimeout(() => {
          overlay.style.opacity = "0";
          overlay.style.visibility = "hidden";
        }, 900);
        return;
      }

      if (marqueeTl) marqueeTl.kill();
      if (originTween) originTween.kill();

      const startAngle = computeClickAngle(clientX, clientY);
      activeAngle = startAngle;

      if (bloomSpinner) gsap.set(bloomSpinner, { rotation: startAngle });
      if (ringSpinner) gsap.set(ringSpinner, { rotation: startAngle - 16 });

      if (originEl) {
        originTween = gsap.fromTo(
          originEl,
          { scale: 0.26, autoAlpha: 0.62 * intensity },
          {
            scale: 1.5,
            autoAlpha: 0,
            duration: 0.95,
            ease: "power2.out",
            overwrite: "auto"
          }
        );
      }

      marqueeTl = gsap.timeline({ delay: delaySec });
      marqueeTl
        .to(
          overlay,
          {
            autoAlpha: 0.84 * intensity,
            duration: 0.42,
            ease: "power2.out"
          },
          0
        )
        .to(
          [bloomSpinner, ringSpinner].filter(Boolean),
          {
            rotation: "+=300",
            duration: 2.65,
            ease: "power1.inOut"
          },
          0
        )
        .to(
          overlay,
          {
            autoAlpha: 0.64 * intensity,
            duration: 0.55,
            ease: "sine.inOut",
            yoyo: true,
            repeat: 1
          },
          0.45
        )
        .to(
          overlay,
          {
            autoAlpha: 0,
            duration: 1.05,
            ease: "power2.inOut"
          },
          1.6
        );
    }

    function triggerPhysicalShockwave(originX, originY, intensity = 1) {
      if (prefersReducedMotion()) {
        triggerEdgeRefractionMarquee(originX, originY, intensity, 0);
        return;
      }

      if (waveRafId) {
        window.cancelAnimationFrame(waveRafId);
        waveRafId = null;
      }
      clearCardWaveStates();
      syncCanvasSize();

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Maximum distance from click point to the farthest viewport corner
      const maxRadius = Math.hypot(
        Math.max(originX, vw - originX),
        Math.max(originY, vh - originY)
      ) + 120;

      // Nearest viewport edge distance determines exact moment the wave hits the screen rim
      const nearestEdgeDist = Math.min(originX, vw - originX, originY, vh - originY);
      const edgeHitRatio = Math.min(0.45, Math.max(0.03, nearestEdgeDist / maxRadius));

      // Snapshot visible cards once per wave (zero layout thrashing during animation frames!)
      activeCards = Array.from(document.querySelectorAll(CARD_SELECTOR))
        .map((el) => {
          el.classList.add("wave-reactive");
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width * 0.5;
          const cy = rect.top + rect.height * 0.5;
          const dx = cx - originX;
          const dy = cy - originY;
          const dist = Math.hypot(dx, dy);
          const nx = dist > 0.01 ? dx / dist : 0;
          const ny = dist > 0.01 ? dy / dist : 0;
          return { el, dist, nx, ny, halfDiag: Math.hypot(rect.width, rect.height) * 0.35 };
        })
        .filter((item) => item.dist < maxRadius + 300);

      const totalDurationMs = 2150;
      const startTime = performance.now();
      let edgeTriggered = false;

      canvas.style.visibility = "visible";
      canvas.style.opacity = "1";
      if (lensEl) {
        lensEl.style.left = `${originX}px`;
        lensEl.style.top = `${originY}px`;
        lensEl.style.visibility = "visible";
      }

      // Immediately launch subtle origin flash; full edge marquee fires when wavefront hits rim
      if (nearestEdgeDist <= 96) {
        edgeTriggered = true;
        triggerEdgeRefractionMarquee(originX, originY, intensity, 0);
      }

      function drawFrame(now) {
        const elapsed = now - startTime;
        const linearT = Math.min(1, elapsed / totalDurationMs);
        const easedT = fastEaseOut(linearT);
        const radius = 16 + easedT * maxRadius;

        // Broad, airy feathered band for soft optical swell
        const bandWidth = Math.max(105, Math.min(vw, vh) * (0.16 + easedT * 0.08));
        // Gentle swell in + long airy fade out
        const fadeIn = Math.min(1, linearT / 0.16);
        const fadeOut = Math.pow(1 - linearT, 1.55);
        const masterAlpha = fadeIn * fadeOut * intensity;

        if (!edgeTriggered && easedT >= edgeHitRatio) {
          edgeTriggered = true;
          triggerEdgeRefractionMarquee(originX, originY, intensity, 0);
        }

        ctx.clearRect(0, 0, vw, vh);

        if (masterAlpha > 0.004) {
          // 1) Draw 4 smooth concentric feathered pastel color rings
          RING_PALETTE.forEach((ring) => {
            const rCenter = radius * ring.offset;
            const innerR = Math.max(0, rCenter - bandWidth * 0.6);
            const outerR = Math.max(innerR + 4, rCenter + bandWidth * 0.5);
            if (outerR <= 4) return;

            const grad = ctx.createRadialGradient(originX, originY, innerR, originX, originY, outerR);
            const peakA = ring.alpha * masterAlpha;
            grad.addColorStop(0, `rgba(${ring.rgb}, 0)`);
            grad.addColorStop(0.4, `rgba(${ring.rgb}, ${(peakA * 0.58).toFixed(4)})`);
            grad.addColorStop(0.6, `rgba(${ring.rgb}, ${peakA.toFixed(4)})`);
            grad.addColorStop(0.84, `rgba(${ring.rgb}, ${(peakA * 0.32).toFixed(4)})`);
            grad.addColorStop(1, `rgba(${ring.rgb}, 0)`);

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(originX, originY, outerR, 0, Math.PI * 2);
            ctx.fill();
          });

          // 2) Draw gentle 8% RGB Chromatic Aberration wavefront (+8% Soft Coral / 0% Specular / -8% Soft Sky-Cobalt)
          const chromaticWidth = Math.max(10, bandWidth * 0.12);
          const chromaAlpha = masterAlpha * 0.26;

          const rRed = radius * 1.032;
          ctx.save();
          ctx.lineWidth = chromaticWidth * 0.42;
          ctx.strokeStyle = `rgba(255, 140, 165, ${(chromaAlpha * 0.72).toFixed(4)})`;
          ctx.filter = "blur(6px)";
          ctx.beginPath();
          ctx.arc(originX, originY, rRed, 0, Math.PI * 2);
          ctx.stroke();

          const rBlue = Math.max(4, radius * 0.958);
          ctx.strokeStyle = `rgba(96, 165, 255, ${(chromaAlpha * 0.78).toFixed(4)})`;
          ctx.beginPath();
          ctx.arc(originX, originY, rBlue, 0, Math.PI * 2);
          ctx.stroke();

          // Soft liquid glass crest at wavefront center
          ctx.lineWidth = 1.6;
          ctx.filter = "blur(1.8px)";
          ctx.strokeStyle = `rgba(255, 255, 255, ${(masterAlpha * 0.42).toFixed(4)})`;
          ctx.beginPath();
          ctx.arc(originX, originY, radius * 0.995, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 3) Update optical glass lens ring (gentle backdrop refraction annulus)
        if (lensEl) {
          const diam = radius * 2.04;
          lensEl.style.width = `${diam}px`;
          lensEl.style.height = `${diam}px`;
          lensEl.style.opacity = String(Math.min(0.75, masterAlpha * 0.85));
        }

        // 4) Gentle physical card ripple + soft border specular reflection + subtle RGB fringe
        const hitBand = Math.max(150, bandWidth * 1.2);
        activeCards.forEach((item) => {
          const delta = radius - item.dist;
          const absDelta = Math.abs(delta);
          if (absDelta < hitBand) {
            const norm = 1 - absDelta / hitBand;
            const hit = norm * norm * masterAlpha;
            const signedPhase = delta / hitBand;
            // Subtle water-like lens ripple (soft enough to keep text effortlessly calm)
            const push = Math.sin(signedPhase * Math.PI) * -1.8 * norm * masterAlpha;
            const microScale = 1 + Math.sin(norm * Math.PI) * 0.0045 * masterAlpha;

            item.el.classList.add("is-wave-lit");
            item.el.style.setProperty("--wave-hit", hit.toFixed(3));
            item.el.style.setProperty("--wave-rx", `${(item.nx * 2.4 * hit).toFixed(2)}px`);
            item.el.style.setProperty("--wave-ry", `${(item.ny * 2.4 * hit).toFixed(2)}px`);

            if (window.gsap) {
              window.gsap.set(item.el, {
                x: item.nx * push,
                y: item.ny * push,
                scale: microScale
              });
            }
          } else if (item.el.classList.contains("is-wave-lit")) {
            item.el.classList.remove("is-wave-lit");
            item.el.style.removeProperty("--wave-hit");
            item.el.style.removeProperty("--wave-rx");
            item.el.style.removeProperty("--wave-ry");
            if (window.gsap) {
              window.gsap.to(item.el, {
                x: 0,
                y: 0,
                scale: 1,
                duration: 0.42,
                ease: "power2.out",
                overwrite: "auto"
              });
            }
          }
        });

        if (linearT < 1) {
          waveRafId = window.requestAnimationFrame(drawFrame);
        } else {
          waveRafId = null;
          ctx.clearRect(0, 0, vw, vh);
          canvas.style.opacity = "0";
          canvas.style.visibility = "hidden";
          if (lensEl) {
            lensEl.style.opacity = "0";
            lensEl.style.visibility = "hidden";
          }
          clearCardWaveStates();
        }
      }

      waveRafId = window.requestAnimationFrame(drawFrame);
    }

    function triggerCardRimMarquee(card) {
      if (!card || !window.gsap || prefersReducedMotion()) return;
      const gsap = window.gsap;

      let glowEl = card.querySelector(":scope > .card-edge-glow");
      if (!glowEl) {
        glowEl = document.createElement("div");
        glowEl.className = "card-edge-glow";
        glowEl.setAttribute("aria-hidden", "true");
        glowEl.innerHTML = '<div class="card-edge-glow__spinner"></div>';
        card.appendChild(glowEl);
      }

      const spinner = glowEl.querySelector(".card-edge-glow__spinner");
      gsap.killTweensOf([glowEl, spinner]);
      gsap.set(glowEl, { opacity: 0 });
      gsap.set(spinner, { rotation: activeAngle });

      const tl = gsap.timeline();
      tl.to(glowEl, { opacity: 0.65, duration: 0.32, ease: "power2.out" }, 0)
        .to(spinner, { rotation: "+=280", duration: 2.1, ease: "power1.inOut" }, 0)
        .to(glowEl, { opacity: 0, duration: 0.72, ease: "power2.in" }, 1.38);
    }

    document.addEventListener("pointerdown", (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      const lightbox = document.getElementById("lightbox");
      if (lightbox && !lightbox.hidden) return;

      const target = event.target;
      if (!target || !target.closest) return;
      if (target.closest(INTERACTIVE_SELECTOR)) return;

      const x = event.clientX;
      const y = event.clientY;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const edgeMargin = vw <= 767 ? 48 : 96;

      const nearViewportEdge =
        x <= edgeMargin ||
        x >= vw - edgeMargin ||
        y <= edgeMargin ||
        y >= vh - edgeMargin;

      const card = target.closest(CARD_SELECTOR);

      if (!card) {
        // Click on viewport edge or ambient mist backdrop -> full 6-layer physical shockwave + iOS 27.3 edge marquee
        triggerPhysicalShockwave(x, y, 1);
        return;
      }

      const rect = card.getBoundingClientRect();
      const cardEdgeBand = 32;
      const nearCardEdge =
        x - rect.left <= cardEdgeBand ||
        rect.right - x <= cardEdgeBand ||
        y - rect.top <= cardEdgeBand ||
        rect.bottom - y <= cardEdgeBand;

      if (nearViewportEdge || nearCardEdge) {
        triggerCardRimMarquee(card);
        triggerPhysicalShockwave(x, y, nearViewportEdge ? 1 : 0.85);
      }
    });
  }

  /* ------------------------------------------------------------------------
     Render All + Initialize
     ------------------------------------------------------------------------ */
  function renderAll() {
    renderMasthead();
    renderSidebar();
    renderAbout();
    renderNews();
    renderPublications();
    renderProjects();
    renderExperience();
    renderHonorsSkills();
    renderAcknowledgements(false);
    renderContact(null);
    renderFooter();
    setupGsapMotion();
  }

  buildLiquidGlassLenses();
  setupThemeToggle();
  bindLightboxKeyboard();
  renderAll();
  setupScrollSpy();
  setupEdgeMarqueeGlow();
  window.addEventListener("load", refreshScrollTriggers);
})();
