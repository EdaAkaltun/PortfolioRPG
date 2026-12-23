(() => {
  const get = id => document.getElementById(id);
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
  const avatarPath = "characters/Amelia.png";
  const originalSprites = "characters/";
  const guides = [
    { name: "Cedric", x: 116, y: 50, sprite: "Adam.png", message: "Hey, Eda! Remember our Glass Aurora Observatory at TU Delft? We could’ve picked a nice flat field. We picked a waterfall in Iceland. I still love those renders you made." },
    { name: "Lena", x: 115, y: 128, sprite: "Amelia.png", message: "Eda, you made it! I work here now, so of course I had to invite you. Remember how we used to sit in the courtyard here at TU Delft, right under that little tower? Let’s go in and have lunch!" },
    { name: "Xiaopan", x: 171, y: 77, sprite: "Bob.png", message: "Hey, Eda! I’m going to be the very best at building performance, just you wait. Remember the schoolwork we did on it together? Meet me at the Building performance bench in Skills sometime." },
  ].map(guide => {
    const [x, y] = street.guidePositions?.[guide.name] ?? [guide.x, guide.y];
    return { ...guide, x, y };
  });
  const destinations = [landmarks[0], ...stops, ...landmarks.slice(1)];
  const scenicViews = {
    station: { radius: 11, width: 700, height: 560, shiftX: 0, shiftY: -165 },
    forest: { radius: 9, width: 440, height: 400, shiftX: -90, shiftY: 20 },
    beach: { radius: 10, width: 560, height: 420, shiftX: 60, shiftY: 0 },
    "kuwait-towers": { radius: 10, width: 500, height: 540, shiftX: 0, shiftY: -190 },
    harbor: { radius: 11, width: 620, height: 420, shiftX: 0, shiftY: 100 },
    pier: { radius: 18, width: 900, height: 480, shiftX: 300, shiftY: -30 },
    waterpark: { radius: 9, width: 500, height: 440, shiftX: 130, shiftY: 0 },
    airport: { radius: 13, width: 800, height: 480, shiftX: 40, shiftY: -150 },
    lighthouse: { radius: 9, width: 440, height: 460, shiftX: 0, shiftY: -110 },
    windmill: { radius: 12, width: 800, height: 560, shiftX: -110, shiftY: -70 },
    court: { radius: 9, width: 400, height: 440, shiftX: 0, shiftY: -130 },
    about: { radius: 10, width: 560, height: 400, shiftX: -40, shiftY: -100 },
    projects: { radius: 10, width: 440, height: 480, shiftX: 0, shiftY: -150 },
    skills: { radius: 10, width: 500, height: 460, shiftX: -90, shiftY: -130 },
    education: { radius: 14, width: 1000, height: 620, shiftX: 0, shiftY: -120 },
    experience: { radius: 10, width: 460, height: 440, shiftX: -20, shiftY: -120 },
  };
  const talk = get("town-talk");
  const intro = get("town-intro");
  const thought = get("town-thought");
  const exhibitDialog = get("town-exhibit");
  let prepareWorldMap;
  const logoLayer = get("room-logos");
  let logoRoom;
  const displayPins = Object.values(rooms).flatMap(room => room.displays.map(display => {
    const pin = document.createElement("span");
    pin.className = "town-pin display-pin";
    pin.hidden = true;
    get("town-pins").append(pin);
    return { display, pin };
  }));
  const startGuide = get("start-guide");
  const avatars = {
    "Amelia.png": ["Amelia", avatarPath],
    "Adam.png": ["Adam", "characters/Adam.png"],
    "Alex.png": ["Alex", "characters/Alex.png"],
    "Bob.png": ["Bob", "characters/Bob.png"],
    "Scout1.png": ["Scout 1", "characters/Scout1.png"],
    "Scout2.png": ["Scout 2", "characters/Scout2.png"],
    "Scout3.png": ["Scout 3", "characters/Scout3.png"],
    "Scout4.png": ["Scout 4", "characters/Scout4.png"],
    "Courier1.png": ["Courier 1", "characters/Courier1.png"],
    "Courier2.png": ["Courier 2", "characters/Courier2.png"],
    "Skeleton.png": ["Skeleton", "characters/Skeleton.png"],
    "Zombie.png": ["Zombie", "characters/Zombie.png"],
  };
  const hero = { x: street.spawn[0] * size, y: street.spawn[1] * size, direction: "down", remaining: 0 };
  const vectors = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const keys = { ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
    ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };
  const held = new Map();
  const speedKeys = new Set();
  const readPreference = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const savePreference = (key, value) => {
    try { localStorage.setItem(key, value); } catch { /* The game still works without storage. */ }
  };
  const questStorageKey = "portfolioTownQuests";
  // The story in five quests. Each step has a place on the map, a hint for the quest log and a thought for Eda.
  const quests = {
    lunch: {
      done: "Right where I used to study. I remember that now.",
      steps: {
        Lena: { place: "education", hint: "Meet Lena outside TU Delft Architecture (Education). She works there now.",
          thought: "Lena’s waiting outside TU Delft Architecture, where she works now. It’s marked Education on the World Map." },
        education: { place: "education", hint: "Go inside for lunch. The entrance is just left of Lena.",
          thought: "Lena’s expecting me for lunch. The main entrance of Education is just left of her." },
        school: { place: "education", hint: "Look at one of my schools or my thesis in Education.",
          thought: "I should look at my schools and my thesis in Education. That might bring something back." },
      },
    },
    work: {
      done: "I remember my work, my internships and my volunteering.",
      steps: {
        Omar: { place: "fishing", hint: "Say hi to Omar at the Bait Shop by the harbor.",
          thought: "Omar’s outside the Bait Shop by the harbor. I should say hi before work." },
        IGG: { place: "experience", hint: "Head to work at IGG (Experience), west of Projects.",
          thought: "Time for work. IGG is the round white office just west of Projects. It’s marked Experience on the World Map." },
        work: { place: "experience", hint: "Open the Work desk in Experience.",
          thought: "I still have to look at the Work desk at IGG. It’s marked Experience on the World Map." },
        internship: { place: "experience", hint: "Open the Internships display in Experience.",
          thought: "My internships are on display at IGG too. It’s marked Experience on the World Map." },
        volunteering: { place: "experience", hint: "Open the Volunteering display in Experience.",
          thought: "There’s a Volunteering display at IGG. It’s marked Experience on the World Map." },
      },
    },
    projects: {
      done: "Glass Aurora and Parshade. We really made those.",
      steps: {
        Cedric: { place: "station", hint: "Ask Cedric about Projects, just east of Den Haag HS.",
          thought: "Cedric and I made projects together. I’ll look just east of Den Haag HS, or go straight to Projects in the stacked green houses." },
        structural: { place: "projects", hint: "Find Glass Aurora in Projects, at the back on the right.",
          thought: "Cedric and I made the Glass Aurora Observatory. It’s in Projects, at the back of the big hall on the right." },
        bucky: { place: "projects", hint: "Find Parshade in the big hall of Projects.",
          thought: "Parshade is another project I made with Cedric. It’s in the big hall in Projects." },
      },
    },
    skills: {
      done: "Building performance. My hands do remember.",
      steps: {
        Xiaopan: { place: "pier", hint: "Ask Xiaopan about Skills, just west of the pier.",
          thought: "Xiaopan knows all about building performance. I’ll look just west of the pier, or go straight to Skills in the yellow Cube Houses." },
        performance: { place: "skills", hint: "Open the Building performance bench in Skills.",
          thought: "Xiaopan and I did schoolwork on building performance. That bench is in Skills, at the back in the middle." },
      },
    },
    about: {
      done: "I’m Eda Akaltun. I remember.",
      steps: {
        about: { place: "about", hint: "Find About, in the red-brick houses by the Keukenhof ponds.",
          thought: "One of the red-brick houses by the Keukenhof ponds is marked About. Is that where I live?" },
        profile: { place: "about", hint: "Open the Profile display in About.",
          thought: "The Profile display in the About house should tell me who I am." },
      },
    },
  };
  const questSteps = Object.assign({}, ...Object.values(quests).map(quest => quest.steps));
  let savedQuests;
  try { savedQuests = JSON.parse(readPreference(questStorageKey)); } catch { savedQuests = null; }
  // Progress from before the story quests was saved per kind of step.
  const savedList = name => Array.isArray(savedQuests?.[name]) ? savedQuests[name] : [];
  const visited = new Set(savedList("buildings").filter(id => stops.some(stop => stop.id === id)));
  const stepsDone = new Set([
    ...savedList("steps"), ...savedList("guides"), ...savedList("experience"),
    ...[...visited].map(id => id === "experience" ? "IGG" : id),
  ].filter(step => Object.hasOwn(questSteps, step)));
  const storyComplete = () => stepsDone.size === Object.keys(questSteps).length;
  let justLeft;
  // The next step is somewhere else than the building Eda just walked out of, unless nothing else is left.
  function nextStep() {
    const open = Object.keys(questSteps).filter(step => !stepsDone.has(step));
    return open.find(step => questSteps[step].place !== justLeft) ?? open[0];
  }
  function renderQuests() {
    let completed = 0;
    const next = nextStep();
    for (const [id, { steps, done: finished }] of Object.entries(quests)) {
      const names = Object.keys(steps);
      const count = names.filter(step => stepsDone.has(step)).length;
      const done = count === names.length;
      const entry = get("quest-" + id);
      entry.classList.toggle("complete", done);
      entry.classList.toggle("current", names.includes(next));
      entry.querySelector("span").textContent = done ? finished : steps[names.find(step => !stepsDone.has(step))].hint;
      entry.querySelector("progress").max = names.length;
      entry.querySelector("progress").value = count;
      entry.querySelector(".quest-count").textContent = (done ? "✓ " : "") + count + "/" + names.length;
      if (done) completed++;
    }
    get("quest-total").textContent = completed + "/" + Object.keys(quests).length;
  }
  function saveQuests() {
    savePreference(questStorageKey, JSON.stringify({ steps: [...stepsDone], buildings: [...visited] }));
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
  const roomThoughts = {
    about: "I’ll start with the Profile display. The other stands have my work summary and contact links.",
    projects: "University work is in the big hall ahead. My cost estimates are on the left and personal projects on the right.",
    skills: "Every bench shows one group of skills. The BIM bench is a good place to start.",
    education: "My schools stand along the back wall. My thesis on using IFC models to assess climate risks is in the middle.",
    experience: "The Work desk has my current role. My internships and volunteering have their own displays.",
  };
  function suggestNext() {
    const next = nextStep();
    say(next ? questSteps[next].thought : "I found everyone and I remember who I am. Time for a walk along the pier.");
  }
  // Answers to “Where should I go next?”. Lena is the guide for Education, Omar for Experience, Cedric for Projects
  // and Xiaopan for Skills. They point to their own building until its steps are done.
  const directions = {
    Lena: {
      own: ["education", "school"],
      tip: "Come inside, this is Education! Your schools are along the back wall and your thesis is in the middle.",
      projects: "You do look a little lost. Go to Projects, in the stacked green Zaandam houses. It’s all your own work in there. Cedric knows it best.",
      skills: "Try Skills, in the yellow Cube Houses next to Projects. Ask Xiaopan about it, he’s just west of the pier.",
    },
    Omar: {
      own: ["IGG"],
      tip: "To work! IGG is the round white office, marked Experience on your map. And after that, Projects is right next to it.",
      projects: "Projects is just east of IGG, in the stacked green houses. Go see your own work for once.",
      skills: "Skills. The yellow Cube Houses, right next to Projects. You can’t miss them.",
    },
    Cedric: {
      own: ["structural", "bucky"],
      tip: "To Projects! That’s the stacked green houses south of here. Look for Glass Aurora at the back of the big hall on the right. Our Parshade façade is in there too.",
      skills: "Try Skills, in the yellow Cube Houses next to Projects. Ask Xiaopan about it. He’s just west of the pier.",
    },
    Xiaopan: {
      own: ["performance"],
      tip: "Skills, of course! The yellow Cube Houses, west of here. The Building performance bench is at the back in the middle. Building physics, ventilation, energy: it’s all there.",
      projects: "Go to Projects, in the stacked green houses next to Skills. Cedric knows that place best. Look for Cedric by Den Haag HS.",
    },
  };
  function directionFrom(name) {
    const { own, tip, ...others } = directions[name];
    if (own.some(step => !stepsDone.has(step))) return tip;
    const next = ["projects", "skills"].find(id => others[id] && !visited.has(id));
    if (next) return others[next];
    if (!stepsDone.has("about")) return "Have you been home yet? Go to About, in the red-brick houses by the Keukenhof ponds.";
    return "You’ve seen the big ones already. Take a walk out on the pier, or go and see the flowers at the Keukenhof.";
  }
  function showGuide(name, message) {
    get("guide-name").textContent = name;
    get("guide-message").textContent = message;
    get("explore-reply").hidden = false;
    resetKeys();
    talk.showModal();
  }
  const landmarkThoughts = {
    station: "This is Den Haag HS. The NS trains leave from the platforms behind it.",
    forest: "The boulevard runs from the woods all the way down to the harbor.",
    beach: "I can walk along the sand, or take the boulevard to the pier.",
    harbor: "From the quay I can see the fishing boats and the red lighthouse across the basin.",
    pier: "The Scheveningen pier has a Ferris wheel halfway and a bungy tower at the end.",
    fishing: "The bait shop is on the harbor quay by the Kuwait Towers.",
    "kuwait-towers": "The Kuwait Towers bring a little of Kuwait to the waterfront.",
    waterpark: "Slides, a pool and a playground, right behind the Kuwait Towers.",
    airport: "That’s Schiphol. Several of my aviation projects are on display at the Projects gallery.",
    lighthouse: "The red lighthouse stands at the end of the harbor’s south quay.",
    windmill: "The windmill overlooks the flower gardens, just like at the Keukenhof.",
    court: "There’s always a game going on at the basketball court.",
  };
  let thoughtTimeout;
  function say(line) {
    clearTimeout(thoughtTimeout);
    get("thought-line").textContent = line;
    thought.hidden = false;
    thoughtTimeout = setTimeout(() => { thought.hidden = true; }, 6500);
  }

  const key = (x, y) => x + "," + y;
  const entrances = new Map(stops.flatMap(stop =>
    Array.from({ length: stop.width }, (_, step) => [key(stop.x + step, stop.y), stop])));
  const guideCells = new Set(guides.map(guide => key(guide.x, guide.y)));
  // Promenade decorations are runtime sprites. The Tiled background stays intact.
  const pokemonCredit = "Pokémon © Nintendo / Creatures Inc. / GAME FREAK inc.";
  const statues = [
    { name: "Hatsune Miku", x: 174, y: 49, credit: "Hatsune Miku © Crypton Future Media, Inc. 2007",
      line: "A tiny speaker in the base plays a tune. I know every word. How can I remember a song but forget my own name?" },
    { name: "Mudkip", x: 168, y: 49, credit: pokemonCredit,
      line: "Mud… kip! There’s a little puddle at its feet. It hasn’t rained all day." },
    { name: "Dialga", x: 165, y: 49, credit: pokemonCredit,
      line: "For a second, the waves roll backwards. Was that you?" },
    { name: "Piplup", x: 171, y: 49, credit: pokemonCredit,
      line: "Pip-lup! A trail of tiny footprints leads from the water to the pedestal. How did a statue get here on its own?" },
  ];
  for (const statue of statues) guideCells.add(key(statue.x, statue.y));
  const nearbyStatue = () => statues.find(item => Math.hypot(hero.x / size - item.x, hero.y / size - item.y) <= 1.5);
  const baitShop = landmarks.find(place => place.id === "fishing");
  const shopkeeper = baitShop && { x: baitShop.x, y: baitShop.y - 1 };
  if (shopkeeper) guideCells.add(key(shopkeeper.x, shopkeeper.y));
  const guidePins = guides.map(guide => {
    const pin = document.createElement("span");
    pin.className = "town-pin guide-pin";
    pin.textContent = guide.name;
    get("town-pins").append(pin);
    return pin;
  });
  // Modern Interiors residents, separate from the interactive guides.
  const family = [
    { role: "father", sprite: "Bob.png", x: 7, y: 6 },
    { role: "mother", sprite: "Amelia.png", x: 12, y: 10 },
    { role: "brother", sprite: "Adam.png", x: 5, y: 9 },
  ];
  const occupied = (id, x, y) => id
    ? id === "about" && family.some(person => person.x === x && person.y === y)
    : guideCells.has(key(x, y));
  let room = null;
  let roomLoading = false;
  let roomRequest = 0;
  const roomImages = new Map();
  const roomFronts = new Map();
  const roomLoads = new Map();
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
    savePreference(positionKey, JSON.stringify({ roomId: room?.id ?? null, x, y, direction: hero.direction }));
  }
  window.addEventListener("pagehide", savePosition);
  document.addEventListener("visibilitychange", () => { if (document.hidden) savePosition(); });
  async function restorePosition() {
    let saved;
    try { saved = JSON.parse(readPreference(positionKey)); } catch { return; }
    if (!saved) return;
    const { roomId, x, y, direction } = saved;
    const stop = stops.find(item => item.id === roomId);
    if ((roomId !== null && !stop) || !Number.isInteger(x) || !Number.isInteger(y) ||
        !Object.hasOwn(vectors, direction) || occupied(roomId, x, y)) return;
    const scene = stop ? rooms[roomId] : street;
    if (scene.cells[y]?.[x] !== "." || (!stop && entrances.has(key(x, y)))) return;
    if (stop) {
      try { await fetchRoom(stop); } catch { outside(stop); return; }
      room = stop;
    }
    setPosition(x, y, direction);
  }
  get("restart-game").addEventListener("click", () => {
    if (!confirm("Start again? This clears your character, location and quest progress. Display settings will stay the same.")) return;
    restarting = true;
    try {
      for (const name of [arrivalKey, positionKey, questStorageKey, messageKey, endingKey, "portfolioTownStartGuide"]) localStorage.removeItem(name);
    } catch { /* No saved game when storage is disabled. */ }
    location.reload();
  });
  const nextLine = get("story-next");
  const lines = [
    ["Schiphol · Arrivals", "The wheels hit the runway. I remember that much. How did I get outside the terminal?", "Look around"],
    ["A moment ago…", "There was a ring of light in the clouds. The pilot went quiet. Did we fly through a portal?", "Continue"],
    ["Schiphol · Arrivals", "My reflection in the glass moves when I do. But that face… it belongs to someone else.", "Check my pockets"],
    ["In my pocket", "I pull a little book from my pocket. Burgundy leather, worn smooth at the corners. A passport.", "Open passport"],
    ["Passport", "That’s the face in the glass. And the name underneath… Eda Akaltun. Is that who I am now?", "Continue"],
    ["Eda", "Bzzzt. Something’s vibrating in my other pocket. My phone?", "Pick up phone"],
    ["Eda", "Lena… I was supposed to meet her! Maybe she knows what happened to me.", "Go meet Lena"],
  ];
  let traveler;
  let sceneIndex = -1;
  function showScene(index, returning = false) {
    sceneIndex = index;
    savePreference(arrivalKey, JSON.stringify({ traveler, index }));
    if (index === lines.length) {
      get("town-game").classList.remove("arriving");
      startGuide.hidden = !returning || readPreference("portfolioTownStartGuide") === "seen";
      intro.close();
      canvas.focus({ preventScroll: true });
      if (!returning) {
        say("I’ll find Lena outside TU Delft Architecture. It’s marked Education on the World Map.");
        setTimeout(() => {
          if (readPreference("portfolioTownStartGuide") !== "seen") startGuide.hidden = false;
        }, 6600);
      }
      return;
    }
    get("traveler-choice").hidden = true;
    get("passport-cover").hidden = index !== 3;
    get("passport").hidden = index !== 4;
    get("arrival-phone").hidden = index !== 6;
    intro.dataset.stage = [3, 4, 6].includes(index) ? "item" : "arrival";
    const [title, copy, action] = lines[index];
    get("story-title").textContent = title;
    get("story-copy").textContent = copy;
    nextLine.textContent = action;
    nextLine.focus({ preventScroll: true });
  }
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
      document.documentElement.style.setProperty("--character-sprite", 'url("' + image.src + '")');
      get("story-title").textContent = name;
      nextLine.disabled = false;
      return true;
    } catch {
      if (traveler === id) get("story-title").textContent = "Couldn’t load this character. Try again.";
      return false;
    }
  }
  async function beginArrival() {
    let saved;
    try { saved = JSON.parse(readPreference(arrivalKey)); } catch { saved = null; }
    intro.showModal();
    if (saved && Object.hasOwn(avatars, saved.traveler) &&
        Number.isInteger(saved.index) && saved.index >= 0 && saved.index <= lines.length) {
      get("traveler-choice").hidden = true;
      get("story-title").textContent = "Returning to Schiphol…";
      if (await chooseTraveler(saved.traveler)) {
        if (saved.index === lines.length) await restorePosition();
        showScene(saved.index, true);
        if (saved.index === lines.length) {
          if (readPreference(messageKey) === "pending") showOmarText();
          else if (!room && startGuide.hidden && !storyComplete()) suggestNext();
        }
      }
      else {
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
      portrait.style.backgroundImage = 'url("' + url + '")';
      button.append(portrait);
      button.addEventListener("click", () => chooseTraveler(id));
      get("travelers").append(button);
    }
    get("travelers").firstElementChild.focus();
  }
  intro.addEventListener("cancel", event => event.preventDefault());
  nextLine.addEventListener("click", () => {
    if (selectedAvatar) showScene(sceneIndex + 1);
  });
  intro.addEventListener("keydown", event => {
    if (event.repeat && ["Enter", "Space", "KeyE"].includes(event.code)) event.preventDefault();
    else if (event.code === "KeyE") nextLine.click();
  });
  const imageLoads = new Map();
  function loadImage(path) {
    if (imageLoads.has(path)) return imageLoads.get(path);
    const request = new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Could not load " + path));
      image.src = path;
    }).catch(error => {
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
    }
    else if (stop === baitShop) setPosition(stop.x + 1, stop.y, "left");
    else setPosition(stop.x, stop.y, "down");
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

  function fetchRoom(stop) {
    if (!roomLoads.has(stop.id)) {
      const { image: picture, frontImage } = rooms[stop.id];
      roomLoads.set(stop.id, Promise.all([
        loadImage(scenePath + picture),
        frontImage && loadImage(scenePath + frontImage),
      ]).then(([image, front]) => {
        roomFronts.set(stop.id, front);
        roomImages.set(stop.id, image);
        return image;
      }).catch(error => {
        roomLoads.delete(stop.id);
        throw error;
      }));
    }
    return roomLoads.get(stop.id);
  }

  async function enter(stop) {
    if (roomLoading) return;
    const request = ++roomRequest;
    if (!roomImages.has(stop.id)) {
      roomLoading = true;
      resetKeys();
      status.textContent = "Loading " + stop.room + "…";
      status.hidden = false;
      try {
        await fetchRoom(stop);
      } catch {
        if (request === roomRequest) {
          roomLoading = false;
          status.textContent = "Could not load the room. Press E or A to try again.";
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

  const pins = destinations.map(stop => {
    const pin = document.createElement("span");
    pin.className = "town-pin";
    pin.textContent = stop.room ? "↓ " + stop.title : stop.title;
    get("town-pins").append(pin);
    return pin;
  });

  const worldControls = new Map();
  for (const stop of destinations) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = stop.title;
    button.setAttribute("aria-label", "Travel to " + stop.title);
    const hotspot = button.cloneNode(true);
    button.className = "town-link";
    const [x, y, width, height] = stop.area;
    hotspot.style.left = x / street.width * 100 + "%";
    hotspot.style.top = y / street.height * 100 + "%";
    hotspot.style.width = width / street.width * 100 + "%";
    hotspot.style.height = height / street.height * 100 + "%";
    const travel = () => {
      world.close();
      outside(stop);
    };
    for (const control of [button, hotspot]) {
      control.addEventListener("click", travel);
      control.addEventListener("pointerenter", () => hotspot.classList.add("highlight"));
      control.addEventListener("pointerleave", () => hotspot.classList.remove("highlight"));
      control.addEventListener("focus", () => hotspot.classList.add("highlight"));
      control.addEventListener("blur", () => hotspot.classList.remove("highlight"));
    }
    worldControls.set(stop, [button, hotspot]);
    get("world-hotspots").append(hotspot);
    get(stop.room ? "world-buildings" : "world-landmarks").append(button);
  }

  function suggestedStop() {
    const next = nextStep();
    return next && destinations.find(stop => stop.id === questSteps[next].place);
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
        control.setAttribute("aria-label", "Travel to " + stop.title + (stop === suggested ? " (suggested next)" : ""));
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
    showPortfolioContent(results, portfolio => {
      results.innerHTML = portfolio.sections[display.target];
      if (!results.childElementCount || !exhibitDialog.open) return;
      const [section, part] = display.target.split("/");
      recordStep(section === "education" ? "school" : section === "about" ? "profile" : part);
    });
    resetKeys();
    exhibitDialog.showModal();
    exhibitDialog.scrollTop = 0;
  }

  document.addEventListener("toggle", event => {
    const detail = event.target;
    if (!detail.open || !detail.matches("#panel-projects .case-study-disclosure")) return;
    const route = detail.closest("[data-project-route]")?.dataset.projectRoute;
    if (route === "projects_stuctural.html") recordStep("structural");
    if (route === "projects_bucky.html") recordStep("bucky");
  }, true);

  get("exhibit-close").addEventListener("click", () => exhibitDialog.close());
  exhibitDialog.addEventListener("close", () => {
    get("exhibit-results").replaceChildren();
    canvas.focus({ preventScroll: true });
  });

  function showOmarText() {
    get("explore-reply").hidden = true;
    get("guide-name").textContent = "Messages · Omar";
    get("guide-message").textContent = "Hey, enjoy lunch with Lena! I stopped by the Bait Shop for a few hooks. Come say hi before work? I’m right outside.";
    talk.classList.add("phone-message");
    talk.addEventListener("close", () => {
      talk.classList.remove("phone-message");
      savePreference(messageKey, "read");
      say(stepsDone.has("education") ? questSteps.Omar.thought
        : "Lunch first. The main entrance is just left of Lena. After that, Omar’s at the Bait Shop by the harbor.");
    }, { once: true });
    talk.showModal();
  }

  // Closing a conversation leaves Eda with one clear next step.
  function suggestAfterTalk(topics) {
    talk.addEventListener("close", () => {
      if (storyComplete()) return;
      const next = topics.find(step => !stepsDone.has(step));
      if (next) say(questSteps[next].thought);
      else suggestNext();
    }, { once: true });
  }

  function interact() {
    if (!ready || world.open || exhibitDialog.open || intro.open) return;
    if (talk.open) {
      talk.close();
      return;
    }
    if (room) {
      const display = rooms[room.id].displays.find(item => distanceTo(item) <= 1);
      if (display) showExhibit(display);
      return;
    }
    const stop = stops.find(stop => hero.x >= stop.x * size && hero.x < (stop.x + stop.width) * size &&
      hero.y >= stop.y * size && hero.y <= (stop.y + 1) * size);
    if (stop) {
      enter(stop);
      return;
    }
    get("fishing-reply").hidden = true;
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
    if (shopkeeper && Math.hypot(hero.x / size - shopkeeper.x, hero.y / size - shopkeeper.y) <= 1.5) {
      get("fishing-reply").hidden = false;
      showGuide("Omar", "Hey, you. Shouldn’t you be working? IGG’s just west of Projects. Look for Experience on your map. I’ll be here… picking out one more lure.");
      recordStep("Omar");
      suggestAfterTalk(directions.Omar.own);
      return;
    }
    const guide = guides.find(guide =>
      Math.abs(hero.x / size - guide.x) + Math.abs(hero.y / size - guide.y) <= 1.25);
    if (guide) {
      dismissStartGuide();
      showGuide(guide.name, guide.message);
      if (guide.name === "Lena" && !stepsDone.has("Lena") && !stepsDone.has("Omar")) {
        savePreference(messageKey, "pending");
        talk.addEventListener("close", showOmarText, { once: true });
      } else suggestAfterTalk(directions[guide.name].own);
      recordStep(guide.name);
      return;
    }
    const landmark = landmarks.find(item => distanceTo(item) <= 1);
    if (landmark) {
      dismissStartGuide();
      say(landmarkThoughts[landmark.id]);
    }
  }

  // The closing words wait until every dialog and panel is closed, so they never interrupt reading.
  let endingShown = readPreference(endingKey) === "seen";
  function showEnding() {
    if (endingShown || !storyComplete() || roomLoading || sceneIndex !== lines.length) return;
    if (document.querySelector("dialog[open], .portfolio-window.is-open")) return;
    endingShown = true;
    savePreference(endingKey, "seen");
    thought.hidden = true;
    get("explore-reply").hidden = get("fishing-reply").hidden = true;
    get("guide-name").textContent = "Eda";
    get("guide-message").textContent = "I remember now. I’m Eda Akaltun, and all of this is mine. And in case I missed anything, I just realized there’s a portfolio website too! " +
      "I can click the buttons at the bottom to open every part right here, or the Portfolio link at the top right for the 2D version.";
    const game = get("town-game");
    game.classList.add("show-portfolio-links");
    talk.addEventListener("close", () => {
      setTimeout(() => game.classList.remove("show-portfolio-links"), 8000);
    }, { once: true });
    resetKeys();
    talk.showModal();
  }

  function goBack() {
    if (!ready || intro.open) return;
    const dialog = [world, exhibitDialog, talk, filter].find(item => item.open);
    if (dialog) {
      dialog.close();
      return;
    }
    const visible = [...document.querySelectorAll(".draggable:not(#panel-quest)")]
      .filter(panel => panel.style.display === "block")
      .sort((a, b) => Number(b.style.zIndex) - Number(a.style.zIndex));
    if (visible.length) visible[0].querySelector(".close-btn").click();
    else if (room) outside(room);
  }
  document.querySelector(".action-a").addEventListener("click", interact);
  document.querySelector(".action-b").addEventListener("click", goBack);
  get("fishing-reply").addEventListener("click", () => {
    get("fishing-reply").hidden = true;
    get("guide-message").textContent = "Already packed your favorite snacks and your rod. Same spot as always? I’ll meet you after your shift at IGG.";
    get("guide-close").focus();
  });
  get("explore-reply").addEventListener("click", () => {
    get("explore-reply").hidden = true;
    get("guide-message").textContent = directionFrom(get("guide-name").textContent);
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
      fullscreen.textContent = document.fullscreenElement ? "Exit fullscreen" : "Fullscreen";
    });
  }

  const mobile = matchMedia("(max-width: 850px), (max-height: 480px) and (pointer: coarse)");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const animationButton = get("animation-toggle");
  const animationKey = "portfolioTownAnimations";
  let animationPreference = readPreference(animationKey);
  let animationsEnabled;
  function updateAnimations() {
    animationsEnabled = animationPreference === null ? !reducedMotion.matches : animationPreference === "on";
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
  if ([...capSelect.options].some(option => option.value === savedCap)) capSelect.value = savedCap;
  let frameInterval = Number(capSelect.value) ? 1000 / Number(capSelect.value) : 0;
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
  document.addEventListener("visibilitychange", () => { sampleStart = undefined; });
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
    const fps = Math.round(frameCount * 1000 / duration);
    get("fps-value").textContent = fps;
    get("perf-rate").textContent = fps + " FPS";
    get("perf-average").textContent = (duration / frameCount).toFixed(1) + " ms";
    get("perf-slow").textContent = slowFrames + " / " + frameCount;
    const loadTime = performance.getEntriesByType("navigation")[0]?.loadEventEnd;
    if (loadTime) get("perf-load").textContent = Math.round(loadTime) + " ms";
    sampleStart = time;
    frameCount = slowFrames = 0;
  }
  if (mobile.matches) get("panel-quest").classList.add("collapsed");
  const mapPanel = minimap.closest(".minimap-panel");
  const spaceQuestBelowMap = () => {
    document.documentElement.style.setProperty("--quest-below-map", (mapPanel.getBoundingClientRect().bottom + 18) + "px");
  };
  new ResizeObserver(spaceQuestBelowMap).observe(mapPanel);
  window.addEventListener("resize", spaceQuestBelowMap);
  spaceQuestBelowMap();
  const fitPanel = panel => {
    if (mobile.matches || panel.id === "panel-quest" || panel.style.display !== "block") return;
    const box = panel.getBoundingClientRect();
    panel.style.left = Math.max(8, Math.min(box.left, innerWidth - box.width - 8)) + "px";
    panel.style.top = Math.max(8, Math.min(box.top, innerHeight - box.height - 60)) + "px";
  };
  const fitPanels = () => document.querySelectorAll(".draggable").forEach(fitPanel);
  document.addEventListener("click", event => {
    if (event.target.closest(".panel-toggle-btn, .tabs button")) fitPanels();
    const experienceTab = event.target.closest("#panel-experience .tabs button");
    if (experienceTab) recordStep(experienceTab.dataset.tab);
    if (event.target.closest('#panel-skills .tabs button[data-tab="expertise"]')) recordStep("performance");
    if (event.target.closest('[data-target="panel-experience"]')) recordOpenExperience();
  });
  document.addEventListener("portfolioPanelReady", event => {
    if (event.target.id === "panel-experience") recordOpenExperience();
  });
  function recordOpenExperience() {
    const panel = get("panel-experience");
    const activeTab = panel.querySelector(".tabs button.active");
    if (panel.style.display === "block" && activeTab) recordStep(activeTab.dataset.tab);
  }
  document.addEventListener("mouseup", fitPanels);
  document.addEventListener("focusin", event => {
    if (event.target.closest?.(".panel")) resetKeys();
  });
  window.addEventListener("resize", fitPanels);
  window.addEventListener("keydown", event => {
    if (performancePanel.open) {
      if (event.code === "KeyB") performancePanel.close();
      return;
    }
    if (!ready || intro.open || event.altKey || event.ctrlKey || event.metaKey || event.defaultPrevented) return;
    if (event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    if (event.code === "KeyB") {
      event.preventDefault();
      if (!event.repeat) goBack();
      return;
    }
    if (world.open || exhibitDialog.open || event.target.closest?.(".panel, #filter-settings")) return;
    if (talk.open && event.code !== "KeyE") return;
    if (event.code === "KeyE" && !event.repeat) interact();
    if (event.code.startsWith("Shift")) speedKeys.add(event.code);
    const direction = keys[event.code];
    if (!direction) return;
    event.preventDefault();
    if (!held.has(event.code)) held.set(event.code, direction);
  });
  window.addEventListener("keyup", event => {
    held.delete(event.code);
    speedKeys.delete(event.code);
  });
  window.addEventListener("blur", resetKeys);
  window.portfolioOverworldControls = {
    press(direction) { if (ready && !world.open && !intro.open) held.set(direction, direction); },
    release(direction) { held.delete(direction); },
  };
  for (const button of document.querySelectorAll(".walk-btn")) {
    button.addEventListener("keydown", event => {
      if (!["Space", "Enter"].includes(event.code)) return;
      event.preventDefault();
      window.portfolioOverworldControls.press(button.dataset.direction);
    });
    const release = () => window.portfolioOverworldControls.release(button.dataset.direction);
    button.addEventListener("keyup", release);
    button.addEventListener("blur", release);
  }

  function step() {
    if (world.open || talk.open || exhibitDialog.open || intro.open || roomLoading) return;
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
  let lastPlayer, lastColumn, lastRow;
  let walkStarted;
  function paintHero(time, x, y, scale, player, moving) {
    const direction = { right: 0, up: 1, left: 2, down: 3 }[hero.direction];
    moving = moving && animationsEnabled;
    walkStarted = moving ? walkStarted ?? time : undefined;
    // Modern sheets use row 0 for standing, row 1 for idle motion and row 2 for strides.
    const phase = moving ? Math.floor((time - walkStarted) / (speedKeys.size ? 68 : 85)) % 6 : 0;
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
    const spriteScale = 1.3 * scale;
    context.fillStyle = "#242b314d";
    context.beginPath();
    context.ellipse(center, feet - scale, 8 * scale, 3 * scale, 0, 0, Math.PI * 2);
    context.fill();
    context.drawImage(pose, Math.round(center - 10 * spriteScale), Math.round(feet - 33 * spriteScale),
      Math.round(pose.width * spriteScale), Math.round(pose.height * spriteScale));
  }

  function positionRoomLogos(roomId, x, y, width, height) {
    if (logoRoom !== roomId) {
      logoRoom = roomId;
      const room = rooms[roomId];
      const logos = room?.displays.flatMap(display => (display.logos ?? []).map((file, index, group) => {
        const image = document.createElement("img");
        const left = display.x * size + 8 - group.length * 14 + index * 28;
        image.src = "portfolio/assets/shared/logos/" + file;
        image.alt = "";
        image.style.left = left / (room.width * size) * 100 + "%";
        image.style.top = (display.logoTop ?? 8) / (room.height * size) * 100 + "%";
        return image;
      })) ?? [];
      logoLayer.replaceChildren(...logos);
      logoLayer.hidden = !logos.length;
      if (logos.length) {
        logoLayer.style.setProperty("--room-logo-width", 26 / (room.width * size) * 100 + "%");
        logoLayer.style.setProperty("--room-logo-height", 18 / (room.height * size) * 100 + "%");
      }
    }
    if (!roomId || logoLayer.hidden) return;
    logoLayer.style.left = x + "px";
    logoLayer.style.top = y + "px";
    logoLayer.style.width = width + "px";
    logoLayer.style.height = height + "px";
  }

  function sceneOffset(viewport, scene, desiredOffset) {
    if (scene < viewport) return (viewport - scene) / 2;
    return Math.max(viewport - scene, Math.min(0, desiredOffset));
  }

  // Rooms keep some space around them, so the controls do not cover their walls or exit.
  const roomSpace = () => mobile.matches
    ? { left: 24, right: 24, top: 250, bottom: 200 }
    : { left: 300, right: 260, top: 60, bottom: 130 };
  function roomOffset(viewport, scene, desiredOffset, before, after) {
    if (scene + before + after <= viewport) return before + (viewport - before - after - scene) / 2;
    return Math.max(viewport - after - scene, Math.min(before, desiredOffset));
  }

  // Redraw the furniture that stands closer to the viewer than the player does.
  const roomPieces = Object.fromEntries(Object.entries(rooms).map(([id, { front }]) =>
    [id, front ? front.split(";").map(piece => piece.split(",").map(Number)) : []]));
  function paintFurniture(offsetX, offsetY, scale) {
    const picture = roomFronts.get(room.id);
    if (!picture) return;
    for (const [x, y, wide, tall, base] of roomPieces[room.id]) {
      const near = x * size < hero.x + 40 && (x + wide) * size > hero.x - 24 &&
        y * size < hero.y + size && (y + tall) * size > hero.y - 32;
      if (!near || base * size <= hero.y) continue;
      context.drawImage(picture, x * size, y * size, wide * size, tall * size,
        offsetX + x * size * scale, offsetY + y * size * scale, wide * size * scale, tall * size * scale);
    }
  }

  const walkingScale = () => mobile.matches ? 2.35 : 3;
  function outdoorCamera(width, height) {
    if (get("town-game").classList.contains("arriving")) {
      const scale = Math.max(.8, Math.min(2, width / 640, height / 480));
      return { scale, x: 0, y: height * .045 / scale };
    }
    const baseScale = walkingScale();
    let camera = { scale: baseScale, x: 0, y: 0 };
    let strength = 0;
    for (const landmark of destinations) {
      const view = scenicViews[landmark.id];
      if (!view) continue;
      const distance = Math.hypot(hero.x / size - landmark.x, (hero.y / size - landmark.y) * 1.4);
      const influence = 1 - distance / view.radius;
      if (influence <= strength) continue;
      strength = influence;
      const wideScale = Math.max(.8, Math.min(baseScale, width / view.width, height / view.height));
      const scale = baseScale + (wideScale - baseScale) * strength;
      const controlClearance = mobile.matches ? Math.min(320, height * .49) : Math.min(150, height * .25);
      const maxDownShift = (height * .43 - controlClearance) / scale;
      camera = {
        scale,
        x: view.shiftX * strength,
        y: Math.max(view.shiftY * strength, -Math.max(0, maxDownShift)),
      };
    }
    // Keep both rows of planes in view across the apron, fading back to street scale at its edges.
    const airport = landmarks.find(place => place.id === "airport");
    if (airport) {
      const [left, top, span, depth] = airport.area;
      const x = hero.x / size, y = hero.y / size;
      const bottom = top + depth - 18;
      const distance = Math.hypot(Math.max(left - x, x - left - span, 0), Math.max(top - y, y - bottom, 0));
      const blend = Math.max(0, 1 - distance / 8);
      const overview = Math.min(1.5, width / ((span + 3) * size), height / ((bottom - top + 8) * size));
      camera.scale += (overview - camera.scale) * blend;
      camera.x += ((left + span / 2 - x) * size - camera.x) * blend;
      camera.y += (((top + bottom) / 2 - y + 3) * size - camera.y) * blend;
    }
    return camera;
  }

  // The moving parts of the city (sea, cars, people, trains) and the objects the player can stand behind.
  // scripts/export-city.cjs makes this data from the Tiled map.
  const layerCanvas = () => {
    const element = document.createElement("canvas");
    return [element, element.getContext("2d")];
  };
  const [motionCanvas, motionPaint] = layerCanvas();
  const [coverCanvas, coverPaint] = layerCanvas();
  const coverReach = { left: 1, right: 2, up: 3, down: 1 };
  coverCanvas.width = (coverReach.left + coverReach.right + 1) * size;
  coverCanvas.height = (coverReach.up + coverReach.down + 1) * size;
  const motionInterval = 60;
  let motion;

  // town/export-city.cjs stores each number as the difference from the one before it.
  function readMotion(packed) {
    const lists = text => {
      let last = 0;
      return text.split(";").map(list => list.split(",").map(difference => last += Number(difference)));
    };
    let tile = 0;
    const animations = packed.animations.split(";").map(text => {
      const parts = text.split(",");
      let end = 0, duration = 0;
      return parts.map((part, i) => {
        if (i % 2) {
          if (part) duration = Number(part);
          return end += duration;
        }
        return part === "x" ? -1 : tile += Number(part);
      });
    });
    const cellStacks = new Int32Array(street.width * street.height).fill(-1);
    const [firsts, lengths, stackIds] = packed.runs.map(text => lists(text)[0]);
    firsts.forEach((first, i) => cellStacks.fill(stackIds[i], first, first + lengths[i]));
    const depthSteps = lists(packed.depthSteps);
    return {
      columns: packed.columns,
      animations,
      stacks: lists(packed.stacks),
      cellStacks,
      depth: new Map(lists(packed.depthCells)[0].map((cell, i) => [cell, depthSteps[i]])),
    };
  }

  // The town opens as soon as its map is there. Its animations follow right after, without holding up the start.
  async function loadMotion() {
    const script = document.createElement("script");
    const scriptLoaded = new Promise((resolve, reject) => {
      script.onload = resolve;
      script.onerror = () => reject(new Error("Could not load the animations"));
    });
    script.src = scenePath + "motion.js";
    document.head.append(script);
    const picture = scenePath + street.motionImage;
    const [tiles] = await Promise.all([
      street.webMotionImage ? loadImage(scenePath + street.webMotionImage).catch(() => loadImage(picture)) : loadImage(picture),
      scriptLoaded,
    ]);
    motion = { tiles, ...readMotion(portfolioMotion) };
  }

  function tileNow(step, time) {
    if (step >= 0) return step;
    const frames = motion.animations[-step - 1];
    const moment = time % frames[frames.length - 1];
    let low = 0, high = frames.length / 2 - 1;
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
    target.drawImage(tiles, tile % columns * size, Math.floor(tile / columns) * size, size, size, x, y, size, size);
  }

  let motionView = "";
  let motionPainted = 0;
  function paintMotion(time, offsetX, offsetY, scale, width, height) {
    const left = Math.max(0, Math.floor(-offsetX / scale / size));
    const top = Math.max(0, Math.floor(-offsetY / scale / size));
    const right = Math.min(street.width, Math.ceil((width - offsetX) / scale / size));
    const bottom = Math.min(street.height, Math.ceil((height - offsetY) / scale / size));
    if (right <= left || bottom <= top) return;
    const view = [left, top, right, bottom].join();
    if (view !== motionView || time - motionPainted >= motionInterval) {
      const wide = (right - left) * size, tall = (bottom - top) * size;
      if (motionCanvas.width < wide || motionCanvas.height < tall) {
        motionCanvas.width = Math.max(motionCanvas.width, wide);
        motionCanvas.height = Math.max(motionCanvas.height, tall);
      } else motionPaint.clearRect(0, 0, motionCanvas.width, motionCanvas.height);
      for (let y = top; y < bottom; y++) {
        for (let x = left; x < right; x++) {
          const stack = motion.cellStacks[y * street.width + x];
          if (stack < 0) continue;
          for (const step of motion.stacks[stack]) {
            paintTile(motionPaint, step, time, (x - left) * size, (y - top) * size);
          }
        }
      }
      motionView = view;
      motionPainted = time;
    }
    const wide = (right - left) * size, tall = (bottom - top) * size;
    context.drawImage(motionCanvas, 0, 0, wide, tall,
      offsetX + left * size * scale, offsetY + top * size * scale, wide * scale, tall * scale);
  }

  // Redraw the treetops, lamps and other objects that stand in front of the player.
  function paintCover(time, offsetX, offsetY, scale) {
    const left = Math.floor(hero.x / size) - coverReach.left;
    const top = Math.floor(hero.y / size) - coverReach.up;
    let covered = false;
    coverPaint.clearRect(0, 0, coverCanvas.width, coverCanvas.height);
    for (let y = Math.max(0, top); y <= top + coverReach.up + coverReach.down; y++) {
      for (let x = Math.max(0, left); x <= Math.min(street.width - 1, left + coverReach.left + coverReach.right); x++) {
        const front = motion.depth.get(y * street.width + x);
        if (!front) continue;
        for (let i = 0; i < front.length; i += 2) {
          if (front[i + 1] * size <= hero.y) continue;
          paintTile(coverPaint, front[i], time, (x - left) * size, (y - top) * size);
          covered = true;
        }
      }
    }
    if (covered) context.drawImage(coverCanvas, offsetX + left * size * scale, offsetY + top * size * scale,
      coverCanvas.width * scale, coverCanvas.height * scale);
  }

  function makeShopkeeper(bob) {
    const sprite = document.createElement("canvas");
    sprite.width = 16;
    sprite.height = 32;
    const paint = sprite.getContext("2d");
    paint.drawImage(bob, 48, 0, 16, 32, 0, 0, 16, 32);

    // Bob's front pose, starting at row 11. A mask also works on file:// canvases
    // where reading image data is restricted. Dots preserve the original pixels.
    const tones = { h: "#e3a370", m: "#d58d59", s: "#b96c44", d: "#965237" };
    const mask = [
      "....mmmmmmmm....",
      "...mhhhhhhhhm...",
      "...mhhhhhhhhm...",
      "..smhhhhhhhhms..",
      "..smhhhhhhhhms..",
      "..smhhhhhhhhms..",
      "..smhhhhhhhhms..",
      "..smhhhhhhhhms..",
      "..smhhhhhhhhms..",
      "..hhh.hhhh.hhh..",
      "...sh.dssd.hs...",
      "...ssssssssss...",
      "................",
      "................",
      ".h............h.",
      ".hs..........sh.",
    ];
    mask.forEach((row, y) => {
      for (let x = 0; x < row.length; x++) {
        if (row[x] === ".") continue;
        paint.fillStyle = tones[row[x]];
        paint.fillRect(x, y + 11, 1, 1);
      }
    });
    // Extend the existing eyes upward to match the taller Modern portraits.
    paint.fillStyle = "#3a3a50";
    paint.fillRect(5, 18, 1, 3);
    paint.fillRect(10, 18, 1, 3);
    return sprite;
  }

  function start(lower, player, guideImages, grassTile, bob) {
    let stationArt;
    loadImage("characters/station.png").then(image => { stationArt = image; }).catch(console.warn);
    const statuePin = document.createElement("span");
    statuePin.className = "town-pin guide-pin";
    get("town-pins").append(statuePin);
    function drawStatues(offsetX, offsetY, scale) {
      statuePin.hidden = true;
      if (room || !stationArt) return;
      const near = nearbyStatue();
      statues.forEach((item, index) => {
        const x = Math.round(offsetX + (item.x * size + 8) * scale);
        const y = Math.round(offsetY + (item.y + 1) * size * scale);
        if (x < -30 * scale || x > canvas.width + 30 * scale) return;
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
        context.drawImage(stationArt, index * 48, 0, 48, 56, -24, -66, 48, 56);
        context.restore();
        if (near === item) {
          statuePin.hidden = false;
          const label = item.name + " · E / A";
          if (statuePin.textContent !== label) statuePin.textContent = label;
          statuePin.style.left = x + "px";
          statuePin.style.top = (y - [44, 35, 69, 36][index] * scale) + "px";
        }
      });
    }
    const keeperSprite = makeShopkeeper(bob);
    const turf = context.createPattern(grassTile, "repeat");
    prepareWorldMap = () => {
      worldCanvas.width = lower.naturalWidth;
      worldCanvas.height = lower.naturalHeight;
      const map = worldCanvas.getContext("2d");
      map.drawImage(lower, 0, 0);
    };
    const miniScale = Math.min((minimap.width - 8) / lower.naturalWidth, (minimap.height - 8) / lower.naturalHeight);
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
    let previous;
    let camera;
    let accumulator = 0;
    function frame(time) {
      if (time + .5 < nextFrame) {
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
      const oldX = hero.x, oldY = hero.y;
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
      const offsetX = Math.round(roomImage ?
        roomOffset(width, roomImage.naturalWidth * scale, width / 2 - (hero.x + 8) * scale, space.left, space.right) :
        sceneOffset(width, lower.naturalWidth * scale, width / 2 - (hero.x + 8 + camera.x) * scale));
      const offsetY = Math.round(roomImage ?
        roomOffset(height, roomImage.naturalHeight * scale, height * .5 - (hero.y + 8) * scale, space.top, space.bottom) :
        sceneOffset(height, lower.naturalHeight * scale, height * .57 - (hero.y + 8 + camera.y) * scale));
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.imageSmoothingEnabled = false;
      context.fillStyle = roomImage ? "#3a3a50" : "#728468";
      context.fillRect(0, 0, width, height);
      if (!roomImage && turf) {
        context.save();
        context.translate(offsetX, offsetY);
        context.scale(scale, scale);
        context.fillStyle = turf;
        context.fillRect(-offsetX / scale, -offsetY / scale, width / scale, height / scale);
        context.restore();
        context.fillStyle = "#35452d55";
        context.fillRect(0, 0, width, height);
      }
      const art = roomImage || lower;
      context.drawImage(art, offsetX, offsetY, art.naturalWidth * scale, art.naturalHeight * scale);
      const motionTime = animationsEnabled ? time : 0;
      if (motion && !roomImage && animationsEnabled) paintMotion(time, offsetX, offsetY, scale, width, height);
      positionRoomLogos(roomImage ? room.id : undefined, offsetX, offsetY,
        art.naturalWidth * scale, art.naturalHeight * scale);
      const heroCenter = offsetX + (hero.x + 8) * scale;
      const heroFeet = offsetY + (hero.y + 15) * scale;
      function labelTop(x, bottom) {
        const aboveHead = heroFeet - 33 * scale - 4;
        return Math.abs(x - heroCenter) < 80 + 11 * scale && bottom < heroFeet + 32
          ? Math.min(bottom, aboveHead) : bottom;
      }
      drawStatues(offsetX, offsetY, scale);
      if (!roomImage) {
        if (shopkeeper) {
          const center = offsetX + (shopkeeper.x * size + 8) * scale;
          const feet = offsetY + (shopkeeper.y + 1) * size * scale;
          const unit = scale * 1.3;
          context.drawImage(keeperSprite, Math.round(center - 8 * unit), Math.round(feet - 32 * unit),
            Math.round(16 * unit), Math.round(32 * unit));
        }
        guides.forEach((guide, index) => {
          const x = offsetX + (guide.x * size + 8) * scale;
          const foot = offsetY + (guide.y * size + 15) * scale;
          const spriteSize = 32 * scale * 1.3;
          context.drawImage(guideImages[index], 48, 0, 16, 32,
            Math.round(x - spriteSize / 4), Math.round(foot - 31 * scale * 1.3), spriteSize / 2, spriteSize);
          guidePins[index].hidden = x < 38 || x > width - 38 || foot < 56 || foot > height;
          guidePins[index].style.left = x + "px";
          guidePins[index].style.top = labelTop(x, foot - 34 * scale) + "px";
          const near = Math.abs(hero.x / size - guide.x) + Math.abs(hero.y / size - guide.y) <= 1.25;
          const title = near ? guide.name + " · Talk (E / A)" : guide.name;
          if (guidePins[index].textContent !== title) guidePins[index].textContent = title;
        });
      } else guidePins.forEach(pin => { pin.hidden = true; });
      if (room?.id === "about") {
        const unit = scale * 1.3;
        for (const person of family) {
          const image = guideImages[guides.findIndex(guide => guide.sprite === person.sprite)];
          const left = Math.round(offsetX + (person.x * size + 8) * scale - 8 * unit);
          const top = Math.round(offsetY + (person.y * size + 15) * scale - 31 * unit);
          context.drawImage(image, 48, 0, 16, 32, left, top, 16 * unit, 32 * unit);
          if (person.role === "father") {
            context.fillStyle = "#fff4e2";
            context.fillRect(left + 6 * unit, top + 23 * unit, 4 * unit, 2 * unit);
            context.fillStyle = "#953347";
            context.fillRect(left + 7 * unit, top + 23 * unit, 2 * unit, 4 * unit);
          }
        }
      }
      paintHero(time, offsetX, offsetY, scale, selectedAvatar ?? player,
        Boolean(hero.remaining || hero.x !== oldX || hero.y !== oldY));
      if (roomImage) paintFurniture(offsetX, offsetY, scale);
      if (motion && !roomImage) paintCover(motionTime, offsetX, offsetY, scale);

      for (let i = 0; i < destinations.length; i++) {
        const stop = destinations[i];
        const x = offsetX + (stop.x + (stop.width ?? 1) / 2) * size * scale;
        const y = offsetY + stop.y * size * scale;
        pins[i].hidden = Boolean(room) || x < 32 || x > width - 32 || y < 32 || y > height;
        if (!pins[i].hidden) {
          pins[i].style.left = x + "px";
          const lift = stop === baitShop ? 42 : stop.room ? 32 : 8;
          pins[i].style.top = labelTop(x, y - lift * scale) + "px";
        }
      }
      for (const { display, pin } of displayPins) {
        pin.hidden = !roomImage || !rooms[room.id].displays.includes(display);
        if (pin.hidden) continue;
        const x = offsetX + (display.x * size + 8) * scale;
        pin.style.left = x + "px";
        pin.style.top = labelTop(x, offsetY + (display.y * size - 17) * scale) + "px";
        const label = distanceTo(display) <= 1 ? display.label + " · E / A" : display.label;
        if (pin.textContent !== label) pin.textContent = label;
      }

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
      if (!ready) {
        ready = true;
        get("perf-ready").textContent = Math.round(performance.now()) + " ms";
        get("town-game").inert = false;
        get("town-loading").classList.add("is-done");
        setTimeout(() => { get("town-loading").hidden = true; }, 300);
        beginArrival();
        if (!navigator.connection?.saveData && "requestIdleCallback" in window) {
          requestIdleCallback(() => {
            for (const stop of stops) fetchRoom(stop).catch(() => {});
          });
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  const startupAssets = [
    [scenePath + street.image, street.webImage, 6],
    [avatarPath], [scenePath + "grass.png"], [avatars["Bob.png"][1]],
    ...guides.map(guide => [originalSprites + guide.sprite]),
  ];
  // The battery fills with what has really loaded. It only shows when loading takes a moment.
  const batteryDelay = 200; // The same delay as .loader-inner in hud.css.
  const bars = [...loadingProgress.children];
  const totalWeight = startupAssets.reduce((sum, [, , weight = 1]) => sum + weight, 0);
  let loadedWeight = 0;
  function addProgress(weight) {
    loadedWeight += weight;
    const share = loadedWeight / totalWeight;
    bars.forEach((bar, i) => bar.classList.toggle("is-full", i < Math.floor(share * bars.length + .001)));
    loadingProgress.setAttribute("aria-valuenow", Math.round(share * 100));
  }

  // index.html starts downloading the big map picture before anything else. Follow that download for the battery.
  async function readStreetDownload(weight) {
    const response = await window.streetDownload;
    if (!response?.ok || !response.body) throw new Error("Could not download the map");
    const total = Number(response.headers.get("content-length"));
    const reader = response.body.getReader();
    const parts = [];
    let counted = 0;
    try {
      for (let part = await reader.read(); !part.done; part = await reader.read()) {
        parts.push(part.value);
        const next = total ? Math.min(weight - counted, part.value.length / total * weight) : 0;
        counted += next;
        addProgress(next);
      }
      return await loadImage(URL.createObjectURL(new Blob(parts, { type: "image/webp" })));
    } finally {
      addProgress(-counted);
    }
  }

  Promise.all(startupAssets.map(([fallback, optimized, weight = 1], index) => {
    const usual = () => optimized ? loadImage(scenePath + optimized).catch(() => loadImage(fallback)) : loadImage(fallback);
    const request = index === 0 && window.streetDownload ? readStreetDownload(weight).catch(usual) : usual();
    return request.then(image => {
      addProgress(weight);
      return image;
    });
  })).then(async images => {
    // Let a visible battery be seen full for a moment.
    if (performance.now() > batteryDelay + 50) await new Promise(resolve => setTimeout(resolve, 150));
    return images;
  }).then(([lower, player, grass, bob, ...guideImages]) => {
    start(lower, player, guideImages, grass, bob);
    loadMotion().catch(error => console.warn(error.message));
  }).catch(error => {
    console.error(error);
    window.showTownLoadError();
  });
})();
