const loadTownPortfolio = (() => {
  let dataRequest;
  let portfolio;
  return () => {
    dataRequest ??= new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "portfolio/content.js";
      script.onload = resolve;
      script.onerror = () => {
        script.remove();
        reject(new Error("Could not load the portfolio data."));
      };
      document.head.append(script);
    }).catch((error) => {
      dataRequest = undefined;
      throw error;
    });
    return dataRequest.then(() => (portfolio ??= createTownPortfolio()));
  };
})();

function showPortfolioContent(container, render) {
  const status = document.createElement("div");
  status.className = "portfolio-loading";
  status.setAttribute("role", "status");
  container.append(status);

  function request() {
    status.textContent = "Loading portfolio…";
    loadTownPortfolio().then(
      (portfolio) => {
        if (!status.isConnected) return;
        status.remove();
        render(portfolio);
      },
      () => {
        if (!status.isConnected) return;
        status.textContent = "The portfolio couldn’t load.";
        const retry = document.createElement("button");
        retry.type = "button";
        retry.className = "town-link";
        retry.textContent = "Try again";
        retry.addEventListener("click", request);
        status.append(" ", retry);
      },
    );
  }

  request();
}

function createTownPortfolio() {
  const english = (value) => (Array.isArray(value) ? value[0] : (value ?? ""));
  const escape = (value) =>
    String(english(value)).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  const portfolio = "portfolio/";
  const external = (path) => /^https?:\/\//i.test(path);
  function paragraph(text) {
    const parts = String(english(text)).split(
      /<a href="(https?:\/\/[^"]+)">([^<]+)<\/a>/gi,
    );
    let markup = escape(parts[0]);
    for (let i = 1; i < parts.length; i += 3) {
      markup += `<a class="portfolio-inline-link" href="${escape(
        parts[i],
      )}" target="_blank" rel="noopener noreferrer">${escape(parts[i + 1])}</a>${escape(parts[i + 2])}`;
    }
    return `<p>${markup}</p>`;
  }
  const image = (path, className, alt = "") =>
    `<img class="${className}" src="${
      portfolio
    }${escape(path)}" alt="${escape(alt)}" loading="lazy">`;
  const resource = (name, path) => {
    if (external(path)) {
      return `<a class="portfolio-resource portfolio-link" href="${escape(
        path,
      )}" target="_blank" rel="noopener noreferrer">${escape(
        name,
      )}<span aria-hidden="true">↗</span></a>`;
    }
    const content = `<template><iframe class="portfolio-pdf" src="${portfolio}${escape(
      path,
    )}" title="${escape(name)}"></iframe></template><a class="town-link" href="${
      portfolio
    }${escape(path)}" download>Download PDF</a>`;
    return `<details class="portfolio-resource"><summary>${escape(name)}</summary>${content}</details>`;
  };
  const sections = {};
  const panelMarkup = {};
  const fill = (panelName, markup) => {
    panelMarkup[panelName] = markup;
  };
  function single(panelName, markup) {
    sections[panelName] = markup;
    fill(panelName, `<div class="portfolio-body">${markup}</div>`);
  }
  function tabs(panelName, groups, className) {
    for (const [id, , markup] of groups)
      sections[`${panelName}/${id}`] = markup;
    fill(
      panelName,
      `<div class="tabs">${groups
        .map(
          ([id, name], index) =>
            `<button type="button" data-tab="${id}" aria-pressed="${
              index === 0
            }" class="${index ? "" : "active"}">${escape(name)}</button>`,
        )
        .join("")}</div><div class="town-content portfolio-body">${groups
        .map(
          ([id, , markup], index) =>
            `<section class="${className}${
              index ? "" : " active"
            }" data-category="${id}">${markup}</section>`,
        )
        .join("")}</div>`,
    );
  }

  const entry = (item) =>
    `<article class="town-entry timeline-entry">${
      item.logo ? image(`assets/shared/logos/${item.logo}`, "town-logo") : ""
    }<div><h3>${escape(item.title)}</h3><p class="entry-meta"><strong>${escape(
      item.org,
    )}</strong><span>${escape(item.period)}</span></p>${
      item.description ? paragraph(item.description) : ""
    }</div></article>`;
  const badges = (items) =>
    `<div class="town-skill-row">${items
      .map(
        ([name, icon, level]) =>
          `<div class="town-skill-node">${image(
            `assets/skills/${icon}`,
            "",
          )}<strong>${escape(name)}</strong>${
            level ? `<small>${escape(level)}</small>` : ""
          }</div>`,
      )
      .join("")}</div>`;
  const badgeGroups = (groups) =>
    groups
      .map(
        (group) =>
          `<section class="town-skill-group"><h3>${escape(group.title)}</h3>${badges(
            group.items,
          )}</section>`,
      )
      .join("");
  const documentLabels = {
    report: "Report",
    poster: "Poster",
    physics: "Building physics report",
    structure: "Structural report",
    video: "Video reference",
    read: "Thesis repository",
    thesisCode: "Project-T code",
    article: "TU Delft article",
    reference: "Project website",
    github: "Code on GitHub",
    salamSite: "Salam website",
    playStore: "Google Play",
    appStore: "App Store",
    windowsStore: "Microsoft Store",
    oldSite: "First website (2022)",
    oldCode: "First website source code",
    rpgPlay: "Play the RPG",
    rpg: "RPG source code",
    flickr: "All designs on Flickr",
  };
  const factLabels = {
    course: "Course",
    date: "Date",
    supervisors: "Supervisors",
    team: "Team",
    size: "Size",
    role: "Role",
    result: "Result",
    software: "Software",
    platforms: "Platforms",
  };
  const figure = ([file, caption]) =>
    `<figure>${image(
      file,
      "",
      caption,
    )}<figcaption>${escape(caption)}</figcaption></figure>`;
  function caseStudy(item) {
    if (!item.facts?.length && !item.sections?.length) return "";
    const facts = (item.facts ?? [])
      .map(
        ([name, value]) =>
          `<div><dt>${escape(
            factLabels[name] ?? name,
          )}</dt><dd>${escape(value)}</dd></div>`,
      )
      .join("");
    const sections = (item.sections ?? [])
      .map(
        (section) =>
          `<section><h4>${escape(section.title)}</h4>${(section.text ?? [])
            .map(paragraph)
            .join("")}${
            section.images?.length
              ? `<div class="portfolio-gallery">${section.images.map(figure).join("")}</div>`
              : ""
          }</section>`,
      )
      .join("");
    return `<details class="portfolio-resource case-study-disclosure"><summary>Read case study</summary><template><div class="portfolio-case-study">${
      facts ? `<dl>${facts}</dl>` : ""
    }${sections}</div></template></details>`;
  }

  function project(item) {
    const title = english(item.title);
    const pictures = [
      ...(item.image ? [image(item.image, "town-cover", title)] : []),
      ...(item.gallery ?? []).map((file, index) =>
        image(file, "", `${title} — image ${index + 1}`),
      ),
    ];
    const gallery = pictures.length
      ? `<details class="portfolio-resource"><summary>${
          item.gallery ? "Image gallery" : "Full-size image"
        }</summary><template><div class="portfolio-gallery">${pictures.join(
          "",
        )}</div></template></details>`
      : "";
    const hasExternalReference =
      item.route &&
      external(item.route) &&
      item.route !== "https://edaakaltun.github.io/Portfolio/";
    const cover = item.image ? image(item.image, "project-cover") : "";
    const header = `<div class="project-intro${cover ? " has-cover" : ""}">${
      cover
    }<div>${item.icon ? image(item.icon, "project-icon") : ""}${
      item.tag ? `<small class="project-tag">${escape(item.tag)}</small>` : ""
    }<h3>${escape(title)}</h3>${
      item.description ? paragraph(item.description) : ""
    }</div></div>`;
    const resources =
      caseStudy(item) +
      gallery +
      (item.links ?? [])
        .map(([name, path]) =>
          resource(documentLabels[name] ?? "Project document", path),
        )
        .join("") +
      (hasExternalReference ? resource("Project reference", item.route) : "");
    return `<article class="town-entry project-record" data-project-route="${escape(item.route)}">${
      header
    }${resources ? `<div class="project-resources">${resources}</div>` : ""}</article>`;
  }

  const thesisProject = projects.find(
    (item) => item.route === "projects_thesis.html",
  );
  const thesisCard = thesisProject ? project(thesisProject) : "";
  // Every exhibit in the Projects gallery shows one project: projects_thesis.html becomes "projects/thesis".
  const projectKeys = { stuctural: "structural" };
  for (const item of [...projects, ...personalProjects]) {
    const page = item.route?.match(/^projects_(\w+)\.html$/)?.[1];
    if (page) sections[`projects/${projectKeys[page] ?? page}`] = project(item);
  }
  const facts =
    '<ul class="portfolio-facts"><li><strong>40+</strong> projects supported</li>' +
    "<li><strong>30+</strong> municipal cost estimates</li><li><strong>MSc</strong> Building Technology</li></ul>";
  const workCategories = {
    aviation: "Aviation",
    health: "Healthcare",
    research: "Research",
    housing: "Housing and office",
    public: "Public sector",
    leisure: "Hotels, culture & heritage",
    automation: "BIM & Automation",
    other: "Other",
  };
  const internship = (item) => /\bintern\b/i.test(english(item.title));
  const sectors = Object.entries(workCategories)
    .map(([id, name]) => [
      id,
      name,
      workProjects.filter((item) => item.category === id),
    ])
    .filter(([, , items]) => items.length);
  const professionalList = (items) =>
    `<ul class="professional-list">${items
      .map(
        (item) =>
          `<li class="professional-block"><div><h4>${escape(item.title)}</h4><p>${escape(
            item.type,
          )}</p></div>${
            item.reference ? resource("Project reference", item.reference) : ""
          }</li>`,
      )
      .join("")}</ul>`;
  for (const [id, , items] of sectors)
    sections[`projects/work/${id}`] = professionalList(items);
  const projectGroups =
    `<div class="portfolio-work"><div class="work-toolbar">` +
    `<label class="work-search">Search projects <input type="search" data-work-search placeholder="Project or building type"></label>` +
    `<label>Sector <select data-work-sector><option value="">All sectors</option>${sectors
      .map(([id, name]) => `<option value="${id}">${escape(name)}</option>`)
      .join(
        "",
      )}</select></label></div><p class="work-count" aria-live="polite">${workProjects.length} projects</p>${sectors
      .map(
        ([id, name, items]) =>
          `<section class="portfolio-project-group" data-sector="${id}"><h3>${escape(
            name,
          )}</h3>${professionalList(items)}</section>`,
      )
      .join("")}</div>`;

  const character = document.querySelector(".character-info");
  character.querySelector("h2").textContent = profile.name;
  const roles = character.querySelectorAll("p");
  roles[0].textContent = english(profile.role);
  roles[1].textContent = experience[0].org;
  single(
    "about",
    `<div class="portfolio-prose">${paragraph(profile.bio)}${facts}</div>`,
  );
  single(
    "summary",
    `<div class="portfolio-prose">${paragraph(profile.intro)}</div>`,
  );
  single(
    "education",
    `<div class="portfolio-timeline">${education.map(entry).join("")}</div>${thesisCard}`,
  );
  sections["education/thesis"] = thesisCard;
  for (const school of ["maerlant", "hhs", "tudelft", "thatopen"]) {
    sections[`education/${school}`] =
      `<div class="portfolio-timeline">${education
        .filter((item) => item.logo?.startsWith(`${school}.`))
        .map(entry)
        .join("")}</div>`;
  }
  single(
    "stats",
    paragraph("Based in the Netherlands and Kuwait.") +
      [
        ["LinkedIn", profile.linkedin],
        ["GitHub", profile.github],
        ["Behance", profile.behance],
        ["Flickr", profile.flickr],
      ]
        .map(([name, url]) => resource(name, url))
        .join(""),
  );

  tabs(
    "experience",
    [
      [
        "work",
        "Work",
        facts +
          paragraph(
            "At IGG Bouweconomie, I work on cost plans, estimates and quantity take-offs for housing, healthcare, aviation, research and mixed-use development.",
          ) +
          paragraph(
            "Selected work includes KLM Hangar 10 and catering facilities, Rabobank Matserterrein, Slingeland Hospital, Arnhem City Hall and QuTech.",
          ) +
          experience
            .filter((item) => !internship(item))
            .map(entry)
            .join(""),
      ],
      [
        "internship",
        "Internship",
        experience.filter(internship).map(entry).join(""),
      ],
      ["volunteering", "Volunteering", volunteering.map(entry).join("")],
    ],
    "experience-category",
  );
  tabs(
    "skills",
    [
      ["languages", "Languages", badges(spokenLanguages)],
      ["software", "Software", badgeGroups(skills.slice(3))],
      ["expertise", "Expertise", badgeGroups(skills.slice(0, 3))],
      ["certifications", "Certifications", badges(certifications)],
    ],
    "skill-category",
  );
  [
    "cost",
    "bim",
    "performance",
    "programming",
    "development",
    "ai",
    "creative",
  ].forEach((key, index) => {
    sections[`skills/${key}`] = badgeGroups(skills.slice(index, index + 1));
  });
  tabs(
    "projects",
    [
      ["work", "Professional", projectGroups],
      ["academic", "Academic", projects.map(project).join("")],
      ["personal", "Personal", personalProjects.map(project).join("")],
    ],
    "projects-category",
  );

  return { sections, panelMarkup };
}

(() => {
  function filterProjects(event) {
    if (!event.target.matches("[data-work-sector], [data-work-search]")) return;
    const archive = event.target.closest(".portfolio-work");
    const selected = archive.querySelector("[data-work-sector]").value;
    const query = archive
      .querySelector("[data-work-search]")
      .value.trim()
      .toLowerCase();
    let total = 0;
    for (const sector of archive.querySelectorAll("[data-sector]")) {
      let visible = 0;
      const inSector = !selected || sector.dataset.sector === selected;
      for (const project of sector.querySelectorAll(".professional-block")) {
        project.hidden =
          !inSector ||
          !project.firstElementChild.textContent.toLowerCase().includes(query);
        if (!project.hidden) visible++;
      }
      sector.hidden = visible === 0;
      total += visible;
    }
    archive.querySelector(".work-count").textContent = total
      ? total + (total === 1 ? " project" : " projects")
      : "No matching projects.";
  }
  document.addEventListener("input", filterProjects);
  document.addEventListener("change", (event) => {
    if (event.target.matches("[data-work-sector]")) filterProjects(event);
  });
  document.addEventListener(
    "toggle",
    (event) => {
      const detail = event.target;
      if (!detail.open || !detail.matches("details.portfolio-resource")) return;
      const preview = detail.querySelector("template");
      if (preview) preview.replaceWith(preview.content.cloneNode(true));
    },
    true,
  );
})();
