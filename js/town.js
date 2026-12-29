(() => {
  const get = (id) => document.getElementById(id);
  const canvas = get("street-canvas");
  const context = canvas.getContext("2d");
  const minimap = get("minimap-canvas");
  const mini = minimap.getContext("2d");
  const world = get("world-map");
  const filter = get("filter-settings");
  const worldCanvas = get("world-canvas");
  const status = get("town-status");
  const loadingProgress = get("loading-progress");
  const size = 16;
  const walkRate = 168;
  const scenePath = "scenes/";
  const { street, stops, rooms, landmarks } = portfolioScenes;
  const characterPath = "characters/";
  const {
    family,
    friends,
    roomProps,
    colleagues,
    spareColleague,
    officeTalk,
    quests,
    roomThoughts,
    landmarkThoughts,
    directions,
    statues,
    arrivalScenes: lines,
    flightScenes,
    flightReturn,
  } = portfolioStory;
  const guides = portfolioStory.guides.map((guide) => ({
    ...guide,
    spots: guide.spots.map((spot) => {
      const [x, y] = street.guidePositions?.[spot.marker] ?? [spot.x, spot.y];
      return { ...spot, x, y };
    }),
  }));
  // Everyone with a fixed place inside a building.
  const residents = [
    ...family.map((person) => ({ ...person, room: "about" })),
    ...friends,
  ];
  const destinations = [landmarks[0], ...stops, ...landmarks.slice(1)];
  const scenicViews = {
    station: { radius: 11, width: 700, height: 560, shiftX: 0, shiftY: -165 },
    forest: { radius: 9, width: 440, height: 400, shiftX: -90, shiftY: 20 },
    beach: { radius: 10, width: 560, height: 420, shiftX: 60, shiftY: 0 },
    "kuwait-towers": {
      radius: 10,
      width: 500,
      height: 540,
      shiftX: 0,
      shiftY: -190,
    },
    harbor: { radius: 11, width: 620, height: 420, shiftX: 0, shiftY: 100 },
    pier: { radius: 18, width: 900, height: 480, shiftX: 300, shiftY: -30 },
    waterpark: { radius: 9, width: 500, height: 440, shiftX: 130, shiftY: 0 },
    airport: { radius: 13, width: 800, height: 480, shiftX: 40, shiftY: -150 },
    lighthouse: { radius: 9, width: 440, height: 460, shiftX: 0, shiftY: -110 },
    windmill: {
      radius: 12,
      width: 800,
      height: 560,
      shiftX: -110,
      shiftY: -70,
    },
    court: { radius: 9, width: 400, height: 440, shiftX: 0, shiftY: -130 },
    about: { radius: 10, width: 560, height: 400, shiftX: -40, shiftY: -100 },
    projects: { radius: 10, width: 440, height: 480, shiftX: 0, shiftY: -150 },
    skills: { radius: 10, width: 500, height: 460, shiftX: -90, shiftY: -130 },
    education: {
      radius: 14,
      width: 1000,
      height: 620,
      shiftX: 0,
      shiftY: -120,
    },
    experience: {
      radius: 10,
      width: 460,
      height: 440,
      shiftX: -20,
      shiftY: -120,
    },
  };
  const talk = get("town-talk");
  const intro = get("town-intro");
  const thought = get("town-thought");
  const exhibitDialog = get("town-exhibit");
  let prepareWorldMap;
  const logoLayer = get("room-logos");
  let logoRoom;
  const displayPins = Object.values(rooms).flatMap((room) =>
    room.displays.map((display) => {
      const pin = document.createElement("span");
      pin.className = "town-pin display-pin";
      pin.hidden = true;
      get("town-pins").append(pin);
      return { display, pin };
    }),
  );
  const startGuide = get("start-guide");
  const avatars = Object.fromEntries(
    [
      "Noor",
      "Karim",
      "Sophie",
      "Amara",
      "Lars",
      "Mei",
      "Hassan",
      "Emma",
      "Kofi",
      "Samira",
      "Thomas",
      "Priya",
      "Salim",
      "Mateo",
      "Rosa",
      "Yusuf",
      "Amelia",
      "Adam",
      "Alex",
      "Bob",
      "Scout 1",
      "Scout 2",
      "Scout 3",
      "Scout 4",
      "Courier 1",
      "Courier 2",
      "Gino",
      "Isabel",
    ].map((name) => {
      const file = `${name.replace(" ", "")}.png`;
      return [file, [name, characterPath + file]];
    }),
  );
  const hero = {
    x: street.spawn[0] * size,
    y: street.spawn[1] * size,
    direction: "down",
    remaining: 0,
  };
  const vectors = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const keys = {
    ArrowUp: "up",
    KeyW: "up",
    ArrowDown: "down",
    KeyS: "down",
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
  };
  const held = new Map();
  const speedKeys = new Set();
  const readPreference = (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  };
  const savePreference = (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      /* The game still works without storage. */
    }
  };
  const questStorageKey = "portfolioTownQuests";
  const questSteps = Object.assign(
    {},
    ...Object.values(quests).map((quest) => quest.steps),
  );
  let savedQuests;
  try {
    savedQuests = JSON.parse(readPreference(questStorageKey));
  } catch {
    savedQuests = null;
  }
  // Progress from before the story quests was saved per kind of step.
  const savedList = (name) =>
    Array.isArray(savedQuests?.[name]) ? savedQuests[name] : [];
  const visited = new Set(
    savedList("buildings").filter((id) => stops.some((stop) => stop.id === id)),
  );
  const stepsDone = new Set(
    [
      ...savedList("steps"),
      ...savedList("guides"),
      ...savedList("experience"),
      ...[...visited].map((id) => (id === "experience" ? "IGG" : id)),
    ].filter((step) => Object.hasOwn(questSteps, step)),
  );
  // The secret quest is not part of the main story, so nothing in the game points to it.
  const storySteps = Object.values(quests).flatMap(({ secret, steps }) =>
    secret ? [] : Object.keys(steps),
  );
  let justLeft;
  const allDone = (steps = []) => steps.every((step) => stepsDone.has(step));
  const storyComplete = () => allDone(storySteps);
  // The next step is somewhere else than the building Eda just walked out of, unless nothing else is left.
  function nextStep() {
    const open = storySteps.filter(
      (step) => !stepsDone.has(step) && allDone(questSteps[step].after),
    );
    return (
      open.find(
        (step) =>
          questSteps[step].outdoors || questSteps[step].place !== justLeft,
      ) ?? open[0]
    );
  }
  function renderQuests() {
    let completed = 0;
    let total = 0;
    const next = nextStep();
    for (const [id, quest] of Object.entries(quests)) {
      const { steps, secret } = quest;
      const names = Object.keys(steps);
      const count = names.filter((step) => stepsDone.has(step)).length;
      const done = count === names.length;
      const entry = get(`quest-${id}`);
      entry.hidden = Boolean(secret) && !storyComplete();
      if (entry.hidden) continue;
      total++;
      entry.classList.toggle("complete", done);
      entry.classList.toggle("current", secret ? !done : names.includes(next));
      entry.querySelector("span").textContent = done
        ? quest.done
        : (quest.hint ??
          steps[names.find((step) => !stepsDone.has(step))].hint);
      entry.querySelector("progress").max = names.length;
      entry.querySelector("progress").value = count;
      entry.querySelector(".quest-count").textContent =
        `${done ? "✓ " : ""}${count}/${names.length}`;
      if (done) completed++;
    }
    get("quest-total").textContent = `${completed}/${total}`;
    requestAnimationFrame(() => {
      const list = document.querySelector(".quest-box");
      const current = list.querySelector(".current");
      if (current) list.scrollTop = current.offsetTop - list.offsetTop;
    });
  }
  function saveQuests() {
    placeGuides();
    savePreference(
      questStorageKey,
      JSON.stringify({ steps: [...stepsDone], buildings: [...visited] }),
    );
    renderQuests();
  }
  function recordStep(step) {
    if (!Object.hasOwn(questSteps, step) || stepsDone.has(step)) return;
    stepsDone.add(step);
    saveQuests();
  }
  renderQuests();

  function dismissStartGuide() {
    startGuide.hidden = true;
    savePreference("portfolioTownStartGuide", "seen");
  }
  get("start-guide-dismiss").addEventListener("click", dismissStartGuide);
  function suggestNext() {
    const next = nextStep();
    say(
      next
        ? questSteps[next].thought
        : "I remember who I am. Time for a walk along the pier.",
    );
  }
  function directionFrom(name) {
    const { own, tip, ...others } = directions[name];
    if (own.some((step) => !stepsDone.has(step))) return tip;
    const next = ["projects", "skills"].find(
      (id) => others[id] && !visited.has(id),
    );
    if (next) return others[next];
    if (!stepsDone.has("about"))
      return "Have you been home yet? Go to About, in the red-brick houses by the Keukenhof ponds.";
    return "You’ve seen the big ones already. Take a walk out on the pier, or go and see the flowers at the Keukenhof.";
  }
  // A reply gets an answer, or starts something when the answer is a function. “next” is the reply after that.
  let reply;
  function offerReply(chat) {
    reply = chat;
    get("chat-reply").hidden = !chat;
    get("chat-reply").textContent = chat?.question ?? "";
  }
  function showGuide(name, message, chat) {
    offerReply(chat);
    get("guide-name").textContent = name;
    get("guide-message").textContent = message;
    get("explore-reply").hidden = false;
    resetKeys();
    talk.showModal();
  }
  // Eda's phone sits in the corner. It never closes: without its message open, it is a small icon (see hud.css).
  const phoneIcon = get("phone-icon");
  let thoughtTimeout;
  let phoneMinimized = false;
  function openPhone(duration) {
    clearTimeout(thoughtTimeout);
    thought.hidden = false;
    thoughtTimeout = setTimeout(() => {
      thought.hidden = true;
    }, duration);
  }
  function keepOnPhone(app, name, message) {
    get("thought-app").textContent = app;
    get("thought-name").textContent = name;
    get("thought-line").textContent = message;
    phoneIcon.hidden = false;
  }
  function markUnread(unread) {
    phoneIcon.classList.toggle("unread", unread);
    phoneIcon.setAttribute(
      "aria-label",
      unread ? "Open phone, new message" : "Open phone",
    );
  }
  // After the player minimizes the phone, new messages wait behind a dot on the icon.
  function say(line) {
    keepOnPhone("Notes", "Eda", line);
    if (phoneMinimized) markUnread(true);
    else openPhone(6500);
  }
  get("thought-close").addEventListener("click", () => {
    phoneMinimized = true;
    clearTimeout(thoughtTimeout);
    thought.hidden = true;
    canvas.focus({ preventScroll: true });
  });
  phoneIcon.addEventListener("click", () => {
    phoneMinimized = false;
    markUnread(false);
    openPhone(20000);
    canvas.focus({ preventScroll: true });
  });

  const key = (x, y) => `${x},${y}`;
  const entrances = new Map(
    stops.flatMap((stop) =>
      Array.from({ length: stop.width }, (_, step) => [
        key(stop.x + step, stop.y),
        stop,
      ]),
    ),
  );
  const guideCells = new Set();
  // Promenade decorations are runtime sprites. The Tiled background stays intact.
  for (const statue of statues) guideCells.add(key(statue.x, statue.y));
  const nearbyStatue = () =>
    statues.find(
      (item) =>
        Math.hypot(hero.x / size - item.x, hero.y / size - item.y) <= 1.5,
    );
  const baitShop = landmarks.find((place) => place.id === "fishing");
  const guideName = ({ name, stranger }) =>
    stranger && !stepsDone.has(name) ? stranger.name : name;
  // People arrive as soon as the story needs them, but only move on while they are out of sight.
  const currentSpot = (guide) =>
    guide.spots.findLast(
      ({ after, afterStory }) =>
        allDone(after) && (!afterStory || storyComplete()),
    );
  function placeGuides(sceneChanged = false) {
    const inSight = (spot) => !room && distanceTo(spot) < 45;
    for (const guide of guides) {
      if (sceneChanged) guide.walk = undefined;
      const spot = currentSpot(guide);
      if (spot === guide.spot) continue;
      if (!sceneChanged && guide.spot && (inSight(guide.spot) || inSight(spot)))
        continue;
      guide.spot = spot;
    }
  }
  // After a talk, someone whose next spot has a path walks there.
  function walkToNextSpot(guide) {
    const from = guide.spot;
    const spot = currentSpot(guide);
    if (spot === from || !spot.path) return;
    guide.spot = spot;
    if (animationsEnabled)
      guide.walk = { points: [[from.x, from.y], ...spot.path] };
  }
  // Where a walking guide is now, in tiles. Clears the walk at the end of the path.
  function walkPosition(guide, time) {
    const { walk } = guide;
    walk.started ??= time;
    let left = ((time - walk.started) / 1000) * 5;
    for (let i = 1; i < walk.points.length; i++) {
      const [fromX, fromY] = walk.points[i - 1];
      const [toX, toY] = walk.points[i];
      const length = Math.abs(toX - fromX) + Math.abs(toY - fromY);
      if (left < length) {
        const dx = Math.sign(toX - fromX);
        const dy = Math.sign(toY - fromY);
        const column = dx > 0 ? 0 : dy < 0 ? 1 : dx < 0 ? 2 : 3;
        return { x: fromX + dx * left, y: fromY + dy * left, column };
      }
      left -= length;
    }
    guide.walk = undefined;
  }
  const guidePins = guides.map((guide) => {
    const pin = document.createElement("span");
    pin.className = "town-pin guide-pin";
    pin.textContent = guideName(guide);
    get("town-pins").append(pin);
    return pin;
  });
  const addNamePin = (person) => {
    const pin = document.createElement("span");
    pin.className = "town-pin guide-pin";
    pin.textContent = person.name;
    pin.hidden = true;
    get("town-pins").append(pin);
    return pin;
  };
  const residentPins = residents.map(addNamePin);
  const office = portfolioOffice({ colleagues, room: rooms.experience });
  const officePins = office.people.map(addNamePin);
  const occupied = (id, x, y) =>
    id
      ? [...residents, ...roomProps].some(
          (item) => item.room === id && item.x === x && item.y === y,
        )
      : guideCells.has(key(x, y)) ||
        guides.some(
          ({ spot }) =>
            (spot?.x === x && spot.y === y) ||
            spot?.blocks?.some(([left, top]) => left === x && top === y),
        );
  let room = null;
  let roomLoading = false;
  let roomRequest = 0;
  const roomImages = new Map();
  const roomFronts = new Map();
  const roomLoads = new Map();
  placeGuides(true);
  let ready = false;
  let selectedAvatar;
  const arrivalKey = "portfolioTownArrival";
  const positionKey = "portfolioTownPosition";
  const messageKey = "portfolioTownOmarText";
  const endingKey = "portfolioTownEnding";
  let restarting = false;
  function savePosition() {
    if (restarting || sceneIndex !== lines.length) return;
    const [dx, dy] = vectors[hero.direction];
    const moved = hero.remaining ? size - hero.remaining : 0;
    const x = (hero.x - dx * moved) / size;
    const y = (hero.y - dy * moved) / size;
    savePreference(
      positionKey,
      JSON.stringify({
        roomId: room?.id ?? null,
        x,
        y,
        direction: hero.direction,
      }),
    );
  }
  window.addEventListener("pagehide", savePosition);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) savePosition();
  });
  async function restorePosition() {
    let saved;
    try {
      saved = JSON.parse(readPreference(positionKey));
    } catch {
      return;
    }
    if (!saved) return;
    const { roomId, x, y, direction } = saved;
    const stop = stops.find((item) => item.id === roomId);
    if (
      (roomId !== null && !stop) ||
      !Number.isInteger(x) ||
      !Number.isInteger(y) ||
      !Object.hasOwn(vectors, direction) ||
      occupied(roomId, x, y)
    )
      return;
    const scene = stop ? rooms[roomId] : street;
    if (scene.cells[y]?.[x] !== "." || (!stop && entrances.has(key(x, y))))
      return;
    if (stop) {
      try {
        await fetchRoom(stop);
      } catch {
        outside(stop);
        return;
      }
      room = stop;
    }
    setPosition(x, y, direction);
  }
  function restartGame() {
    restarting = true;
    try {
      for (const name of [
        arrivalKey,
        positionKey,
        questStorageKey,
        messageKey,
        endingKey,
        "portfolioTownStartGuide",
      ])
        localStorage.removeItem(name);
    } catch {
      /* No saved game when storage is disabled. */
    }
    location.reload();
  }
  get("restart-game").addEventListener("click", () => {
    if (
      confirm(
        "Start again? This clears your character, location and quest progress. Display settings will stay the same.",
      )
    )
      restartGame();
  });
  const nextLine = get("story-next");
  let traveler;
  let sceneIndex = -1;
  function showScene(index, returning = false) {
    sceneIndex = index;
    savePreference(arrivalKey, JSON.stringify({ traveler, index }));
    get("traveler-choice").hidden = true;
    get("passport-cover").hidden = index !== 3;
    get("passport").hidden = index !== 4;
    get("arrival-phone").hidden = index !== 6;
    if (index === lines.length) {
      get("town-game").classList.remove("arriving");
      startGuide.hidden =
        !returning || readPreference("portfolioTownStartGuide") === "seen";
      intro.close();
      canvas.focus({ preventScroll: true });
      if (!returning) {
        say(
          "I’ll find Lena outside TU Delft Architecture. It’s marked Education on the World Map.",
        );
        setTimeout(() => {
          if (readPreference("portfolioTownStartGuide") !== "seen")
            startGuide.hidden = false;
        }, 6600);
      }
      return;
    }
    intro.dataset.stage = [3, 4, 6].includes(index) ? "item" : "arrival";
    const [title, copy, action] = lines[index];
    get("story-title").textContent = title;
    get("story-copy").textContent = copy;
    nextLine.textContent = action;
    nextLine.focus({ preventScroll: true });
  }
  // The secret ending uses the opening's dialog, with js/flight.js painting behind it.
  let flight;
  async function startFlight() {
    resetKeys();
    intro.dataset.stage = "arrival";
    get("story-box").hidden = true;
    intro.showModal();
    let plane;
    try {
      plane = await loadImage(`${scenePath}plane.png`);
    } catch {
      intro.close();
      say("The engine won’t start. I should ask Frank to try again.");
      return;
    }
    get("town-game").classList.add("arriving");
    flight = { plane };
    showFlight(0);
  }
  function showFlight(stage) {
    if (stage === flightScenes.length) {
      flight = undefined;
      camera = undefined;
      get("story-again").hidden = true;
      get("town-game").classList.remove("arriving");
      intro.close();
      placeGuides(true);
      canvas.focus({ preventScroll: true });
      say(flightReturn);
      return;
    }
    flight.stage = stage;
    flight.started = undefined;
    get("story-box").hidden = true;
    // The words wait until the plane has done its part.
    setTimeout(
      () => {
        if (stage === flightScenes.length - 1) {
          intro.dataset.stage = "end";
          recordStep("permit");
        }
        showFlightWords(flightScenes[stage]);
      },
      animationsEnabled ? portfolioFlight.durations[stage] : 0,
    );
  }
  function showFlightWords([title, copy, action, again = "Restart game"]) {
    get("story-title").textContent = title;
    nextLine.textContent = action;
    get("story-again").textContent = again;
    get("story-again").hidden = intro.dataset.stage !== "end";
    get("story-box").hidden = false;
    get("story-copy").textContent = copy;
    nextLine.focus({ preventScroll: true });
  }
  // Restarting asks once more, because it clears all progress.
  get("story-again").addEventListener("click", () => {
    if (flight.asking) {
      restartGame();
      return;
    }
    flight.asking = true;
    showFlightWords([
      "Restart?",
      "This clears your quest progress",
      "No, go back",
      "Yes, restart",
    ]);
  });
  async function chooseTraveler(id) {
    traveler = id;
    nextLine.disabled = true;
    const [name, url] = avatars[id];
    for (const button of get("travelers").children) {
      button.setAttribute("aria-pressed", String(button.dataset.sprite === id));
    }
    try {
      const image = await loadImage(url);
      if (traveler !== id) return;
      selectedAvatar = image;
      document.documentElement.style.setProperty(
        "--character-sprite",
        `url("${image.src}")`,
      );
      get("story-title").textContent = name;
      nextLine.disabled = false;
      return true;
    } catch {
      if (traveler === id)
        get("story-title").textContent =
          "Couldn’t load this character. Try again.";
      return false;
    }
  }
  async function beginArrival() {
    let saved;
    try {
      saved = JSON.parse(readPreference(arrivalKey));
    } catch {
      saved = null;
    }
    // A save with a character that has left the game continues with the first one.
    if (saved?.traveler && !Object.hasOwn(avatars, saved.traveler))
      saved.traveler = Object.keys(avatars)[0];
    intro.showModal();
    if (
      saved &&
      Object.hasOwn(avatars, saved.traveler) &&
      Number.isInteger(saved.index) &&
      saved.index >= 0 &&
      saved.index <= lines.length
    ) {
      get("traveler-choice").hidden = true;
      get("story-title").textContent = "Returning to Schiphol…";
      if (await chooseTraveler(saved.traveler)) {
        if (saved.index === lines.length) await restorePosition();
        showScene(saved.index, true);
        if (saved.index === lines.length) {
          if (readPreference(messageKey) === "pending") showOmarText();
          else if (!room && startGuide.hidden && !storyComplete())
            suggestNext();
        }
      } else {
        nextLine.textContent = "Retry";
        nextLine.disabled = false;
        nextLine.onclick = () => location.reload();
      }
      return;
    }
    for (const [id, [name, url]] of Object.entries(avatars)) {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.sprite = id;
      button.setAttribute("aria-label", name);
      button.setAttribute("aria-pressed", "false");
      const portrait = document.createElement("span");
      portrait.className = "character-option-sprite";
      portrait.style.backgroundImage = `url("${url}")`;
      button.append(portrait);
      button.addEventListener("click", () => chooseTraveler(id));
      get("travelers").append(button);
    }
    get("travelers").firstElementChild.focus();
  }
  intro.addEventListener("cancel", (event) => event.preventDefault());
  nextLine.addEventListener("click", () => {
    if (flight?.asking) {
      flight.asking = false;
      showFlightWords(flightScenes.at(-1));
    } else if (flight) showFlight(flight.stage + 1);
    else if (selectedAvatar) showScene(sceneIndex + 1);
  });
  intro.addEventListener("keydown", (event) => {
    if (event.repeat && ["Enter", "Space", "KeyE"].includes(event.code))
      event.preventDefault();
    else if (event.code === "KeyE" && !get("story-box").hidden)
      nextLine.click();
  });
  const imageLoads = new Map();
  function loadImage(path) {
    if (imageLoads.has(path)) return imageLoads.get(path);
    const request = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error(`Could not load ${path}`));
      image.src = path;
    }).catch((error) => {
      imageLoads.delete(path);
      throw error;
    });
    imageLoads.set(path, request);
    return request;
  }

  function resetKeys() {
    held.clear();
    speedKeys.clear();
  }

  function setPosition(x, y, direction) {
    resetKeys();
    hero.x = x * size;
    hero.y = y * size;
    hero.direction = direction;
    hero.remaining = 0;
    savePosition();
  }

  function outside(stop) {
    const leaving = Boolean(room);
    roomRequest++;
    roomLoading = false;
    status.hidden = true;
    room = null;
    if (stop.room) {
      thought.hidden = true;
      setPosition(stop.x, stop.y + 1, "up");
    } else if (stop === baitShop) setPosition(stop.x + 1, stop.y - 1, "left");
    else setPosition(stop.x, stop.y, "down");
    placeGuides(true);
    if (!stop.room) {
      dismissStartGuide();
      say(landmarkThoughts[stop.id]);
    } else if (leaving) {
      justLeft = stop.id;
      renderQuests();
      suggestNext();
    }
    canvas.focus({ preventScroll: true });
  }

  const colleaguePictures = new Map();
  const loadColleagues = () =>
    Promise.all(
      [...colleagues.map((person) => person.sprite), spareColleague].map(
        async (sprite) =>
          colleaguePictures.set(
            sprite,
            await loadImage(characterPath + sprite),
          ),
      ),
    );

  function fetchRoom(stop) {
    if (!roomLoads.has(stop.id)) {
      const { image: picture, frontImage } = rooms[stop.id];
      roomLoads.set(
        stop.id,
        Promise.all([
          loadImage(scenePath + picture),
          frontImage && loadImage(scenePath + frontImage),
          stop.id === "experience" && loadColleagues(),
        ])
          .then(([image, front]) => {
            roomFronts.set(stop.id, front);
            roomImages.set(stop.id, image);
            return image;
          })
          .catch((error) => {
            roomLoads.delete(stop.id);
            throw error;
          }),
      );
    }
    return roomLoads.get(stop.id);
  }

  async function enter(stop) {
    if (roomLoading) return;
    const request = ++roomRequest;
    if (!roomImages.has(stop.id)) {
      roomLoading = true;
      resetKeys();
      status.textContent = `Loading ${stop.room}…`;
      status.hidden = false;
      try {
        await fetchRoom(stop);
      } catch {
        if (request === roomRequest) {
          roomLoading = false;
          status.textContent =
            "Could not load the room. Press E or A to try again.";
        }
        return;
      }
      if (request !== roomRequest) return;
    }
    roomLoading = false;
    status.hidden = true;
    room = stop;
    const firstVisit = !visited.has(stop.id);
    visited.add(stop.id);
    justLeft = undefined;
    recordStep(stop.id === "experience" ? "IGG" : stop.id);
    saveQuests();
    dismissStartGuide();
    setPosition(...rooms[stop.id].spawn, "up");
    if (firstVisit) say(roomThoughts[stop.id]);
    else thought.hidden = true;
  }

  const pins = destinations.map((stop) => {
    const pin = document.createElement("span");
    pin.className = "town-pin";
    pin.textContent = stop.room ? `↓ ${stop.title}` : stop.title;
    get("town-pins").append(pin);
    return pin;
  });

  const worldControls = new Map();
  for (const stop of destinations) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = stop.title;
    button.setAttribute("aria-label", `Travel to ${stop.title}`);
    const hotspot = button.cloneNode(true);
    button.className = "town-link";
    const [x, y, width, height] = stop.area;
    hotspot.style.left = `${(x / street.width) * 100}%`;
    hotspot.style.top = `${(y / street.height) * 100}%`;
    hotspot.style.width = `${(width / street.width) * 100}%`;
    hotspot.style.height = `${(height / street.height) * 100}%`;
    const travel = () => {
      world.close();
      outside(stop);
    };
    for (const control of [button, hotspot]) {
      control.addEventListener("click", travel);
      control.addEventListener("pointerenter", () =>
        hotspot.classList.add("highlight"),
      );
      control.addEventListener("pointerleave", () =>
        hotspot.classList.remove("highlight"),
      );
      control.addEventListener("focus", () =>
        hotspot.classList.add("highlight"),
      );
      control.addEventListener("blur", () =>
        hotspot.classList.remove("highlight"),
      );
    }
    worldControls.set(stop, [button, hotspot]);
    get("world-hotspots").append(hotspot);
    get(stop.room ? "world-buildings" : "world-landmarks").append(button);
  }

  function suggestedStop() {
    const next = nextStep();
    return (
      next && destinations.find((stop) => stop.id === questSteps[next].place)
    );
  }

  function openWorldMap() {
    if (!ready) return;
    resetKeys();
    prepareWorldMap?.();
    prepareWorldMap = undefined;
    const suggested = suggestedStop();
    for (const [stop, controls] of worldControls) {
      for (const control of controls) {
        control.classList.toggle("suggested", stop === suggested);
        control.setAttribute(
          "aria-label",
          `Travel to ${stop.title}${stop === suggested ? " (suggested next)" : ""}`,
        );
      }
    }
    world.showModal();
  }
  get("world-open").addEventListener("click", openWorldMap);
  minimap.addEventListener("click", openWorldMap);
  get("world-close").addEventListener("click", () => world.close());

  function distanceTo({ x, y }) {
    return Math.abs(hero.x / size - x) + Math.abs(hero.y / size - y);
  }

  function showExhibit(display) {
    thought.hidden = true;
    get("exhibit-title").textContent = display.label;
    const results = get("exhibit-results");
    results.replaceChildren();
    showPortfolioContent(results, (portfolio) => {
      results.innerHTML = portfolio.sections[display.target];
      if (!results.childElementCount || !exhibitDialog.open) return;
      const [section, part] = display.target.split("/");
      recordStep(
        section === "education"
          ? "school"
          : section === "about"
            ? "profile"
            : part,
      );
    });
    resetKeys();
    exhibitDialog.showModal();
    exhibitDialog.scrollTop = 0;
  }

  document.addEventListener(
    "toggle",
    (event) => {
      const detail = event.target;
      if (
        !detail.open ||
        !detail.matches("#panel-projects .case-study-disclosure")
      )
        return;
      const route = detail.closest("[data-project-route]")?.dataset
        .projectRoute;
      if (route === "projects_stuctural.html") recordStep("structural");
      if (route === "projects_bucky.html") recordStep("bucky");
    },
    true,
  );

  get("exhibit-close").addEventListener("click", () => exhibitDialog.close());
  exhibitDialog.addEventListener("close", () => {
    get("exhibit-results").replaceChildren();
    canvas.focus({ preventScroll: true });
  });

  // Opens a message on the pixel phone. The same dialog without the phone is a conversation face to face.
  function showOnPhone(app, name, message) {
    get("explore-reply").hidden = get("chat-reply").hidden = true;
    get("phone-app").textContent = app;
    get("guide-name").textContent = name;
    get("guide-message").textContent = message;
    talk.classList.add("pixel-phone");
    const close = get("guide-close");
    close.textContent = "−";
    close.setAttribute("aria-label", "Minimize phone");
    keepOnPhone(app, name, message);
    markUnread(false);
    talk.addEventListener(
      "close",
      () => {
        talk.classList.remove("pixel-phone");
        close.textContent = "Close";
        close.removeAttribute("aria-label");
      },
      { once: true },
    );
    resetKeys();
    talk.showModal();
  }

  function showOmarText() {
    talk.addEventListener(
      "close",
      () => {
        savePreference(messageKey, "read");
        say(
          stepsDone.has("education")
            ? questSteps.Omar.thought
            : "Lunch first. The main entrance is just left of Lena. After that, Omar’s at the Bait Shop by the harbor.",
        );
      },
      { once: true },
    );
    showOnPhone(
      "Messages",
      "Omar",
      "Hey, enjoy lunch with Lena! I’m picking out a few hooks at the Bait Shop. Come say hi before work, I’m right outside!",
    );
  }

  // Closing a conversation leaves Eda with one clear next step.
  function suggestAfterTalk(topics) {
    talk.addEventListener(
      "close",
      () => {
        if (storyComplete()) return;
        const next = topics.find((step) => !stepsDone.has(step));
        if (next) say(questSteps[next].thought);
        else suggestNext();
      },
      { once: true },
    );
  }

  function talkTo(guide) {
    const { name, spot, chat } = guide;
    if (spot.boarding) {
      const board = { question: spot.boarding, answer: startFlight };
      showGuide(
        name,
        spot.message,
        spot.chat ? { ...spot.chat, next: board } : board,
      );
      get("explore-reply").hidden = true;
      return;
    }
    showGuide(guideName(guide), spot.message, spot.chat ?? chat);
    if (spot.step) {
      get("explore-reply").hidden = true;
      talk.addEventListener(
        "close",
        () => {
          recordStep(spot.step);
          say(spot.thought);
        },
        { once: true },
      );
      return;
    }
    if (name === "Lena" && !stepsDone.has("Lena") && !stepsDone.has("Omar")) {
      savePreference(messageKey, "pending");
      talk.addEventListener("close", showOmarText, { once: true });
    } else suggestAfterTalk(directions[name].own);
    recordStep(name);
    talk.addEventListener("close", () => walkToNextSpot(guide), { once: true });
  }

  const nearbyResident = () =>
    residents.find(
      (person) => person.room === room?.id && distanceTo(person) <= 1,
    );

  function talkToResident(person) {
    const { name, message, facts, chat } = person;
    if (!facts) {
      showGuide(name, message, chat);
      return;
    }
    // A random order that never starts with the fact from last time.
    const order = facts
      .map((fact) => [fact === person.lastFact ? 2 : Math.random(), fact])
      .sort(([a], [b]) => a - b)
      .map(([, fact]) => fact);
    person.lastFact = order[0];
    const more = order.slice(1).reduceRight(
      (next, answer) => ({
        question: "Tell me another one!",
        answer,
        next,
      }),
      undefined,
    );
    showGuide(name, `${message} ${order[0]}`, more);
  }

  // Never the same line twice in a row, also when two people have the same job.
  const lastLines = {};
  function talkToColleague(person) {
    const lines = officeTalk[person.name].filter(
      (line) => line !== lastLines[person.name],
    );
    const line = lines[Math.floor(Math.random() * lines.length)];
    lastLines[person.name] = line;
    office.face(person, { x: hero.x / size, y: hero.y / size });
    showGuide(person.name, line);
  }
  // Colleagues can be between two tiles, so they are within reach a little sooner than others.
  const nearbyColleague = () =>
    room?.id === "experience"
      ? office.people
          .filter((person) => distanceTo(person) <= 1.5)
          .sort((a, b) => distanceTo(a) - distanceTo(b))[0]
      : undefined;

  function interact() {
    if (!ready || world.open || exhibitDialog.open || intro.open) return;
    if (talk.open) {
      talk.close();
      return;
    }
    if (room) {
      const display = rooms[room.id].displays.find(
        (item) => distanceTo(item) <= 1,
      );
      const resident = nearbyResident();
      const person = resident ?? nearbyColleague();
      // Next to both a display and a person, the one Eda faces goes first.
      const [dx, dy] = vectors[hero.direction];
      const facing =
        person &&
        Math.round(person.x) === hero.x / size + dx &&
        Math.round(person.y) === hero.y / size + dy;
      if (person && (facing || !display)) {
        if (resident) talkToResident(resident);
        else talkToColleague(person);
        get("explore-reply").hidden = true;
      } else if (display) showExhibit(display);
      return;
    }
    const stop = stops.find(
      (stop) =>
        hero.x >= stop.x * size &&
        hero.x < (stop.x + stop.width) * size &&
        hero.y >= stop.y * size &&
        hero.y <= (stop.y + 1) * size,
    );
    if (stop) {
      enter(stop);
      return;
    }
    get("chat-reply").hidden = true;
    get("explore-reply").hidden = true;
    const statue = nearbyStatue();
    if (statue) {
      get("guide-name").textContent = statue.name;
      get("guide-message").textContent = statue.line;
      const credit = document.createElement("small");
      credit.className = "statue-credit";
      credit.textContent = statue.credit;
      get("guide-message").append(credit);
      resetKeys();
      talk.showModal();
      return;
    }
    const guide = guides.find(
      ({ spot, walk }) => spot && !walk && distanceTo(spot) <= 1.25,
    );
    if (guide) {
      dismissStartGuide();
      talkTo(guide);
      return;
    }
    const landmark = landmarks.find((item) => distanceTo(item) <= 1);
    if (landmark) {
      dismissStartGuide();
      say(landmarkThoughts[landmark.id]);
    }
  }

  // The closing words wait until every dialog and panel is closed, so they never interrupt reading.
  let endingShown = readPreference(endingKey) === "seen";
  function showEnding() {
    if (
      endingShown ||
      !storyComplete() ||
      roomLoading ||
      sceneIndex !== lines.length ||
      !thought.hidden
    )
      return;
    if (document.querySelector("dialog[open], .portfolio-window.is-open"))
      return;
    endingShown = true;
    savePreference(endingKey, "seen");
    thought.hidden = true;
    const message =
      "I remember now. I’m Eda Akaltun, and all of this is mine. And in case I missed anything, I just realized there’s a portfolio website too! " +
      `I can click the buttons at the bottom${mobile.matches ? " left" : ""} to open every part right here, or the Portfolio link at the top right for the 2D version.`;
    if (mobile.matches) setPanelMenu(true);
    const game = get("town-game");
    game.classList.add("show-portfolio-links");
    talk.addEventListener(
      "close",
      () => {
        setTimeout(() => {
          game.classList.remove("show-portfolio-links");
          if (mobile.matches) setPanelMenu(false);
        }, 8000);
      },
      { once: true },
    );
    showOnPhone("Notes", "Eda", message);
  }

  function goBack() {
    if (!ready || intro.open) return;
    const dialog = [world, exhibitDialog, talk, filter].find(
      (item) => item.open,
    );
    if (dialog) {
      dialog.close();
      return;
    }
    const visible = [
      ...document.querySelectorAll(".draggable:not(#panel-quest)"),
    ]
      .filter((panel) => panel.style.display === "block")
      .sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex));
    if (visible.length) visible[0].querySelector(".close-btn").click();
    else if (room) outside(room);
  }
  document.querySelector(".action-a").addEventListener("click", interact);
  document.querySelector(".action-b").addEventListener("click", goBack);
  get("chat-reply").addEventListener("click", () => {
    const { answer, next } = reply;
    if (typeof answer === "function") {
      talk.close();
      answer();
      return;
    }
    get("guide-message").textContent = answer;
    offerReply(next);
    get(next ? "chat-reply" : "guide-close").focus();
  });
  get("explore-reply").addEventListener("click", () => {
    get("explore-reply").hidden = true;
    get("guide-message").textContent = directionFrom(
      get("guide-name").textContent,
    );
    get("guide-close").focus();
  });
  get("guide-close").addEventListener("click", () => talk.close());
  talk.addEventListener("close", () => canvas.focus({ preventScroll: true }));

  const fullscreen = get("fullscreen");
  if (document.fullscreenEnabled) {
    fullscreen.hidden = false;
    fullscreen.addEventListener("click", async () => {
      try {
        if (document.fullscreenElement) await document.exitFullscreen();
        else await document.documentElement.requestFullscreen();
      } catch (error) {
        fullscreen.title = error.message;
      }
    });
    document.addEventListener("fullscreenchange", () => {
      fullscreen.textContent = document.fullscreenElement
        ? "Exit fullscreen"
        : "Fullscreen";
    });
  }

  const mobile = matchMedia(
    "(max-width: 850px), (max-height: 480px) and (pointer: coarse)",
  );
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const animationButton = get("animation-toggle");
  const animationKey = "portfolioTownAnimations";
  let animationPreference = readPreference(animationKey);
  let animationsEnabled;
  function updateAnimations() {
    animationsEnabled =
      animationPreference === null
        ? !reducedMotion.matches
        : animationPreference === "on";
    animationButton.setAttribute("aria-pressed", String(animationsEnabled));
    get("animation-state").textContent = animationsEnabled ? "On" : "Off";
    document.documentElement.classList.toggle("motion-off", !animationsEnabled);
  }
  animationButton.addEventListener("click", () => {
    animationPreference = animationsEnabled ? "off" : "on";
    savePreference(animationKey, animationPreference);
    updateAnimations();
  });
  reducedMotion.addEventListener("change", updateAnimations);
  updateAnimations();

  const capSelect = get("fps-cap");
  const capKey = "portfolioTownFpsCap";
  const savedCap = readPreference(capKey);
  if ([...capSelect.options].some((option) => option.value === savedCap))
    capSelect.value = savedCap;
  let frameInterval = Number(capSelect.value)
    ? 1000 / Number(capSelect.value)
    : 0;
  let nextFrame = 0;
  capSelect.addEventListener("change", () => {
    const cap = Number(capSelect.value);
    frameInterval = cap ? 1000 / cap : 0;
    nextFrame = 0;
    sampleStart = undefined;
    savePreference(capKey, capSelect.value);
  });
  const performancePanel = get("performance-panel");
  get("fps-open").addEventListener("click", () => {
    resetKeys();
    performancePanel.showModal();
  });
  let sampleStart;
  let frameCount = 0;
  let slowFrames = 0;
  document.addEventListener("visibilitychange", () => {
    sampleStart = undefined;
  });
  function measureFrame(time, previous) {
    if (sampleStart === undefined) {
      sampleStart = time;
      frameCount = slowFrames = 0;
      return;
    }
    frameCount++;
    if (time - previous > 33) slowFrames++;
    const duration = time - sampleStart;
    if (duration < 1000) return;
    const fps = Math.round((frameCount * 1000) / duration);
    get("fps-value").textContent = fps;
    get("perf-rate").textContent = `${fps} FPS`;
    get("perf-average").textContent =
      `${(duration / frameCount).toFixed(1)} ms`;
    get("perf-slow").textContent = `${slowFrames} / ${frameCount}`;
    const loadTime =
      performance.getEntriesByType("navigation")[0]?.loadEventEnd;
    if (loadTime) get("perf-load").textContent = `${Math.round(loadTime)} ms`;
    sampleStart = time;
    frameCount = slowFrames = 0;
  }
  if (mobile.matches) get("panel-quest").classList.add("collapsed");
  const mapPanel = minimap.closest(".minimap-panel");
  const spaceQuestBelowMap = () => {
    document.documentElement.style.setProperty(
      "--quest-below-map",
      `${mapPanel.getBoundingClientRect().bottom + 18}px`,
    );
  };
  new ResizeObserver(spaceQuestBelowMap).observe(mapPanel);
  window.addEventListener("resize", spaceQuestBelowMap);
  spaceQuestBelowMap();
  const fitPanel = (panel) => {
    if (
      mobile.matches ||
      panel.id === "panel-quest" ||
      panel.style.display !== "block"
    )
      return;
    const box = panel.getBoundingClientRect();
    panel.style.left = `${Math.max(8, Math.min(box.left, innerWidth - box.width - 8))}px`;
    panel.style.top = `${Math.max(8, Math.min(box.top, innerHeight - box.height - 60))}px`;
  };
  const fitPanels = () =>
    document.querySelectorAll(".draggable").forEach(fitPanel);
  document.addEventListener("click", (event) => {
    if (event.target.closest(".panel-toggle-btn, .tabs button")) fitPanels();
    const experienceTab = event.target.closest(
      "#panel-experience .tabs button",
    );
    if (experienceTab) recordStep(experienceTab.dataset.tab);
    if (
      event.target.closest('#panel-skills .tabs button[data-tab="expertise"]')
    )
      recordStep("performance");
    if (event.target.closest('[data-target="panel-experience"]'))
      recordOpenExperience();
  });
  document.addEventListener("portfolioPanelReady", (event) => {
    if (event.target.id === "panel-experience") recordOpenExperience();
  });
  function recordOpenExperience() {
    const panel = get("panel-experience");
    const activeTab = panel.querySelector(".tabs button.active");
    if (panel.style.display === "block" && activeTab)
      recordStep(activeTab.dataset.tab);
  }
  document.addEventListener("mouseup", fitPanels);
  document.addEventListener("focusin", (event) => {
    if (event.target.closest?.(".panel")) resetKeys();
  });
  window.addEventListener("resize", fitPanels);
  window.addEventListener("keydown", (event) => {
    if (performancePanel.open) {
      if (event.code === "KeyB") performancePanel.close();
      return;
    }
    if (
      !ready ||
      intro.open ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.defaultPrevented
    )
      return;
    if (event.target.closest?.("input, textarea, select, [contenteditable]"))
      return;
    if (event.code === "KeyB") {
      event.preventDefault();
      if (!event.repeat) goBack();
      return;
    }
    if (
      world.open ||
      exhibitDialog.open ||
      event.target.closest?.(".panel, #filter-settings")
    )
      return;
    if (talk.open && event.code !== "KeyE") return;
    if (event.code === "KeyE" && !event.repeat) interact();
    if (event.code.startsWith("Shift")) speedKeys.add(event.code);
    const direction = keys[event.code];
    if (!direction) return;
    event.preventDefault();
    if (!held.has(event.code)) held.set(event.code, direction);
  });
  window.addEventListener("keyup", (event) => {
    held.delete(event.code);
    speedKeys.delete(event.code);
  });
  window.addEventListener("blur", resetKeys);
  window.portfolioOverworldControls = {
    press(direction) {
      if (ready && !world.open && !intro.open) held.set(direction, direction);
    },
    release(direction) {
      held.delete(direction);
    },
  };
  for (const button of document.querySelectorAll(".walk-btn")) {
    button.addEventListener("keydown", (event) => {
      if (!["Space", "Enter"].includes(event.code)) return;
      event.preventDefault();
      window.portfolioOverworldControls.press(button.dataset.direction);
    });
    const release = () =>
      window.portfolioOverworldControls.release(button.dataset.direction);
    button.addEventListener("keyup", release);
    button.addEventListener("blur", release);
  }

  // Coming close to someone Eda half remembers brings up a vague memory, once per visit to the game.
  function noticeStranger() {
    if (room) return;
    const guide = guides.find(
      ({ name, stranger, spot }) =>
        stranger && spot && !stepsDone.has(name) && distanceTo(spot) <= 9,
    );
    if (!guide || guide.noticed) return;
    guide.noticed = true;
    say(guide.stranger.notice);
  }

  function step() {
    if (
      world.open ||
      talk.open ||
      exhibitDialog.open ||
      intro.open ||
      roomLoading
    )
      return;
    if (!hero.remaining) {
      const direction = Array.from(held.values()).at(-1);
      if (!direction) return;
      hero.direction = direction;
      const [dx, dy] = vectors[direction];
      const x = hero.x / size + dx;
      const y = hero.y / size + dy;
      const cells = room ? rooms[room.id].cells : street.cells;
      if (cells[y]?.[x] !== "." || occupied(room?.id, x, y)) return;
      hero.remaining = size;
    }
    const [dx, dy] = vectors[hero.direction];
    hero.x += dx;
    hero.y += dy;
    if (--hero.remaining) return;
    savePosition();
    placeGuides();
    noticeStranger();
    const x = hero.x / size;
    const y = hero.y / size;
    if (room) {
      const [exitX, exitY] = rooms[room.id].exit;
      if (x === exitX && y === exitY) outside(room);
    } else {
      const stop = entrances.get(key(x, y));
      if (stop) enter(stop);
    }
  }

  // Isolate frames at native resolution before scaling. Adjacent poses touch on the source sheet.
  const pose = document.createElement("canvas");
  pose.width = 20;
  pose.height = 36;
  const posePaint = pose.getContext("2d");
  let lastPlayer;
  let lastColumn;
  let lastRow;
  let walkStarted;
  function paintHero(time, x, y, scale, player, moving) {
    const direction = { right: 0, up: 1, left: 2, down: 3 }[hero.direction];
    walkStarted = moving ? (walkStarted ?? time) : undefined;
    // Modern sheets use row 0 for standing, row 1 for idle motion and row 2 for strides.
    const phase = moving
      ? Math.floor((time - walkStarted) / (speedKeys.size ? 68 : 85)) % 6
      : 0;
    const column = moving ? direction * 6 + phase : direction;
    const row = moving ? 2 : 0;
    if (lastPlayer !== player || lastColumn !== column || lastRow !== row) {
      posePaint.clearRect(0, 0, pose.width, pose.height);
      posePaint.drawImage(player, column * 16, row * 32, 16, 32, 2, 2, 16, 32);
      lastPlayer = player;
      lastColumn = column;
      lastRow = row;
    }
    const center = Math.round(x + (hero.x + 8) * scale);
    const feet = Math.round(y + (hero.y + 15) * scale);
    const spriteScale = personScale * scale;
    context.fillStyle = "#242b314d";
    context.beginPath();
    context.ellipse(
      center,
      feet - scale,
      8 * scale,
      3 * scale,
      0,
      0,
      Math.PI * 2,
    );
    context.fill();
    context.drawImage(
      pose,
      Math.round(center - 10 * spriteScale),
      Math.round(feet - 33 * spriteScale),
      Math.round(pose.width * spriteScale),
      Math.round(pose.height * spriteScale),
    );
  }

  function positionRoomLogos(roomId, x, y, width, height) {
    if (logoRoom !== roomId) {
      logoRoom = roomId;
      const room = rooms[roomId];
      const logos =
        room?.displays.flatMap((display) =>
          (display.logos ?? []).map((file, index, group) => {
            const image = document.createElement("img");
            const left = display.x * size + 8 - group.length * 14 + index * 28;
            image.src = `portfolio/assets/shared/logos/${file}`;
            image.alt = "";
            image.style.left = `${(left / (room.width * size)) * 100}%`;
            image.style.top = `${((display.logoTop ?? 8) / (room.height * size)) * 100}%`;
            return image;
          }),
        ) ?? [];
      logoLayer.replaceChildren(...logos);
      logoLayer.hidden = !logos.length;
      if (logos.length) {
        logoLayer.style.setProperty(
          "--room-logo-width",
          `${(26 / (room.width * size)) * 100}%`,
        );
        logoLayer.style.setProperty(
          "--room-logo-height",
          `${(18 / (room.height * size)) * 100}%`,
        );
      }
    }
    if (!roomId || logoLayer.hidden) return;
    logoLayer.style.left = `${x}px`;
    logoLayer.style.top = `${y}px`;
    logoLayer.style.width = `${width}px`;
    logoLayer.style.height = `${height}px`;
  }

  function sceneOffset(viewport, scene, desiredOffset) {
    if (scene < viewport) return (viewport - scene) / 2;
    return Math.max(viewport - scene, Math.min(0, desiredOffset));
  }

  // Rooms keep some space around them, so the controls do not cover their walls or exit.
  const roomSpace = () =>
    mobile.matches
      ? { left: 24, right: 24, top: 250, bottom: 200 }
      : { left: 300, right: 260, top: 60, bottom: 130 };
  function roomOffset(viewport, scene, desiredOffset, before, after) {
    if (scene + before + after <= viewport)
      return before + (viewport - before - after - scene) / 2;
    return Math.max(viewport - after - scene, Math.min(before, desiredOffset));
  }

  // Redraw the furniture that stands closer to the viewer than this person does.
  const roomPieces = Object.fromEntries(
    Object.entries(rooms).map(([id, { front }]) => [
      id,
      front
        ? front.split(";").map((piece) => piece.split(",").map(Number))
        : [],
    ]),
  );
  function paintFurniture(someone, offsetX, offsetY, scale) {
    const picture = roomFronts.get(room.id);
    if (!picture) return;
    for (const [x, y, wide, tall, base] of roomPieces[room.id]) {
      const near =
        x * size < someone.x + 40 &&
        (x + wide) * size > someone.x - 24 &&
        y * size < someone.y + size &&
        (y + tall) * size > someone.y - 32;
      if (!near || base * size <= someone.y) continue;
      context.drawImage(
        picture,
        x * size,
        y * size,
        wide * size,
        tall * size,
        offsetX + x * size * scale,
        offsetY + y * size * scale,
        wide * size * scale,
        tall * size * scale,
      );
    }
  }

  const walkingScale = () => (mobile.matches ? 2.35 : 3);
  function outdoorCamera(width, height) {
    if (get("town-game").classList.contains("arriving")) {
      const scale = Math.max(0.8, Math.min(2, width / 640, height / 480));
      return { scale, x: 0, y: (height * 0.045) / scale };
    }
    const baseScale = walkingScale();
    let camera = { scale: baseScale, x: 0, y: 0 };
    let strength = 0;
    for (const landmark of destinations) {
      const view = scenicViews[landmark.id];
      if (!view) continue;
      const distance = Math.hypot(
        hero.x / size - landmark.x,
        (hero.y / size - landmark.y) * 1.4,
      );
      const influence = 1 - distance / view.radius;
      if (influence <= strength) continue;
      strength = influence;
      const wideScale = Math.max(
        0.8,
        Math.min(baseScale, width / view.width, height / view.height),
      );
      const scale = baseScale + (wideScale - baseScale) * strength;
      const controlClearance = mobile.matches
        ? Math.min(320, height * 0.49)
        : Math.min(150, height * 0.25);
      const maxDownShift = (height * 0.43 - controlClearance) / scale;
      camera = {
        scale,
        x: view.shiftX * strength,
        y: Math.max(view.shiftY * strength, -Math.max(0, maxDownShift)),
      };
    }
    // Keep both rows of planes in view across the apron, fading back to street scale at its edges.
    const airport = landmarks.find((place) => place.id === "airport");
    if (airport) {
      const [left, top, span, depth] = airport.area;
      const x = hero.x / size;
      const y = hero.y / size;
      const bottom = top + depth - 18;
      const distance = Math.hypot(
        Math.max(left - x, x - left - span, 0),
        Math.max(top - y, y - bottom, 0),
      );
      const blend = Math.max(0, 1 - distance / 8);
      const overview = Math.min(
        1.5,
        width / ((span + 3) * size),
        height / ((bottom - top + 8) * size),
      );
      camera.scale += (overview - camera.scale) * blend;
      camera.x += ((left + span / 2 - x) * size - camera.x) * blend;
      camera.y += (((top + bottom) / 2 - y + 3) * size - camera.y) * blend;
    }
    return camera;
  }

  // The moving parts of the city (sea, trains, flags), the people and cars, and the objects they can stand behind.
  // scripts/export-city.cjs makes this data from the Tiled map.
  const layerCanvas = () => {
    const element = document.createElement("canvas");
    return [element, element.getContext("2d")];
  };
  const [motionCanvas, motionPaint] = layerCanvas();
  const [coverCanvas, coverPaint] = layerCanvas();
  // Large enough for a bus.
  coverCanvas.width = 10 * size;
  coverCanvas.height = 10 * size;
  const motionInterval = 60;
  let motion;

  // The town opens as soon as its map is there. Its animations follow right after, without holding up the start.
  async function loadMotion() {
    const script = document.createElement("script");
    const scriptLoaded = new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(new Error("Could not load the animations"));
    });
    script.src = `${scenePath}motion.js`;
    document.head.append(script);
    const picture = scenePath + street.motionImage;
    const [tiles, peoplePicture, carPicture] = await Promise.all([
      street.webMotionImage
        ? loadImage(scenePath + street.webMotionImage).catch(() =>
            loadImage(picture),
          )
        : loadImage(picture),
      loadImage(`${scenePath}street-people.png`),
      loadImage(`${scenePath}street-cars.png`),
      scriptLoaded,
    ]);
    motion = {
      tiles,
      peoplePicture,
      carPicture,
      streetLife: portfolioStreetLife(portfolioMotion),
      ...readPortfolioMotion(portfolioMotion, street.width * street.height),
    };
  }

  function tileNow(step, time) {
    if (step >= 0) return step;
    const frames = motion.animations[-step - 1];
    const moment = time % frames[frames.length - 1];
    let low = 0;
    let high = frames.length / 2 - 1;
    while (low < high) {
      const middle = (low + high) >> 1;
      if (moment < frames[middle * 2 + 1]) high = middle;
      else low = middle + 1;
    }
    return frames[low * 2];
  }

  function paintTile(target, step, time, x, y) {
    const tile = tileNow(step, time);
    if (tile < 0) return;
    const { columns, tiles } = motion;
    target.drawImage(
      tiles,
      (tile % columns) * size,
      Math.floor(tile / columns) * size,
      size,
      size,
      x,
      y,
      size,
      size,
    );
  }

  let motionView = "";
  let motionPainted = 0;
  function paintMotion(time, offsetX, offsetY, scale, width, height) {
    const left = Math.max(0, Math.floor(-offsetX / scale / size));
    const top = Math.max(0, Math.floor(-offsetY / scale / size));
    const right = Math.min(
      street.width,
      Math.ceil((width - offsetX) / scale / size),
    );
    const bottom = Math.min(
      street.height,
      Math.ceil((height - offsetY) / scale / size),
    );
    if (right <= left || bottom <= top) return;
    const view = [left, top, right, bottom].join();
    if (view !== motionView || time - motionPainted >= motionInterval) {
      const wide = (right - left) * size;
      const tall = (bottom - top) * size;
      if (motionCanvas.width < wide || motionCanvas.height < tall) {
        motionCanvas.width = Math.max(motionCanvas.width, wide);
        motionCanvas.height = Math.max(motionCanvas.height, tall);
      } else
        motionPaint.clearRect(0, 0, motionCanvas.width, motionCanvas.height);
      for (let y = top; y < bottom; y++) {
        for (let x = left; x < right; x++) {
          const stack = motion.cellStacks[y * street.width + x];
          if (stack < 0) continue;
          for (const step of motion.stacks[stack]) {
            paintTile(
              motionPaint,
              step,
              time,
              (x - left) * size,
              (y - top) * size,
            );
          }
        }
      }
      motionView = view;
      motionPainted = time;
    }
    const wide = (right - left) * size;
    const tall = (bottom - top) * size;
    context.drawImage(
      motionCanvas,
      0,
      0,
      wide,
      tall,
      offsetX + left * size * scale,
      offsetY + top * size * scale,
      wide * scale,
      tall * scale,
    );
  }

  // Redraw the treetops, lamps, railings and other objects that stand in front of this person, statue or car.
  function paintCover(someone, time, offsetX, offsetY, scale) {
    const middle = someone.x + size / 2;
    const foot = someone.y + size;
    const left = Math.max(0, Math.floor((middle - someone.reach) / size));
    const right = Math.min(
      street.width - 1,
      Math.floor((middle + someone.reach) / size),
    );
    const top = Math.max(0, Math.floor((foot - someone.tall) / size));
    const bottom = Math.min(street.height - 1, Math.floor(foot / size));
    let covered = false;
    for (let y = top; y <= bottom; y++) {
      for (let x = left; x <= right; x++) {
        const front = motion.depth.get(y * street.width + x);
        if (!front) continue;
        for (let i = 0; i < front.length; i += 2) {
          if (front[i + 1] * size <= someone.y) continue;
          if (!covered)
            coverPaint.clearRect(0, 0, coverCanvas.width, coverCanvas.height);
          covered = true;
          paintTile(
            coverPaint,
            front[i],
            time,
            (x - left) * size,
            (y - top) * size,
          );
        }
      }
    }
    if (covered)
      context.drawImage(
        coverCanvas,
        offsetX + left * size * scale,
        offsetY + top * size * scale,
        coverCanvas.width * scale,
        coverCanvas.height * scale,
      );
  }

  // Everyone is as tall as the player.
  const personScale = 1.3;
  const personSize = { reach: 13, tall: 44 };

  function start(lower, player, grassTile, people) {
    let stationArt;
    loadImage(`${characterPath}station.png`)
      .then((image) => {
        stationArt = image;
      })
      .catch(console.warn);
    const statuePin = document.createElement("span");
    statuePin.className = "town-pin guide-pin";
    get("town-pins").append(statuePin);
    // Each of these adds what it draws to the scene, with the left top corner of the tile it stands on, how far it
    // reaches to the sides and how tall it is. paintScene then draws everything from the back to the front.
    function addStatues(scene, { offsetX, offsetY, scale }) {
      statuePin.hidden = true;
      if (room || !stationArt) return;
      const near = nearbyStatue();
      statues.forEach((item, index) => {
        const x = Math.round(offsetX + (item.x * size + 8) * scale);
        const y = Math.round(offsetY + (item.y + 1) * size * scale);
        if (x < -30 * scale || x > canvas.width + 30 * scale) return;
        const draw = () => {
          context.save();
          context.translate(x, y);
          context.scale(scale, scale);
          context.fillStyle = "#48435a";
          const base = [13, 11, 19, 11][index];
          context.fillRect(-base, -5, base * 2, 5);
          context.fillRect(2 - base, -10, base * 2 - 4, 6);
          context.fillStyle = "#8c8899";
          context.fillRect(3 - base, -8, base * 2 - 6, 5);
          context.fillStyle = "#c4c0ca";
          context.fillRect(1 - base, -11, base * 2 - 2, 3);
          context.fillRect(1 - base, -3, base * 2 - 2, 1);
          context.fillStyle = "#ecc278";
          context.fillRect(-5, -7, 10, 3);
          context.drawImage(
            stationArt,
            index * 48,
            0,
            48,
            56,
            -24,
            -66,
            48,
            56,
          );
          context.restore();
        };
        scene.push({
          x: item.x * size,
          y: item.y * size,
          reach: 24,
          tall: 66,
          draw,
        });
        if (near === item) {
          statuePin.hidden = false;
          const label = `${item.name} · E / A`;
          if (statuePin.textContent !== label) statuePin.textContent = label;
          statuePin.style.left = `${x}px`;
          statuePin.style.top = `${y - [44, 35, 69, 36][index] * scale}px`;
        }
      });
    }
    const turf = context.createPattern(grassTile, "repeat");
    prepareWorldMap = () => {
      worldCanvas.width = lower.naturalWidth;
      worldCanvas.height = lower.naturalHeight;
      const map = worldCanvas.getContext("2d");
      map.drawImage(lower, 0, 0);
    };
    const miniScale = Math.min(
      (minimap.width - 8) / lower.naturalWidth,
      (minimap.height - 8) / lower.naturalHeight,
    );
    const miniWidth = lower.naturalWidth * miniScale;
    const miniHeight = lower.naturalHeight * miniScale;
    const miniX = (minimap.width - miniWidth) / 2;
    const miniY = (minimap.height - miniHeight) / 2;
    const miniBackdrop = document.createElement("canvas");
    miniBackdrop.width = minimap.width;
    miniBackdrop.height = minimap.height;
    const miniPaint = miniBackdrop.getContext("2d");
    miniPaint.imageSmoothingEnabled = false;
    miniPaint.fillStyle = "#303249";
    miniPaint.fillRect(0, 0, minimap.width, minimap.height);
    miniPaint.drawImage(lower, miniX, miniY, miniWidth, miniHeight);
    function drawBackground(view, roomImage) {
      const { offsetX, offsetY, scale, width, height } = view;
      context.fillStyle = roomImage ? "#3a3a50" : "#728468";
      context.fillRect(0, 0, width, height);
      if (!roomImage && turf) {
        context.save();
        context.translate(offsetX, offsetY);
        context.scale(scale, scale);
        context.fillStyle = turf;
        context.fillRect(
          -offsetX / scale,
          -offsetY / scale,
          width / scale,
          height / scale,
        );
        context.restore();
        context.fillStyle = "#35452d55";
        context.fillRect(0, 0, width, height);
      }
    }
    // Keep a label above the player's head when the player stands right under it.
    function labelTop(view, x, bottom) {
      const { offsetX, offsetY, scale } = view;
      const heroCenter = offsetX + (hero.x + 8) * scale;
      const heroFeet = offsetY + (hero.y + 15) * scale;
      const aboveHead = heroFeet - 33 * scale - 4;
      return Math.abs(x - heroCenter) < 80 + 11 * scale &&
        bottom < heroFeet + 32
        ? Math.min(bottom, aboveHead)
        : bottom;
    }
    function addGuides(scene, view, time) {
      const { offsetX, offsetY, scale, width, height } = view;
      for (const pin of guidePins) pin.hidden = true;
      if (room) return;
      guides.forEach((guide, index) => {
        const { spot } = guide;
        if (!spot) return;
        const walking = guide.walk && walkPosition(guide, time);
        const place = walking || spot;
        const x = offsetX + (place.x * size + 8) * scale;
        const foot = offsetY + (place.y * size + 15) * scale;
        const unit = scale * personScale;
        const left = Math.round(x - 8 * unit);
        const top = Math.round(foot - 31 * unit);
        const fishing = spot.picture && !walking;
        const draw = () => {
          if (fishing) {
            // A picture has six frames of 72 by 60, with the person at 20, 8.
            context.drawImage(
              people.get(spot.picture),
              (Math.floor(time / 180) % 6) * 72,
              0,
              72,
              60,
              left - 20 * unit,
              top - 8 * unit,
              72 * unit,
              60 * unit,
            );
          } else {
            const stride = walking
              ? walking.column * 6 + (Math.floor(time / 100) % 6)
              : 3;
            context.drawImage(
              people.get(guide.sprite),
              stride * 16,
              walking ? 64 : 0,
              16,
              32,
              left,
              top,
              16 * unit,
              32 * unit,
            );
          }
        };
        scene.push({
          x: place.x * size,
          y: place.y * size,
          ...personSize,
          ...(fishing && { reach: 58 }),
          draw,
        });
        guidePins[index].hidden =
          x < 38 || x > width - 38 || foot < 56 || foot > height;
        guidePins[index].style.left = `${x}px`;
        guidePins[index].style.top =
          `${labelTop(view, x, foot - 34 * scale)}px`;
        const near = !walking && distanceTo(spot) <= 1.25;
        const name = guideName(guide);
        const title = near ? `${name} · Talk (E / A)` : name;
        if (guidePins[index].textContent !== title)
          guidePins[index].textContent = title;
      });
    }
    // Eda's family in the About house, and friends in the other buildings.
    function addResidents(scene, view) {
      const { offsetX, offsetY, scale } = view;
      const unit = scale * personScale;
      const near = nearbyResident();
      for (const [index, person] of residents.entries()) {
        const pin = residentPins[index];
        pin.hidden = person.room !== room?.id;
        if (pin.hidden) continue;
        // Someone busy with something looks up when Eda comes close.
        const watching = {
          x: person.x,
          y: person.y,
          column: person.column ?? 3,
        };
        if (person === near && person.column !== undefined)
          office.face(watching, { x: hero.x / size, y: hero.y / size });
        const left = Math.round(
          offsetX + (person.x * size + 8) * scale - 8 * unit,
        );
        const top = Math.round(
          offsetY + (person.y * size + 15) * scale - 31 * unit,
        );
        const draw = () => {
          context.drawImage(
            people.get(person.sprite),
            watching.column * 16,
            0,
            16,
            32,
            left,
            top,
            16 * unit,
            32 * unit,
          );
          if (person.name === "Father") {
            context.fillStyle = "#fff4e2";
            context.fillRect(
              left + 6 * unit,
              top + 23 * unit,
              4 * unit,
              2 * unit,
            );
            context.fillStyle = "#953347";
            context.fillRect(
              left + 7 * unit,
              top + 23 * unit,
              2 * unit,
              4 * unit,
            );
          }
        };
        scene.push({
          x: person.x * size,
          y: person.y * size,
          ...personSize,
          draw,
        });
        const x = offsetX + (person.x * size + 8) * scale;
        pin.style.left = `${x}px`;
        pin.style.top = `${labelTop(view, x, top + 2 * unit)}px`;
        const label =
          person === near ? `${person.name} · Talk (E / A)` : person.name;
        if (pin.textContent !== label) pin.textContent = label;
      }
    }
    function addRoomProps(scene, { offsetX, offsetY, scale }) {
      for (const { room: id, x, y, frame } of roomProps) {
        if (id !== room?.id) continue;
        scene.push({
          x: x * size,
          y: y * size,
          ...personSize,
          draw: () =>
            context.drawImage(
              people.get("crafts.png"),
              frame * 16,
              0,
              16,
              32,
              Math.round(offsetX + x * size * scale),
              Math.round(offsetY + (y - 1) * size * scale),
              16 * scale,
              32 * scale,
            ),
        });
      }
    }
    function addColleagues(scene, view, time, elapsed) {
      const { offsetX, offsetY, scale } = view;
      const here = room?.id === "experience";
      for (const pin of officePins) pin.hidden = !here;
      if (!here) return;
      // Everyone waits while the player reads, and stands still without animations.
      const reading = document.querySelector(
        "dialog[open], .portfolio-window.is-open",
      );
      const moving = animationsEnabled && !reading;
      if (moving)
        office.move(elapsed / 1000, { x: hero.x / size, y: hero.y / size });
      const unit = scale * personScale;
      const near = nearbyColleague();
      for (const [index, person] of office.people.entries()) {
        const walking = person.walking && animationsEnabled;
        const step = moving ? Math.floor(time / 110) % 6 : 0;
        const x = offsetX + (person.x * size + 8) * scale;
        const top = Math.round(
          offsetY + (person.y * size + 15) * scale - 31 * unit,
        );
        const picture = colleaguePictures.get(
          person.sprite === traveler ? spareColleague : person.sprite,
        );
        scene.push({
          x: person.x * size,
          y: person.y * size,
          ...personSize,
          draw: () =>
            context.drawImage(
              picture,
              (walking ? person.column * 6 + step : person.column) * 16,
              walking ? 64 : 0,
              16,
              32,
              Math.round(x - 8 * unit),
              top,
              16 * unit,
              32 * unit,
            ),
        });
        const pin = officePins[index];
        pin.style.left = `${x}px`;
        pin.style.top = `${labelTop(view, x, top + 2 * unit)}px`;
        const label =
          person === near ? `${person.name} · Talk (E / A)` : person.name;
        if (pin.textContent !== label) pin.textContent = label;
      }
    }
    function addStreetLife(
      scene,
      { offsetX, offsetY, scale, width, height },
      time,
    ) {
      if (room || !motion) return;
      const inView = ({ x, y }) =>
        offsetX + (x + 70) * scale > 0 &&
        offsetX + (x - 60) * scale < width &&
        offsetY + (y + 70) * scale > 0 &&
        offsetY + (y - 60) * scale < height;
      const now = motion.streetLife(time);
      for (const { x, y, column, row } of now.people.filter(inView)) {
        const unit = scale * personScale;
        const draw = () =>
          context.drawImage(
            motion.peoplePicture,
            column * 16,
            row * 32,
            16,
            32,
            Math.round(offsetX + (x + 8) * scale - 8 * unit),
            Math.round(offsetY + (y + 15) * scale - 31 * unit),
            Math.round(16 * unit),
            Math.round(32 * unit),
          );
        scene.push({ x, y, ...personSize, draw });
      }
      const side = motion.carPicture.naturalWidth / 4;
      for (const { x, y, column, row, bottom } of now.cars.filter(inView)) {
        const draw = () =>
          context.drawImage(
            motion.carPicture,
            column * side,
            row * side,
            side,
            side,
            Math.round(offsetX + (x - side / 2) * scale),
            Math.round(offsetY + (y - side / 2) * scale),
            Math.round(side * scale),
            Math.round(side * scale),
          );
        scene.push({
          x: x - size / 2,
          y: y + bottom - size,
          reach: side / 2,
          tall: bottom + side / 2,
          draw,
        });
      }
    }
    // Whoever stands lower on the screen is closer to the viewer. Objects in front of someone are drawn over them.
    function paintScene(scene, { offsetX, offsetY, scale }, roomImage, time) {
      scene.sort((a, b) => a.y - b.y);
      for (const someone of scene) {
        someone.draw();
        if (roomImage) paintFurniture(someone, offsetX, offsetY, scale);
        else if (motion) paintCover(someone, time, offsetX, offsetY, scale);
      }
    }
    function placePins(view, roomImage) {
      const { offsetX, offsetY, scale, width, height } = view;
      for (let i = 0; i < destinations.length; i++) {
        const stop = destinations[i];
        const x = offsetX + (stop.x + (stop.width ?? 1) / 2) * size * scale;
        const y = offsetY + stop.y * size * scale;
        pins[i].hidden =
          Boolean(room) || x < 32 || x > width - 32 || y < 32 || y > height;
        if (!pins[i].hidden) {
          pins[i].style.left = `${x}px`;
          const lift = stop === baitShop ? 52 : stop.room ? 32 : 8;
          pins[i].style.top = `${labelTop(view, x, y - lift * scale)}px`;
        }
      }
      for (const { display, pin } of displayPins) {
        pin.hidden = !roomImage || !rooms[room.id].displays.includes(display);
        if (pin.hidden) continue;
        const x = offsetX + (display.x * size + 8) * scale;
        pin.style.left = `${x}px`;
        pin.style.top = `${labelTop(view, x, offsetY + (display.y * size - 17) * scale)}px`;
        const label =
          distanceTo(display) <= 1 ? `${display.label} · E / A` : display.label;
        if (pin.textContent !== label) pin.textContent = label;
      }
    }
    function drawMinimap() {
      mini.drawImage(miniBackdrop, 0, 0);
      const suggested = suggestedStop();
      if (suggested) {
        const x = Math.round(miniX + suggested.x * size * miniScale);
        const y = Math.round(miniY + suggested.y * size * miniScale);
        mini.fillStyle = "#1b2838";
        mini.fillRect(x - 5, y - 5, 10, 10);
        mini.fillStyle = "#ff8f6b";
        mini.fillRect(x - 3, y - 3, 6, 6);
      }
      mini.fillStyle = "#f4dc8b";
      const miniHeroX = (room ? room.x * size : hero.x) * miniScale;
      const miniHeroY = (room ? room.y * size : hero.y) * miniScale;
      mini.beginPath();
      mini.arc(miniX + miniHeroX, miniY + miniHeroY, 3, 0, Math.PI * 2);
      mini.fill();
    }
    function openTown() {
      ready = true;
      get("perf-ready").textContent = `${Math.round(performance.now())} ms`;
      get("town-game").inert = false;
      get("town-loading").classList.add("is-done");
      setTimeout(() => {
        get("town-loading").hidden = true;
      }, 300);
      beginArrival();
      if (!navigator.connection?.saveData && "requestIdleCallback" in window) {
        requestIdleCallback(() => {
          for (const stop of stops) fetchRoom(stop).catch(() => {});
        });
      }
    }
    let previous;
    let camera;
    let accumulator = 0;
    function frame(time) {
      if (time + 0.5 < nextFrame) {
        requestAnimationFrame(frame);
        return;
      }
      // Carry fractional time forward on displays whose refresh rate differs from the cap.
      if (time - nextFrame >= frameInterval) nextFrame = time;
      nextFrame += frameInterval;
      measureFrame(time, previous);
      showEnding();
      const elapsed = Math.min(time - (previous ?? time), 80);
      accumulator += elapsed * (speedKeys.size ? 1.65 : 1);
      previous = time;
      const oldX = hero.x;
      const oldY = hero.y;
      while (accumulator >= 1000 / walkRate) {
        step();
        accumulator -= 1000 / walkRate;
      }
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const dpr = window.devicePixelRatio || 1;
      const backingWidth = Math.round(width * dpr);
      const backingHeight = Math.round(height * dpr);
      if (canvas.width !== backingWidth || canvas.height !== backingHeight) {
        canvas.width = backingWidth;
        canvas.height = backingHeight;
      }
      if (flight) {
        flight.started ??= time;
        portfolioFlight.paintStage(context, {
          width,
          height,
          dpr,
          map: lower,
          plane: flight.plane,
          stage: flight.stage,
          // Without animations every stage shows its last picture.
          passed: animationsEnabled ? time - flight.started : 1e6,
          time: animationsEnabled ? time : 0,
          still: !animationsEnabled,
        });
        requestAnimationFrame(frame);
        return;
      }
      const roomImage = room && roomImages.get(room.id);
      if (roomImage) camera = undefined;
      else {
        const target = outdoorCamera(width, height);
        if (!camera || !animationsEnabled) camera = target;
        else {
          const ease = 1 - Math.exp(-elapsed / 155);
          camera.scale += (target.scale - camera.scale) * ease;
          camera.x += (target.x - camera.x) * ease;
          camera.y += (target.y - camera.y) * ease;
        }
      }
      const scale = roomImage ? walkingScale() : camera.scale;
      const space = roomSpace();
      const offsetX = Math.round(
        roomImage
          ? roomOffset(
              width,
              roomImage.naturalWidth * scale,
              width / 2 - (hero.x + 8) * scale,
              space.left,
              space.right,
            )
          : sceneOffset(
              width,
              lower.naturalWidth * scale,
              width / 2 - (hero.x + 8 + camera.x) * scale,
            ),
      );
      const offsetY = Math.round(
        roomImage
          ? roomOffset(
              height,
              roomImage.naturalHeight * scale,
              height * 0.5 - (hero.y + 8) * scale,
              space.top,
              space.bottom,
            )
          : sceneOffset(
              height,
              lower.naturalHeight * scale,
              height * 0.57 - (hero.y + 8 + camera.y) * scale,
            ),
      );
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = false;
      const view = { offsetX, offsetY, scale, width, height };
      drawBackground(view, roomImage);
      const art = roomImage || lower;
      context.drawImage(
        art,
        offsetX,
        offsetY,
        art.naturalWidth * scale,
        art.naturalHeight * scale,
      );
      const motionTime = animationsEnabled ? time : 0;
      if (motion && !roomImage && animationsEnabled)
        paintMotion(time, offsetX, offsetY, scale, width, height);
      positionRoomLogos(
        roomImage ? room.id : undefined,
        offsetX,
        offsetY,
        art.naturalWidth * scale,
        art.naturalHeight * scale,
      );
      const scene = [];
      addStatues(scene, view);
      addStreetLife(scene, view, motionTime);
      addGuides(scene, view, motionTime);
      addRoomProps(scene, view);
      addResidents(scene, view);
      addColleagues(scene, view, time, elapsed);
      const moving = Boolean(
        hero.remaining || hero.x !== oldX || hero.y !== oldY,
      );
      scene.push({
        x: hero.x,
        y: hero.y,
        ...personSize,
        draw: () =>
          paintHero(
            time,
            offsetX,
            offsetY,
            scale,
            selectedAvatar ?? player,
            moving,
          ),
      });
      // What stands in front of someone shows the same moment as the moving tiles, which are not repainted every frame.
      const coverTime = animationsEnabled ? motionPainted : 0;
      paintScene(scene, view, roomImage, coverTime);
      placePins(view, roomImage);
      drawMinimap();
      if (!ready) openTown();

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const peopleFiles = [
    ...guides.map((guide) => guide.sprite),
    ...residents.map((person) => person.sprite),
    "fishing.png",
    "crafts.png",
  ];
  const startupAssets = [
    [scenePath + street.image, street.webImage, 6],
    [`${characterPath}Noor.png`],
    [`${scenePath}grass.png`],
    ...peopleFiles.map((file) => [characterPath + file]),
  ];
  // The battery fills with what has really loaded. It only shows when loading takes a moment.
  const batteryDelay = 200; // The same delay as .loader-inner in hud.css.
  const bars = [...loadingProgress.children];
  const totalWeight = startupAssets.reduce(
    (sum, [, , weight = 1]) => sum + weight,
    0,
  );
  let loadedWeight = 0;
  function addProgress(weight) {
    loadedWeight += weight;
    const share = loadedWeight / totalWeight;
    bars.forEach((bar, i) =>
      bar.classList.toggle(
        "is-full",
        i < Math.floor(share * bars.length + 0.001),
      ),
    );
    loadingProgress.setAttribute("aria-valuenow", Math.round(share * 100));
  }

  // index.html starts downloading the big map picture before anything else. Follow that download for the battery.
  async function readStreetDownload(weight) {
    const response = await window.streetDownload;
    if (!response?.ok || !response.body)
      throw new Error("Could not download the map");
    const total = Number(response.headers.get("content-length"));
    const reader = response.body.getReader();
    const parts = [];
    let counted = 0;
    try {
      for (
        let part = await reader.read();
        !part.done;
        part = await reader.read()
      ) {
        parts.push(part.value);
        const next = total
          ? Math.min(weight - counted, (part.value.length / total) * weight)
          : 0;
        counted += next;
        addProgress(next);
      }
      return await loadImage(
        URL.createObjectURL(new Blob(parts, { type: "image/webp" })),
      );
    } finally {
      addProgress(-counted);
    }
  }

  Promise.all(
    startupAssets.map(([fallback, optimized, weight = 1], index) => {
      const usual = () =>
        optimized
          ? loadImage(scenePath + optimized).catch(() => loadImage(fallback))
          : loadImage(fallback);
      const request =
        index === 0 && window.streetDownload
          ? readStreetDownload(weight).catch(usual)
          : usual();
      return request.then((image) => {
        addProgress(weight);
        return image;
      });
    }),
  )
    .then(async (images) => {
      // Let a visible battery be seen full for a moment.
      if (performance.now() > batteryDelay + 50)
        await new Promise((resolve) => setTimeout(resolve, 150));
      return images;
    })
    .then(([lower, player, grass, ...images]) => {
      const people = new Map(peopleFiles.map((file, i) => [file, images[i]]));
      start(lower, player, grass, people);
      loadMotion().catch((error) => console.warn(error.message));
    })
    .catch((error) => {
      console.error(error);
      window.showTownLoadError();
    });
})();
