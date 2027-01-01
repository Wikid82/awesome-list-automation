/* Progressive enhancement for the home page directory filter. */
(() => {
  function initDirectory() {
    const root = document.querySelector("[data-ala-directory]");
    if (!root || root.dataset.alaReady === "true") return;
    root.dataset.alaReady = "true";

    const list = root.querySelector("[data-ala-list]");
    const search = root.querySelector("[data-ala-search]");
    const catSelect = root.querySelector("[data-ala-category]");
    const countEl = root.querySelector("[data-ala-count]");
    const emptyEl = root.querySelector("[data-ala-empty]");
    const resetBtn = root.querySelector("[data-ala-reset]");
    const chips = Array.from(root.querySelectorAll("[data-ala-filter]"));
    const items = Array.from(list.querySelectorAll(".ala-dir-item"));

    items
      .slice()
      .sort((a, b) =>
        (a.dataset.title || "").localeCompare(b.dataset.title || "", undefined, {
          sensitivity: "base",
        })
      )
      .forEach((item) => list.appendChild(item));

    let activeHosting = "all";

    function applyFilters() {
      const query = (search?.value || "").trim().toLowerCase();
      const cat = catSelect?.value || "all";
      let visible = 0;

      for (const item of items) {
        const hostingValues = (item.dataset.hosting || "").split(/\s+/);
        const matchHosting =
          activeHosting === "all" || hostingValues.includes(activeHosting);
        const matchCategory = cat === "all" || item.dataset.category === cat;
        const matchQuery = !query || (item.dataset.search || "").includes(query);
        const show = matchHosting && matchCategory && matchQuery;
        item.hidden = !show;
        if (show) visible += 1;
      }

      if (countEl) {
        countEl.textContent =
          visible === items.length
            ? `${visible} entries`
            : `${visible} of ${items.length}`;
      }
      if (emptyEl) emptyEl.hidden = visible !== 0;
      list.hidden = visible === 0;
    }

    for (const chip of chips) {
      chip.addEventListener("click", () => {
        activeHosting = chip.dataset.alaFilter || "all";
        for (const c of chips) {
          const isSelected = c === chip;
          c.classList.toggle("is-active", isSelected);
          c.setAttribute("aria-pressed", String(isSelected));
        }
        applyFilters();
      });
    }

    search?.addEventListener("input", applyFilters);
    catSelect?.addEventListener("change", applyFilters);

    resetBtn?.addEventListener("click", () => {
      activeHosting = "all";
      if (search) search.value = "";
      if (catSelect) catSelect.value = "all";
      for (const c of chips) {
        const isAll = c.dataset.alaFilter === "all";
        c.classList.toggle("is-active", isAll);
        c.setAttribute("aria-pressed", String(isAll));
      }
      applyFilters();
      search?.focus();
    });

    applyFilters();
  }

  if (typeof document$ !== "undefined" && document$.subscribe) {
    document$.subscribe(initDirectory);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDirectory);
  } else {
    initDirectory();
  }
})();
