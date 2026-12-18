(() => {
  const host = document.querySelector("[data-home-sections]");
  if (!host) return;
  const sectionNames = ["hero", "selected-works", "creative-focus", "featured-projects", "about", "contact-cta"];
  async function loadSection(name) {
    const [markup, stylesheet] = await Promise.all([
      fetch(`./sections/${name}.html`, { cache: "no-cache" }),
      Promise.resolve(`./css/sections/${name}.css`)
    ]);
    if (!markup.ok) throw new Error(`Unable to load homepage section: ${name} (${markup.status})`);
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = stylesheet;
    link.dataset.homeSectionStyle = name;
    document.head.append(link);
    return markup.text();
  }
  async function loadAll(names = sectionNames) {
    const templates = await Promise.all(names.map(loadSection));
    const fragment = document.createDocumentFragment();
    templates.forEach(template => {
      const parsed = new DOMParser().parseFromString(template, "text/html");
      [...parsed.body.children].forEach(node => fragment.append(node));
    });
    host.replaceChildren(fragment);
  }
  window.AzkiSections = { loadAll };
})();