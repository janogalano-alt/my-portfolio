(() => {
  document.documentElement.classList.add("js");

  const projectGrid = document.querySelector("#project-grid");
  const projectCount = document.querySelector("#project-count");
  const projects = window.portfolioProjectsData;
  const projectFilters = Array.from(document.querySelectorAll(".project-filter"));
  let activeProjectFilter = "all";

  function makeProjectPlaceholder(project, index) {
    const placeholder = document.createElement("div");
    placeholder.className = "project-placeholder";
    placeholder.setAttribute("role", "img");
    placeholder.setAttribute("aria-label", `Image not provided for ${project.title}`);

    const mark = document.createElement("strong");
    mark.textContent = String(index + 1).padStart(2, "0");
    const caption = document.createElement("span");
    caption.textContent = "Project image not provided";
    placeholder.append(mark, caption);
    return placeholder;
  }

  function makeProjectCard(project, index) {
    const card = document.createElement("article");
    card.className = "project-card";

    let visual;
    if (project.image) {
      visual = document.createElement("div");
      visual.className = "project-visual";
      const image = document.createElement("img");
      image.src = project.image;
      image.alt = `${project.title} project preview`;
      image.loading = "lazy";
      image.addEventListener("error", () => {
        image.replaceWith(makeProjectPlaceholder(project, index));
      }, { once: true });
      visual.append(image);
    } else {
      visual = document.createElement("div");
      visual.className = "project-visual";
      visual.append(makeProjectPlaceholder(project, index));
    }

    const body = document.createElement("div");
    body.className = "project-body";

    const meta = document.createElement("div");
    meta.className = "project-meta";
    const category = document.createElement("span");
    category.className = "project-category";
    category.textContent = project.category;
    const status = document.createElement("span");
    status.className = "project-status";
    status.textContent = project.status;
    meta.append(category, status);

    const title = document.createElement("h3");
    title.textContent = project.title;
    const description = document.createElement("p");
    description.className = "project-description";
    description.textContent = project.description;

    const technologyList = document.createElement("ul");
    technologyList.className = "project-tech";
    if (Array.isArray(project.technologies) && project.technologies.length) {
      project.technologies.forEach((technology) => {
        const tag = document.createElement("li");
        tag.textContent = technology;
        technologyList.append(tag);
      });
    } else {
      const pending = document.createElement("li");
      pending.className = "project-tech-empty";
      pending.textContent = "Technologies not provided";
      technologyList.append(pending);
    }

    const actions = document.createElement("div");
    actions.className = "project-actions";
    [
      ["Live Demo", project.liveUrl],
      ["Source Code", project.githubUrl]
    ].forEach(([label, url]) => {
      if (typeof url !== "string" || !/^https?:\/\//i.test(url.trim())) return;
      const link = document.createElement("a");
      link.href = url.trim();
      if (!["http:", "https:"].includes(link.protocol)) return;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = `${label} ↗`;
      actions.append(link);
    });

    body.append(meta, title, description, technologyList);
    if (actions.childElementCount) body.append(actions);
    card.append(visual, body);
    return card;
  }

  function renderProjects() {
    if (!projectGrid) return;
    if (!Array.isArray(projects)) {
      projectGrid.replaceChildren();
      const error = document.createElement("p");
      error.className = "project-loading";
      error.textContent = "Project data is unavailable. Please check js/projects-data.js.";
      projectGrid.append(error);
      if (projectCount) projectCount.textContent = "00";
      return;
    }

    const visibleProjects = activeProjectFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeProjectFilter);

    projectGrid.replaceChildren(...visibleProjects.map(makeProjectCard));
    if (!visibleProjects.length) {
      const emptyState = document.createElement("p");
      emptyState.className = "project-loading";
      emptyState.textContent = "No projects are listed in this category yet.";
      projectGrid.append(emptyState);
    }
    if (projectCount) projectCount.textContent = String(visibleProjects.length).padStart(2, "0");
    projectFilters.forEach((button) => {
      const isActive = button.dataset.filter === activeProjectFilter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  renderProjects();
  projectFilters.forEach((button) => {
    button.addEventListener("click", () => {
      activeProjectFilter = button.dataset.filter || "all";
      renderProjects();
    });
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector(".site-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function setMenuOpen(isOpen) {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    siteNav.classList.toggle("is-open", isOpen);
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
      setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    siteNav.addEventListener("click", (event) => {
      if (event.target instanceof Element && event.target.closest("a")) setMenuOpen(false);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    });

    document.addEventListener("click", (event) => {
      if (!(event.target instanceof Node)) return;
      if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) setMenuOpen(false);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 700) setMenuOpen(false);
    });
  }

  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const isCurrent = link.hash === `#${entry.target.id}`;
          link.classList.toggle("is-active", isCurrent);
          if (isCurrent) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px", threshold: 0 });

    sections.forEach((section) => sectionObserver.observe(section));
  }

  const tabContainer = document.querySelector("[data-tabs]");
  if (tabContainer) {
    const tabs = Array.from(tabContainer.querySelectorAll('[role="tab"]'));
    const panels = Array.from(tabContainer.querySelectorAll('[role="tabpanel"]'));

    function activateTab(tab, moveFocus) {
      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-selected", String(active));
        item.tabIndex = active ? 0 : -1;
      });
      panels.forEach((panel) => {
        const active = panel.id === tab.getAttribute("aria-controls");
        panel.hidden = !active;
        panel.classList.toggle("is-active", active);
      });
      if (moveFocus) tab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = index;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        else return;
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      });
    });
  }

  const typedTitle = document.querySelector("#typed-title");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typedTitle && !reducedMotion) {
    const titles = ["Welcome To My Portfolio", "My Name Is JG", "Ambo University", "Contact Me"];
    let titleIndex = 0;
    let characterIndex = titles[0].length;
    let deleting = false;

    function typeNextCharacter() {
      const currentTitle = titles[titleIndex];
      typedTitle.textContent = currentTitle.slice(0, characterIndex);
      let delay = deleting ? 55 : 95;

      if (!deleting && characterIndex === currentTitle.length) {
        deleting = true;
        delay = 1300;
      } else if (deleting && characterIndex === 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        delay = 260;
      } else {
        characterIndex += deleting ? -1 : 1;
      }
      window.setTimeout(typeNextCharacter, delay);
    }

    window.setTimeout(() => {
      deleting = true;
      window.setTimeout(typeNextCharacter, 1300);
    }, 1300);
  }

  const revealItems = document.querySelectorAll("[data-reveal]");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.classList.toggle("is-visible", window.scrollY > 500);
    }, { passive: true });
  }

  const contactForm = document.querySelector("#contact-form");
  const formFeedback = document.querySelector("#form-feedback");
  if (contactForm instanceof HTMLFormElement && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      formFeedback.textContent = "";
      if (!contactForm.reportValidity()) return;
      const fields = new FormData(contactForm);
      const subject = String(fields.get("subject") || "Portfolio contact");
      const body = [
        `Name: ${fields.get("name")}`,
        `Email: ${fields.get("email")}`,
        "",
        String(fields.get("message") || "")
      ].join("\n");
      window.location.href = `mailto:janogalano@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      formFeedback.textContent = "Your email app should open with the message ready to send.";
    });
  }
})();
