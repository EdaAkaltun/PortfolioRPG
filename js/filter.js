(() => {
  const dialog = document.querySelector("#filter-settings");
  const opener = document.querySelector("#filter-open");
  const toggle = document.querySelector("#filter-enabled");
  const controls = [...dialog.querySelectorAll("input[type=range]")];
  const defaults = Object.fromEntries(
    controls.map((input) => [input.name, Number(input.defaultValue)]),
  );
  const storageKey = "portfolioTownCustomFilter";
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem(storageKey));
  } catch {
    saved = null;
  }

  toggle.checked = saved?.enabled === true;
  for (const input of controls) {
    const stored = saved?.values?.[input.name];
    input.value = Number.isFinite(stored)
      ? Math.max(Number(input.min), Math.min(Number(input.max), stored))
      : defaults[input.name];
  }

  function apply(save = true) {
    const values = Object.fromEntries(
      controls.map((input) => [input.name, Number(input.value)]),
    );
    for (const input of controls) {
      dialog.querySelector(`output[for="${input.id}"]`).textContent =
        input.value + (input.name === "hue" ? "°" : "%");
    }
    const style = toggle.checked
      ? `brightness(${values.brightness}%) contrast(${values.contrast}%) saturate(${
          values.saturation
        }%) sepia(${values.warmth}%) hue-rotate(${values.hue}deg)`
      : "none";
    document.documentElement.style.setProperty("--town-art-filter", style);
    opener.classList.toggle("filter-active", toggle.checked);
    if (save) {
      try {
        localStorage.setItem(
          storageKey,
          JSON.stringify({ enabled: toggle.checked, values }),
        );
      } catch {
        /* The preview still works without storage. */
      }
    }
  }

  opener.addEventListener("click", () => {
    if (dialog.open) dialog.close();
    else dialog.show();
    opener.setAttribute("aria-expanded", String(dialog.open));
  });
  dialog.addEventListener("close", () =>
    opener.setAttribute("aria-expanded", "false"),
  );
  dialog.addEventListener("input", (event) => {
    if (event.target !== toggle && event.target.type !== "range") return;
    if (event.target.type === "range") toggle.checked = true;
    apply();
  });
  dialog.querySelector("#filter-reset").addEventListener("click", () => {
    for (const input of controls) input.value = defaults[input.name];
    toggle.checked = false;
    apply();
  });
  apply(false);
})();
