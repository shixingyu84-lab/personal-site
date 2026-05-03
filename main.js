(function () {
  "use strict";

  const site = window.SITE;
  if (!site) return;

  function $(sel, root) {
    return (root || document).querySelector(sel);
  }

  function $all(sel, root) {
    return Array.from((root || document).querySelectorAll(sel));
  }

  function esc(s) {
    const d = document.createElement("div");
    d.textContent = s == null ? "" : String(s);
    return d.innerHTML;
  }

  function buildNav() {
    const html = site.nav
      .map(
        (n) =>
          `<li><a class="nav-link" href="#${esc(n.id)}">${esc(n.label)}</a></li>`
      )
      .join("");
    const ul = $("#nav-list");
    const ulM = $("#nav-list-mobile");
    if (ul) ul.innerHTML = html;
    if (ulM) ulM.innerHTML = html;
  }

  function applyMetaAndBrand() {
    if (site.meta) {
      document.title = site.meta.title || document.title;
      const m = $("#meta-desc");
      if (m) m.setAttribute("content", site.meta.description || "");
    }
    const bn = $("#brand-name");
    if (bn && site.meta && site.meta.title) {
      const short = site.meta.title.split("·")[0].trim();
      bn.textContent = short || "施星宇";
    }
  }

  function buildHero() {
    const el = $("#hero-col-text");
    if (!el || !site.hero) return;
    const ctas = (site.hero.ctas || [])
      .map((c) => {
        const cls = c.primary ? "btn btn-primary" : "btn btn-ghost";
        return `<a class="${cls}" href="${esc(c.href)}">${esc(c.label)}</a>`;
      })
      .join("");
    const badge = site.hero.badge || "研究生 · 作品集 · 博客 · 合作";
    el.innerHTML = `
      <p class="hero-badge"><span class="hero-badge-dot" aria-hidden="true"></span>${esc(badge)}</p>
      <h1 class="hero-tagline">${esc(site.hero.tagline)}</h1>
      <p class="hero-lead">${esc(site.hero.lead)}</p>
      <div class="hero-cta">${ctas}</div>`;
  }

  function buildAbout() {
    if (!site.about) return;
    const t = $("#about-title");
    const d = $("#about-desc");
    const g = $("#about-grid");
    if (t) t.textContent = site.about.title || "";
    if (d) d.textContent = site.about.intro || "";
    if (!g) return;
    const bullets = (site.about.bullets || [])
      .map((b) => `<li>${esc(b)}</li>`)
      .join("");
    g.innerHTML = `
      <div class="about-card">
        <h3>背景与方向</h3>
        <ul class="bullet-list">${bullets}</ul>
      </div>
      <div class="about-card">
        <h3>${esc(site.about.valuesTitle || "价值观")}</h3>
        <p>${esc(site.about.values || "")}</p>
      </div>`;
  }

  function buildSectionHeaders() {
    if (site.projects) {
      const t = $("#projects-title");
      const d = $("#projects-desc");
      if (t) t.textContent = site.projects.title || "";
      if (d) d.textContent = site.projects.subtitle || "";
    }
    if (site.blog) {
      const t = $("#blog-title");
      const d = $("#blog-desc");
      if (t) t.textContent = site.blog.title || "";
      if (d) d.textContent = site.blog.subtitle || "";
    }
    if (site.resume) {
      const t = $("#resume-title");
      const d = $("#resume-desc");
      if (t) t.textContent = site.resume.title || "";
      if (d) d.textContent = site.resume.subtitle || "";
    }
    if (site.contact) {
      const t = $("#contact-title");
      const d = $("#contact-desc");
      if (t) t.textContent = site.contact.title || "";
      if (d) d.textContent = site.contact.subtitle || "";
    }
  }

  function buildResume() {
    const box = $("#resume-body");
    if (!box || !site.resume) return;
    const bullets = (site.resume.bullets || [])
      .map((b) => `<li>${esc(b)}</li>`)
      .join("");
    const href = esc(site.resume.downloadHref || "#");
    const label = esc(site.resume.downloadLabel || "下载");
    const email = esc(site.contact && site.contact.email ? site.contact.email : "");
    box.innerHTML = `<div class="split-cards">
      <div class="info-card">
        <h3>下载</h3>
        <p class="muted">将 PDF 放入 <code style="font-size:13px">assets/resume.pdf</code> 后，点击下方按钮。</p>
        <a class="btn btn-primary" href="${href}" download>${label}</a>
      </div>
      <div class="info-card">
        <h3>提示</h3>
        <ul class="bullet-list">${bullets}</ul>
        <p style="margin-top:16px;margin-bottom:0"><a class="btn btn-ghost" href="mailto:${email}?subject=${encodeURIComponent(
      site.resume.emailCta || "简历/合作咨询"
    )}">${esc(site.resume.emailCta || "邮件联系")}</a></p>
      </div></div>`;
  }

  function buildContact() {
    const box = $("#contact-body");
    if (!box || !site.contact) return;
    const email = site.contact.email || "";
    const social = site.contact.social || [];
    const socialHtml = social.length
      ? `<ul class="bullet-list" style="margin-top:12px">${social
          .map(
            (s) =>
              `<li><a href="${esc(s.href)}" target="_blank" rel="noopener noreferrer">${esc(
                s.label
              )}</a></li>`
          )
          .join("")}</ul>`
      : "";
    box.innerHTML = `<div class="split-cards">
      <div class="info-card">
        <h3>邮箱</h3>
        <p>招聘、实习、外包或技术交流，欢迎邮件联系。</p>
        <div class="mail-row">
          <a class="mail" href="mailto:${esc(email)}">${esc(email)}</a>
          <a class="btn btn-primary" href="mailto:${esc(email)}">发送邮件</a>
        </div>
      </div>
      <div class="info-card">
        <h3>其他渠道</h3>
        <p class="muted">可在 content.js 的 contact.social 中添加 GitHub、LinkedIn 等链接。</p>
        ${socialHtml}
      </div></div>`;
  }

  function buildFooter() {
    const f = $("#footer-text");
    if (f && site.footer) f.textContent = site.footer.note || "";
  }

  function buildProjects() {
    const grid = $("#project-grid");
    if (!grid || !site.projects) return;
    const items = site.projects.items || [];
    if (items.length === 0) {
      grid.innerHTML =
        '<p class="muted empty-hint">暂无项目，请在 content.js 的 projects.items 中添加。</p>';
      return;
    }
    grid.innerHTML = items
      .map((p) => {
        const hasLink = p.link && String(p.link).trim();
        const tagStr = (p.tags || [])
          .map((t) => `<span class="tag">${esc(t)}</span>`)
          .join("");
        const imgSources =
          p.images && p.images.length > 0
            ? p.images
            : p.image
              ? [p.image]
              : [];
        const visualClass =
          imgSources.length > 1 ? "card-visual card-visual--split" : "card-visual";
        const imgHtml = imgSources
          .map(
            (src) =>
              `<img src="${esc(src)}" alt="" loading="lazy" width="800" height="500" />`
          )
          .join("");
        const detail = hasLink
          ? `<a class="card-link" href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">${esc(
              p.detailLabel || "详情"
            )} →</a>`
          : `<span class="card-link muted">${esc(
              p.detailLabel || "详情"
            )}（链接待填）</span>`;
        return `
        <article class="project-card">
          <div class="${visualClass}">
            ${imgHtml}
          </div>
          <div class="card-body">
            <h3 class="card-title">${esc(p.title)}</h3>
            <p class="card-excerpt">${esc(p.excerpt)}</p>
            <div class="tag-row">${tagStr}</div>
            <div class="card-actions">${detail}</div>
          </div>
        </article>`;
      })
      .join("");
  }

  function buildBlog() {
    const list = $("#blog-list");
    if (!list || !site.blog) return;
    const posts = site.blog.posts || [];
    if (posts.length === 0) {
      list.innerHTML =
        '<p class="muted empty-hint">暂无文章。在 content.js 的 blog.posts 中添加标题、日期与摘要即可显示列表。</p>';
      return;
    }
    list.innerHTML = posts
      .map((post) => {
        const href = post.link ? esc(post.link) : "#blog";
        const target = post.link ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `
        <article class="post-row">
          <a class="post-block" href="${href}"${target}>
            <time class="post-date" datetime="${esc(post.dateIso || "")}">${esc(
          post.date || ""
        )}</time>
            <h3 class="post-title">${esc(post.title)}</h3>
            <p class="post-summary">${esc(post.summary || "")}</p>
          </a>
        </article>`;
      })
      .join("");
  }

  function initNavScroll() {
    const header = $("#site-header");
    const toggle = $("#nav-toggle");
    const drawer = $("#nav-drawer");

    function setOpen(open) {
      if (!toggle || !drawer) return;
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      drawer.classList.toggle("is-open", open);
      document.body.classList.toggle("nav-open", open);
    }

    if (toggle && drawer) {
      toggle.addEventListener("click", () => {
        const open = toggle.getAttribute("aria-expanded") === "true";
        setOpen(!open);
      });
      drawer.addEventListener("click", (e) => {
        if (e.target.closest("a")) setOpen(false);
      });
    }

    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!header) return;
      if (!ticking) {
        window.requestAnimationFrame(() => {
          header.classList.toggle("is-scrolled", window.scrollY > 12);
          ticking = false;
        });
        ticking = true;
      }
    });

    $all('a[href^="#"]').forEach((a) => {
      a.addEventListener("click", (e) => {
        const id = a.getAttribute("href").slice(1);
        const el = document.getElementById(id);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          setOpen(false);
        }
      });
    });
  }

  function initReveal() {
    const hero = document.getElementById("hero");
    if (hero) hero.classList.add("is-visible");

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      $all(".fx-reveal").forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.07, rootMargin: "0px 0px -36px 0px" }
    );

    $all(".fx-reveal").forEach((el) => {
      if (el.id !== "hero") io.observe(el);
    });
  }

  applyMetaAndBrand();
  buildNav();
  buildHero();
  buildAbout();
  buildSectionHeaders();
  buildProjects();
  buildBlog();
  buildResume();
  buildContact();
  buildFooter();
  initNavScroll();
  initReveal();
})();
