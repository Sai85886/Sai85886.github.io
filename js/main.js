(function () {
  const data = window.SITE;
  const intro = document.getElementById("intro");
  const skip = document.getElementById("intro-skip");
  const main = document.getElementById("main");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let introTimer = 0;

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  function projectById(id) {
    return data.projects.find((project) => project.id === id);
  }

  function setNav(name) {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.getAttribute("data-nav") === name) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function projectRow(project) {
    return `
      <a class="row reveal" href="#/work/${project.id}">
        <span class="num">${project.num}</span>
        <span>
          <span class="title">${escapeHtml(project.title)}</span>
          <span class="meta">${escapeHtml(project.subtitle)}</span>
        </span>
        <span class="stat">${escapeHtml(project.stat)}</span>
      </a>
    `;
  }

  function renderHome() {
    setNav("home");
    document.title = "Sai Teja Boga";
    const featured = data.projects.slice(0, 3).map(projectRow).join("");
    main.innerHTML = `
      <section>
        <p class="kicker">Hello</p>
        <h1>
          <span class="hero-line"><span>I’m Sai Teja.</span></span>
          <span class="hero-line"><span>I build careful systems.</span></span>
        </h1>
        <p class="lede">Software engineer with 2.5 years at Jaguar Land Rover, now an MSCS student at UMass Amherst. I work across backend systems, distributed software, and applied machine learning.</p>
        <div class="facts">
          <div><strong>MSCS</strong> UMass Amherst · 4.0 GPA</div>
          <div><strong>B.Tech</strong> IIT Madras</div>
          <div><strong>Now</strong> Amherst, MA</div>
        </div>
        <div class="section-head">
          <p class="kicker">Selected work</p>
          <a class="text-link" href="#/work">All seven projects</a>
        </div>
        ${featured}
      </section>
    `;
  }

  function renderWork() {
    setNav("work");
    document.title = "Work · Sai Teja Boga";
    main.innerHTML = `
      <section>
        <p class="kicker">Work</p>
        <h2>Project catalog</h2>
        <p class="intro-copy">Seven projects across geospatial analysis, machine learning, agents, full-stack apps, and distributed systems.</p>
        ${data.projects
          .map(
            (project) => `
          <a class="row reveal" href="#/work/${project.id}">
            <span class="num">${project.num}</span>
            <span>
              <span class="title">${escapeHtml(project.title)}</span>
              <span class="meta">${escapeHtml(project.stack.join(" · "))}</span>
            </span>
            <span class="stat">${project.year}</span>
          </a>
        `
          )
          .join("")}
      </section>
    `;
  }

  function renderProject(id) {
    const project = projectById(id);
    if (!project) {
      location.hash = "#/work";
      return;
    }
    setNav("work");
    document.title = `${project.title} · Sai Teja Boga`;
    const github = project.github
      ? `<a class="btn" href="${project.github}" target="_blank" rel="noreferrer">Open GitHub</a>`
      : "";
    main.innerHTML = `
      <section>
        <p class="kicker">Project ${project.num}</p>
        <h2>${escapeHtml(project.title)}</h2>
        <p class="intro-copy">${escapeHtml(project.summary)}</p>
        <div class="chips">
          ${project.stack.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
        </div>
        <div class="panel points reveal">
          ${project.points.map((point) => `<p>${escapeHtml(point)}</p>`).join("")}
        </div>
        <div class="actions">
          ${github}
          <a class="btn btn-ghost" href="#/work">Back to catalog</a>
        </div>
      </section>
    `;
  }

  function renderPath() {
    setNav("path");
    document.title = "Path · Sai Teja Boga";
    main.innerHTML = `
      <section>
        <p class="kicker">Path</p>
        <h2>Work and study</h2>
        <p class="intro-copy">Production engineering first, then graduate work in systems and machine learning.</p>
        ${data.path
          .map(
            (item) => `
          <article class="path-item reveal">
            <div class="when">${escapeHtml(item.when)}</div>
            <div>
              <div class="role">${escapeHtml(item.role)}</div>
              <div class="org">${escapeHtml(item.org)}</div>
              <p class="detail">${escapeHtml(item.detail)}</p>
            </div>
          </article>
        `
          )
          .join("")}
        <div class="section-head">
          <p class="kicker">Skills</p>
        </div>
        ${data.skills
          .map(
            (group) => `
          <div class="skill-group reveal">
            <p class="skill-label">${escapeHtml(group.label)}</p>
            <div class="chips">
              ${group.items.map((item) => `<span class="chip">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>
        `
          )
          .join("")}
      </section>
    `;
  }

  function renderContact() {
    setNav("contact");
    document.title = "Contact · Sai Teja Boga";
    main.innerHTML = `
      <section>
        <p class="kicker">Contact</p>
        <h2>Get in touch</h2>
        <p class="intro-copy">Open to software, backend, fullstack, distributed systems, and ML internships.</p>
        <div class="contact-item reveal">
          <span class="meta">Email</span>
          <a href="mailto:${data.email}">${data.email}</a>
        </div>
        <div class="contact-item reveal">
          <span class="meta">Phone</span>
          <a href="${data.phoneHref}">${data.phone}</a>
        </div>
        <div class="contact-item reveal">
          <span class="meta">GitHub</span>
          <a href="${data.github}" target="_blank" rel="noreferrer">github.com/Sai85886</a>
        </div>
        <div class="contact-item reveal">
          <span class="meta">LinkedIn</span>
          <a href="${data.linkedin}" target="_blank" rel="noreferrer">linkedin.com/in/saitejaboga</a>
        </div>
      </section>
    `;
  }

  function route() {
    const hash = location.hash.replace(/^#/, "") || "/";
    const parts = hash.split("/").filter(Boolean);
    if (parts[0] === "work" && parts[1]) {
      renderProject(parts[1]);
    } else if (parts[0] === "work") {
      renderWork();
    } else if (parts[0] === "path") {
      renderPath();
    } else if (parts[0] === "contact") {
      renderContact();
    } else {
      renderHome();
    }
    observeReveals();
    window.scrollTo(0, 0);
  }

  function observeReveals() {
    const items = main.querySelectorAll(".reveal");
    if (reduceMotion) {
      items.forEach((item) => item.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index, 6) * 40}ms`;
      observer.observe(item);
    });
  }

  function finishIntro() {
    window.clearTimeout(introTimer);
    intro.classList.add("is-out");
    intro.setAttribute("aria-hidden", "true");
    skip.tabIndex = -1;
    document.body.classList.add("is-open");
    sessionStorage.setItem("teja-intro", "1");
  }

  function playIntro() {
    if (reduceMotion || sessionStorage.getItem("teja-intro") === "1") {
      intro.classList.add("is-out");
      intro.setAttribute("aria-hidden", "true");
      skip.tabIndex = -1;
      document.body.classList.add("is-open", "is-ready");
      return;
    }
    requestAnimationFrame(() => document.body.classList.add("is-ready"));
    introTimer = window.setTimeout(finishIntro, 2300);
  }

  skip.addEventListener("click", finishIntro);
  window.addEventListener("hashchange", route);
  route();
  playIntro();
})();
