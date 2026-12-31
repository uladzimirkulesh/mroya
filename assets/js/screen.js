(() => {
  // src/js/helpers/figure-border-radius.js
  function setFigureBorderRadius() {
    const imgFigures = document.querySelectorAll(".wp-block-image, .wp-block-post-featured-image");
    const figureStyles = [];
    imgFigures.forEach((imgFigure) => {
      const img = imgFigure.querySelector("img");
      if (img) {
        figureStyles.push({
          imgFigure,
          borderRadius: window.getComputedStyle(img).borderRadius
        });
      }
    });
    figureStyles.forEach(({ imgFigure, borderRadius }) => {
      imgFigure.style.borderRadius = borderRadius;
    });
  }

  // src/js/layout/sidebar.js
  function initSidebar() {
    const body = document.body;
    const main = body?.querySelector("main");
    const sidebar = body?.querySelector(".sidebar");
    const panel = sidebar?.querySelector(".sidebar__widgets");
    const closeButtons = panel ? Array.from(panel.querySelectorAll(".sidebar-close a[href], .sidebar-close button:not(:disabled)")) : [];
    if (!main || !sidebar || !panel || !closeButtons.length || !("inert" in sidebar) || sidebar.hasAttribute("data-sidebar")) {
      return;
    }
    const ownerDocument = sidebar.ownerDocument;
    const ids = new Set(
      Array.from(document.querySelectorAll("[id]")).filter((el) => el !== panel).map((el) => el.id)
    );
    if (!panel.id || ids.has(panel.id)) {
      let id = "widgets";
      let index = 1;
      while (ids.has(id)) {
        id = `mroya-sidebar-widgets-${index}`;
        index += 1;
      }
      panel.id = id;
    }
    panel.setAttribute("data-lenis-prevent", "");
    panel.setAttribute("role", "dialog");
    panel.setAttribute("tabindex", "-1");
    if (!panel.hasAttribute("aria-label") && !panel.hasAttribute("aria-labelledby")) {
      panel.setAttribute("aria-label", wp.i18n.__("Sidebar", "mroya"));
    }
    const sidebarOpenButton = document.createElement("button");
    sidebarOpenButton.className = "sidebar-opener";
    sidebarOpenButton.setAttribute("type", "button");
    const openLabel = wp.i18n.__("Open Sidebar", "mroya");
    sidebarOpenButton.setAttribute("aria-label", openLabel);
    sidebarOpenButton.setAttribute("aria-haspopup", "dialog");
    sidebarOpenButton.setAttribute("aria-expanded", "false");
    sidebarOpenButton.setAttribute("aria-controls", panel.id);
    const label = document.createElement("span");
    label.textContent = openLabel;
    sidebarOpenButton.appendChild(label);
    let isOpen = false;
    let footerVisible = false;
    const inertElements = [];
    const updateOpenerVisibility = () => {
      sidebarOpenButton.classList.toggle("hidden", footerVisible && !isOpen && ownerDocument.activeElement !== sidebarOpenButton);
    };
    const getTabbableElements = () => {
      const elements = Array.from(
        panel.querySelectorAll("a[href], area[href], button, input, select, textarea, iframe, summary, [tabindex], [contenteditable]")
      ).filter(
        (el) => el.tabIndex >= 0 && !el.matches(":disabled") && !el.closest("[inert]") && el.getClientRects().length && window.getComputedStyle(el).visibility === "visible"
      );
      const radios = elements.filter((el) => el.matches('input[type="radio"][name]'));
      const tabbable = elements.filter((el) => {
        if (!radios.includes(el) || !el.name) {
          return true;
        }
        const group = radios.filter((radio) => radio.name === el.name && radio.form === el.form);
        return el === (group.find((radio) => radio.checked) || group[0]);
      });
      return tabbable.sort((a, b) => (a.tabIndex || Number.MAX_SAFE_INTEGER) - (b.tabIndex || Number.MAX_SAFE_INTEGER));
    };
    const focusPanel = () => {
      const tabbable = getTabbableElements();
      const closeButton = tabbable.find((el) => closeButtons.includes(el));
      panel.scrollTop = 0;
      (closeButton || tabbable[0] || panel).focus({ preventScroll: true });
      if (!panel.contains(ownerDocument.activeElement)) {
        panel.focus({ preventScroll: true });
      }
    };
    function handleKeydown(e) {
      if (e.defaultPrevented) {
        return;
      }
      if (e.key === "Escape") {
        e.preventDefault();
        setSidebar(false);
        return;
      }
      if (e.key !== "Tab") {
        return;
      }
      const tabbable = getTabbableElements();
      const first = tabbable[0];
      const last = tabbable[tabbable.length - 1];
      const active = ownerDocument.activeElement;
      if (!first) {
        e.preventDefault();
        panel.focus({ preventScroll: true });
      } else if (!tabbable.includes(active) || e.shiftKey && active === first || !e.shiftKey && active === last) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      }
    }
    function setSidebar(open) {
      if (isOpen === open || open && !body.contains(sidebar)) {
        return;
      }
      isOpen = open;
      if (isOpen) {
        sidebar.setAttribute("data-sidebar-interacted", "");
      }
      const state = isOpen ? "opened" : "closed";
      body.setAttribute("data-sidebar", state);
      sidebar.setAttribute("data-sidebar", state);
      sidebarOpenButton.setAttribute("aria-expanded", String(isOpen));
      if (isOpen) {
        sidebar.inert = false;
        panel.setAttribute("aria-modal", "true");
        updateOpenerVisibility();
        for (let branch = sidebar; branch !== body; branch = branch.parentElement) {
          Array.from(branch.parentElement.children).forEach((el) => {
            if (el !== branch && el instanceof window.HTMLElement && !el.inert && !el.matches("script, style, link, template, noscript")) {
              el.inert = true;
              inertElements.push(el);
            }
          });
        }
        document.addEventListener("keydown", handleKeydown);
        focusPanel();
      } else {
        sidebar.inert = true;
        panel.removeAttribute("aria-modal");
        document.removeEventListener("keydown", handleKeydown);
        inertElements.forEach((el) => {
          el.inert = false;
        });
        inertElements.length = 0;
        sidebarOpenButton.classList.remove("hidden");
        sidebarOpenButton.focus({ preventScroll: true });
        if (ownerDocument.activeElement !== sidebarOpenButton) {
          if (!main.hasAttribute("tabindex")) {
            main.setAttribute("tabindex", "-1");
            main.addEventListener("blur", () => main.removeAttribute("tabindex"), { once: true });
          }
          main.focus({ preventScroll: true });
        }
        updateOpenerVisibility();
      }
    }
    sidebarOpenButton.addEventListener("click", () => setSidebar(true));
    sidebarOpenButton.addEventListener("blur", updateOpenerVisibility);
    closeButtons.forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        setSidebar(false);
      });
      if (el.matches("a")) {
        el.setAttribute("role", "button");
        el.addEventListener("keydown", (e) => {
          if (e.key === " ") {
            e.preventDefault();
            setSidebar(false);
          }
        });
      }
    });
    sidebar.querySelectorAll(".sidebar__overlay").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        setSidebar(false);
      });
    });
    main.appendChild(sidebarOpenButton);
    sidebar.setAttribute("data-sidebar", "closed");
    sidebar.inert = true;
    const footer = document.querySelector(".footer");
    if (!footer || typeof IntersectionObserver === "undefined") {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          footerVisible = entry.isIntersecting;
          updateOpenerVisibility();
        });
      },
      {
        root: null,
        threshold: 0,
        rootMargin: "0px 0px -10px 0px"
      }
    );
    observer.observe(footer);
  }

  // src/js/screen.js
  setFigureBorderRadius();
  initSidebar();
})();
