(() => {
  const root = document.querySelector("#site");
  if (!root) return;

  const componentNames = [
    "navbar",
    "navbar-mobile",
    "footer",
    "footer-mobile",
    "project-card",
    "work-card"
  ];

  const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const actionLink = (action, variant = "primary") => {
    if (!action?.href || !action?.label) return "";
    return `<a class="button" data-variant="${variant}" href="${escapeHTML(action.href)}">${escapeHTML(action.label)}<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M9 4l6 6-6 6"/></svg></a>`;
  };

  function renderFocus(data) {
    const host = root.querySelector("[data-focus-items]");
    host.innerHTML = data.items.map((item, index) => `
      <article class="focus-item focus-item--${index === 0 ? "visual" : "technology"}">
        <div class="focus-item__art" aria-hidden="true">
          <div class="focus-item__gradient"></div>
          <img src="${escapeHTML(item.image || "")}" alt="" loading="lazy">
          ${index === 0
            ? '<div class="focus-item__graphic focus-item__graphic--camera" hidden><span class="focus-camera__top"></span><span class="focus-camera__lens"></span><span class="focus-camera__flash"></span></div>'
            : '<div class="focus-item__graphic focus-item__graphic--voxel" hidden>' + '<span></span>'.repeat(9) + '</div>'}
        </div>
        <div class="focus-item__content">
          <h3>${escapeHTML(item.title)}</h3>
          <p>${escapeHTML(item.description)}</p>
          <ul class="focus-item__tags" aria-label="Areas of focus">
            ${item.tags.map(tag => `<li>${escapeHTML(tag)}</li>`).join("")}
          </ul>
        </div>
      </article>`).join("");
    host.querySelectorAll(".focus-item__art img").forEach(image => image.addEventListener("error", () => { image.hidden = true; image.nextElementSibling.hidden = false; }, { once: true }));
  }

  function renderAbout(data) {
    const copy = root.querySelector("[data-about-copy]");
    copy.innerHTML = data.paragraphs.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("");
    const image = root.querySelector("[data-about-image]");
    image.src = data.image;
    image.alt = data.imageAlt || "";
    const overlay = root.querySelector("[data-about-overlay]");
    if (data.overlayImage) { overlay.src = data.overlayImage; overlay.alt = data.overlayImageAlt || ""; overlay.hidden = false; }
    else { overlay.hidden = true; }
  }

  function renderProjects(data) {
    const host = root.querySelector("[data-projects]");
    host.replaceChildren();
    data.forEach(project => {
      const fragment = window.AzkiComponents.render("project-card", {
        variant: "portfolio",
        href: project.href,
        slots: {
          date: project.status,
          title: project.title,
          description: project.description,
          "tag-1": project.tags?.[0] || "",
          "tag-2": project.tags?.[1] || ""
        }
      });
      const card = fragment.firstElementChild;
      if (!card) return;
      card.setAttribute("aria-label", `Open ${project.title} project on GitHub`);
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.querySelector(".project-card__pricing")?.remove();
      card.querySelector(".project-card__thumbnail")?.remove();
      host.append(fragment);
    });
  }

  function renderWorks(data) {
    const host = root.querySelector("[data-works]");
    host.replaceChildren();
    if (!Array.isArray(data) || data.length === 0) {
      const message = document.createElement("p");
      message.className = "works-empty";
      message.textContent = "Selected work previews will appear here when the gallery assets are added.";
      host.append(message);
      return;
    }

    data.forEach((work, index) => {
      const fragment = window.AzkiComponents.render("work-card", {
        href: work.href || "#",
        imageUrl: work.image,
        imageAlt: work.imageAlt || work.title,
        slots: {
          title: work.title,
          "publish-date": work.date || ""
        }
      });
      const card = fragment.firstElementChild;
      if (!card) return;
      card.dataset.size = index === 0 ? "feature" : "standard";
      if (work.href?.startsWith("http")) {
        card.target = "_blank";
        card.rel = "noopener noreferrer";
      }
      host.append(fragment);
    });
  }

  async function init() {
    try {
      await window.AzkiSections.loadAll(["hero", "selected-works", "creative-focus", "featured-projects", "about", "contact-cta"]);
      const response = await fetch("./content/home.json", { cache: "no-cache" });
      if (!response.ok) throw new Error(`Homepage content could not be loaded (${response.status}).`);
      const data = await response.json();

      await window.AzkiComponents.loadAll(componentNames);

      const desktopNav = window.AzkiComponents.render("navbar");
      const mobileNav = window.AzkiComponents.render("navbar-mobile");
      root.querySelector("[data-desktop-nav]").append(desktopNav);
      root.querySelector("[data-mobile-nav]").append(mobileNav);

      const desktopFooter = window.AzkiComponents.render("footer");
      const mobileFooter = window.AzkiComponents.render("footer-mobile");
      root.querySelector("[data-desktop-footer]").append(desktopFooter);
      root.querySelector("[data-mobile-footer]").append(mobileFooter);


      root.querySelector("[data-hero-title]").innerHTML = data.hero.title
        .map((line, index) => `<span class="${index === 1 ? "hero-title__accent" : ""}">${escapeHTML(line)}</span>`)
        .join("");
      root.querySelector("[data-hero-description]").textContent = data.hero.description;
      const heroImage = root.querySelector("[data-hero-image]");
      heroImage.src = data.hero.image;
      heroImage.alt = data.hero.imageAlt || "";
      root.querySelector("[data-hero-background]").style.backgroundImage = `url("${data.hero.background}")`;
      root.querySelector("[data-hero-actions]").innerHTML =
        actionLink(data.hero.primaryAction, "primary") +
        actionLink(data.hero.secondaryAction, "secondary");

      root.querySelector("[data-focus-title]").textContent = data.focus.title;
      root.querySelector("[data-focus-description]").textContent = data.focus.description;
      renderFocus(data.focus);

      root.querySelector("[data-project-title]").textContent = data.featuredProjects.title;
      root.querySelector("[data-project-description]").textContent = data.featuredProjects.description;
      const projectImage = root.querySelector("[data-project-transition-image]");
      projectImage.src = data.featuredProjects.image;
      projectImage.alt = data.featuredProjects.imageAlt || "";
      renderProjects(data.projects || []);
      renderWorks(data.works || []);
      renderAbout(data.about);

      root.querySelector("[data-cta-title]").textContent = data.cta.title;
      root.querySelector("[data-cta-description]").textContent = data.cta.description;
      root.querySelector("[data-cta-actions]").innerHTML =
        actionLink(data.cta.primaryAction, "primary") +
        actionLink(data.cta.secondaryAction, "secondary");

      document.title = data.meta?.title || "AzkiVIP";
      const description = document.querySelector('meta[name="description"]');
      if (description) description.content = data.meta?.description || "";

      window.AzkiComponents.bindInteractions(root);
      root.querySelectorAll(".site-navbar-mobile__menu a").forEach(link => {
        link.addEventListener("click", () => {
          const nav = link.closest(".site-navbar-mobile");
          const toggle = nav?.querySelector('[data-action="navbar-toggle"]');
          if (!nav || !toggle) return;
          nav.dataset.open = "false";
          toggle.setAttribute("aria-expanded", "false");
          toggle.setAttribute("aria-label", "Open navigation");
          nav.querySelector(".site-navbar-mobile__menu").hidden = true;
        });
      });
    } catch (error) {
      const status = document.createElement("p");
      status.className = "site-load-error";
      status.setAttribute("role", "alert");
      status.textContent = "The homepage could not be loaded. Please refresh the page.";
      root.replaceChildren(status);
      console.error(error);
    }
  }

  init();
})();