const panels = document.querySelectorAll(".draggable");
const initiallyOpenPanels = new Set(["panel-quest"]);
let topLayerIndex = 10000;
document.querySelectorAll(".panel").forEach((panel) => {
  panel.style.display = initiallyOpenPanels.has(panel.id) ? "block" : "none";
});

document.querySelectorAll(".panel-toggle-btn").forEach((button) => {
  const expanded = initiallyOpenPanels.has(button.dataset.target);
  button.classList.toggle("active", expanded);
  button.setAttribute("aria-expanded", String(expanded));
});

initCharacterPanelToggle();
initMinimapPanelToggle();
initQuestPanelToggle();
initGameControls();
initPanelMenu();
initLayerOrdering();

panels.forEach((panel) => {
  const header = panel.querySelector(".panel-header") || panel;

  let isDragging = false;
  let offsetX = 0;
  let offsetY = 0;

  header.addEventListener("mousedown", (e) => {
    if (e.target.classList.contains("close-btn")) return;

    isDragging = true;
    offsetX = e.clientX - panel.offsetLeft;
    offsetY = e.clientY - panel.offsetTop;

    bringToFront(panel);
  });

  document.addEventListener("mousemove", (e) => {
    if (!isDragging) return;

    panel.style.left = `${e.clientX - offsetX}px`;
    panel.style.top = `${e.clientY - offsetY}px`;
  });

  document.addEventListener("mouseup", () => {
    isDragging = false;
  });
});

document.querySelectorAll(".close-btn").forEach((button) => {
  button.addEventListener("click", (e) => {
    const panel = e.target.closest(".panel");
    if (!panel) return;

    closePanel(panel);
    const toggle = document.querySelector(
      `.panel-toggle-btn[data-target="${panel.id}"]`,
    );
    if (toggle) {
      toggle.classList.remove("active");
      toggle.setAttribute("aria-expanded", "false");
    }
    toggle?.focus({ preventScroll: true });
  });
});

document.querySelectorAll(".panel-toggle-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const targetId = button.dataset.target;
    const panel = document.getElementById(targetId);
    if (!panel) return;

    const isHidden = panel.style.display === "none";
    if (isHidden) openPanel(panel);
    else closePanel(panel);
    button.classList.toggle("active", isHidden);
    button.setAttribute("aria-expanded", String(isHidden));
  });
});

function bringToFront(element) {
  topLayerIndex += 1;
  element.style.zIndex = topLayerIndex;
}

function openPanel(panel) {
  panel.style.display = "block";
  panel.classList.add("is-open");
  panel.tabIndex = -1;
  bringToFront(panel);
  panel.focus({ preventScroll: true });
  if (
    !panel.dataset.portfolioReady &&
    !panel.querySelector(".portfolio-loading")
  ) {
    showPortfolioContent(panel, (portfolio) => {
      panel.insertAdjacentHTML(
        "beforeend",
        portfolio.panelMarkup[panel.id.slice("panel-".length)],
      );
      panel.dataset.portfolioReady = "true";
      initTabs(panel);
      panel.dispatchEvent(new Event("portfolioPanelReady", { bubbles: true }));
    });
  }
}

function closePanel(panel) {
  panel.style.display = "none";
  panel.classList.remove("is-open");
}

function initLayerOrdering() {
  document
    .querySelectorAll(".panel, .static-character, .minimap-panel")
    .forEach((element) => {
      element.addEventListener("pointerdown", () => {
        bringToFront(element.closest(".character-hud") ?? element);
      });
    });
}

function initTabs(container) {
  const tabButtons = container.querySelectorAll(".tabs button");
  const categories = container.querySelectorAll(
    ".town-content > [data-category]",
  );

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tabName = button.dataset.tab;
      if (button.classList.contains("active")) return;

      tabButtons.forEach((tabButton) => {
        const active = tabButton.dataset.tab === tabName;
        tabButton.classList.toggle("active", active);
        tabButton.setAttribute("aria-pressed", String(active));
      });

      categories.forEach((category) => {
        category.classList.toggle(
          "active",
          category.dataset.category === tabName,
        );
      });
      container.scrollTop = 0;
    });
  });
}

function initCharacterPanelToggle() {
  const characterPanel = document.querySelector(".static-character");
  const collapseButton = document.querySelector(".character-collapse-btn");
  if (!characterPanel || !collapseButton) return;

  collapseButton.addEventListener("click", (event) => {
    event.stopPropagation();
    setCharacterPanelCollapsed(!characterPanel.classList.contains("collapsed"));
  });

  characterPanel.addEventListener("click", () => {
    if (characterPanel.classList.contains("collapsed")) {
      setCharacterPanelCollapsed(false);
    }
  });
}

function setCharacterPanelCollapsed(isCollapsed) {
  const characterPanel = document.querySelector(".static-character");
  if (!characterPanel) return;

  characterPanel.classList.toggle("collapsed", isCollapsed);
  const toggle = characterPanel.querySelector(".character-collapse-btn");
  toggle.setAttribute("aria-expanded", String(!isCollapsed));
  toggle.setAttribute(
    "aria-label",
    isCollapsed ? "Expand character panel" : "Collapse character panel",
  );
  toggle.textContent = isCollapsed ? "+" : "−";
  document.body.classList.toggle("character-collapsed", isCollapsed);
}

function initMinimapPanelToggle() {
  const minimapPanel = document.querySelector(".minimap-panel");
  const collapseButton = document.querySelector(".minimap-collapse-btn");
  if (!minimapPanel || !collapseButton) return;

  collapseButton.addEventListener("click", (event) => {
    event.stopPropagation();
    minimapPanel.classList.add("collapsed");
  });

  minimapPanel.addEventListener("click", () => {
    if (minimapPanel.classList.contains("collapsed")) {
      minimapPanel.classList.remove("collapsed");
    }
  });
}

function initQuestPanelToggle() {
  const questPanel = document.getElementById("panel-quest");
  const collapseButton = document.querySelector(".quest-collapse-btn");
  if (!questPanel || !collapseButton) return;

  collapseButton.addEventListener("click", (event) => {
    event.stopPropagation();
    questPanel.classList.add("collapsed");
  });

  questPanel.addEventListener("click", () => {
    if (questPanel.classList.contains("collapsed")) {
      questPanel.classList.remove("collapsed");
    }
  });
}

// On small screens the portfolio buttons fold into one button at the bottom left. See .panel-toggles in hud.css.
function setPanelMenu(open) {
  document.querySelector(".panel-toggles").classList.toggle("open", open);
  document
    .querySelector(".menu-toggle")
    .setAttribute("aria-expanded", String(open));
}

function initPanelMenu() {
  const menu = document.querySelector(".panel-toggles");
  menu.addEventListener("click", (event) => {
    const button = event.target.closest(".panel-toggle-btn");
    if (!button) return;
    setPanelMenu(
      button.matches(".menu-toggle") && !menu.classList.contains("open"),
    );
  });
}

function initGameControls() {
  document
    .querySelector(".game-controls")
    .addEventListener("contextmenu", (event) => event.preventDefault());
  document.querySelectorAll(".walk-btn").forEach((button) => {
    const direction = button.dataset.direction;

    const press = (event) => {
      event.preventDefault();
      button.classList.add("active");
      window.portfolioOverworldControls?.press(direction);
    };

    const release = (event) => {
      event.preventDefault();
      button.classList.remove("active");
      window.portfolioOverworldControls?.release(direction);
    };

    button.addEventListener("pointerdown", press);
    // A long touch would otherwise start selecting text on iPhones.
    button.addEventListener("touchstart", (event) => event.preventDefault(), {
      passive: false,
    });
    button.addEventListener("pointerup", release);
    button.addEventListener("pointerleave", release);
    button.addEventListener("pointercancel", release);
  });
}
