// The story: who says what, and the steps of the quest log. js/town.js runs it.
const portfolioStory = (() => {
  const pokemonCredit = "Pokémon © Nintendo / Creatures Inc. / GAME FREAK inc.";

  // The opening scenes. Each one has a title, a text and the label of its button.
  const arrivalScenes = [
    [
      "Schiphol · Arrivals",
      "The wheels hit the runway. I remember that much. How did I get outside the terminal?",
      "Look around",
    ],
    [
      "A moment ago…",
      "There was a ring of light in the clouds. The pilot went quiet. Did we fly through a portal?",
      "Continue",
    ],
    [
      "Schiphol · Arrivals",
      "My reflection in the glass moves when I do. But that face… it belongs to someone else.",
      "Check my pockets",
    ],
    [
      "In my pocket",
      "I pull a little book from my pocket. Burgundy leather, worn smooth at the corners. A passport.",
      "Open passport",
    ],
    [
      "Passport",
      "That’s the face in the glass. And the name underneath… Eda Akaltun. Is that who I am now?",
      "Continue",
    ],
    [
      "Eda",
      "Bzzzt. Something’s vibrating in my other pocket. My phone?",
      "Pick up phone",
    ],
    [
      "Eda",
      "Lena… I was supposed to meet her! Maybe she knows what happened to me.",
      "Go meet Lena",
    ],
  ];

  // The flight home with Frank. js/flight.js paints a stage for each of these scenes.
  const flightScenes = [
    [
      "Schiphol · Runway",
      "Frank waves the permit at the tower and the engines roar. “Finally! A game that lets me drive something!”",
      "Take off",
    ],
    [
      "Above the clouds",
      "The town gets smaller and smaller. “Four stars of effort,” Frank says, “and still nobody is chasing us.”",
      "Look ahead",
    ],
    [
      "The ring of light",
      "There it is again, in the clouds. The same portal that brought me here. “Hold on,” says Frank. “We’re going home.”",
      "Fly through",
    ],
    [
      "The other side",
      "The light fades. The face in the window moves when I do, and this time it’s my own. Next to me, Frank finally lets go of the controls. “Never another game,” he says.",
      "Look out the window",
    ],
    ["The End", "Thank you for playing", "Return to city"],
  ];
  const flightReturn =
    "Back by the planes at Schiphol. One more walk through town, then.";

  const fishingSpot = {
    marker: "Omar at the quay",
    x: 175,
    y: 139,
    path: [
      [181, 130],
      [181, 135],
      [172, 135],
      [172, 139],
      [175, 139],
    ],
    picture: "fishing.png",
    blocks: [
      [174, 140],
      [175, 140],
    ],
  };

  // The people to talk to. Each one stands at the last spot whose “after” steps are all done, and stays away before that.
  // Talking at a spot with a “step” completes that step and leaves Eda with its thought.
  // “afterStory” also waits for the main story, and “boarding” is the reply that starts the flight home.
  // “path” is the way someone walks to a spot when Eda is there to see it, “picture” replaces the standing sprite there,
  // and “blocks” are the squares taken by the things around it.
  // A spot's marker is the name of its Guide marker in tiled/street.tmx.
  const guides = [
    {
      name: "Cedric",
      sprite: "Cedric.png",
      chat: {
        question: "How was the train?",
        answer:
          "Long! I came all the way from the very north of the country. Any further north and I would’ve needed a boat. But I’m here now!",
      },
      spots: [
        {
          marker: "Cedric",
          x: 116,
          y: 50,
          message:
            "Hey, Eda! Finally here. What a train journey! Remember our Glass Aurora Observatory at TU Delft? We could’ve picked a nice flat field. We picked a waterfall in Iceland. I still love those renders you made.",
        },
      ],
    },
    {
      name: "Lena",
      sprite: "Lena.png",
      spots: [
        {
          marker: "Lena",
          x: 115,
          y: 128,
          message:
            "Eda, you made it! I work here now, so of course I had to invite you. Remember how we used to sit in the courtyard here at TU Delft, right under that little tower? Let’s go in and have lunch!",
        },
      ],
    },
    {
      name: "Omar",
      sprite: "Omar.png",
      spots: [
        {
          marker: "Omar",
          x: 183,
          y: 130,
          message:
            "Hey, there you are! Good to see you. How was lunch? IGG is just west of Projects, marked Experience on your map. Have a good day at work!",
          chat: {
            question: "Fishing after work?",
            answer:
              "Yes, great idea! I already packed your rod and your favorite snacks. Same spot as always, on the quay just south of here. Take your time at IGG, I’ll be there.",
          },
        },
        {
          ...fishingSpot,
          after: ["Omar"],
          message:
            "Hey, back so soon? No rush, the fish aren’t going anywhere. Finish up at IGG first. I’ll save you a spot and guard your snacks from the seagulls.",
        },
        {
          ...fishingSpot,
          after: ["Omar", "IGG", "work", "internship", "volunteering"],
          message:
            "Hey, you made it! How was work? Your rod is ready, and I saved you the good snacks. Okay, I had one.",
          chat: {
            question: "Any bites yet?",
            answer:
              "One boot and a very rude seagull. Still the best afternoon of the week! Stay as long as you like, there’s plenty of quay.",
          },
        },
      ],
    },
    {
      name: "Xiaopan",
      sprite: "Xiaopan.png",
      spots: [
        {
          marker: "Xiaopan",
          x: 120,
          y: 87,
          after: ["structural", "bucky"],
          message:
            "Hey, Eda! I’m going to be the very best at building performance, just you wait. Remember the schoolwork we did on it together? Go and find the Building performance bench in Skills, right next door. I’m going to China soon, so after that you’ll find me at Schiphol.",
        },
        {
          marker: "Xiaopan at Schiphol",
          x: 26,
          y: 88,
          after: ["Xiaopan", "performance"],
          message:
            "You came to see me off! I’m on my way to China. When we meet again, I’ll be the very best at building performance. Keep practicing!",
        },
      ],
    },
    {
      name: "Frank",
      sprite: "Frank.png",
      // Eda doesn't remember the name until the first talk is over.
      stranger: {
        name: "???",
        notice:
          "I vaguely remember this person. We took architecture-related subjects together. What was the name again? I think they became an engineer in the army.",
      },
      spots: [
        {
          marker: "Frank",
          x: 40,
          y: 62,
          message:
            "What kind of wicked GTA is this? You can’t even hijack a plane? Fine, I’ll try the trains instead.",
          step: "Frank",
          thought: "Ah, that’s the Frank we know from university! 😂",
        },
        {
          marker: "Frank at the train",
          x: 113,
          y: 16,
          after: ["Frank"],
          message:
            "Okay, the planes were a no. So I tried the train. Also locked. What kind of game is this? Four stars of effort, zero stars wanted. In the army they at least give you the keys.",
          step: "hijack",
          thought: "Still Frank. Some things even a portal can’t change.",
        },
        {
          marker: "Frank with the permit",
          x: 40,
          y: 62,
          after: ["Frank", "hijack"],
          afterStory: true,
          message:
            "Psst, Eda. Look at this. A permit to fly. A real one, with a stamp! A portal brought us here, so a portal can take us back.",
          chat: {
            question: "How the heck did you even get that?",
            answer:
              "Army engineer. You fill in enough forms, and at some point nobody dares to say no. Now get in. I hate this game, and I want to go home as much as you want to go back to your old self.",
          },
          boarding: "Let’s fly home",
        },
        {
          marker: "Frank with the permit",
          x: 40,
          y: 62,
          after: ["permit"],
          message:
            "You came back? To this game? Unbelievable. Well, I still have my permit to fly. Say the word and we’re gone again.",
          boarding: "Let’s fly home",
        },
      ],
    },
  ];

  // Eda's family, at home in the About house. They only speak when Eda talks to them.
  const family = [
    {
      name: "Father",
      sprite: "Father.png",
      x: 7,
      y: 6,
      message: "How was your trip?",
    },
    {
      name: "Mother",
      sprite: "Mother.png",
      x: 12,
      y: 10,
      message: "Welcome home! I’ve missed you.",
    },
    {
      name: "Brother",
      sprite: "Brother.png",
      x: 5,
      y: 9,
      message:
        "You won’t believe how big my daughter is getting. She’s grown up so fast! And you know me, I’m an engineer, I develop systems for aviation. So here’s your airplane fact:",
      // One at random after the message, and the others when Eda asks for more.
      facts: [
        "An airliner gets hit by lightning about once or twice a year. It’s built to carry the current safely past everyone inside.",
        "At cruising height, the air in the cabin feels like you’re on a mountain of about 2,000 meters.",
        "The engine made for the new Boeing 777X is about as wide as the whole body of a Boeing 737.",
        "That tiny hole in your airplane window is there on purpose. It balances the pressure between the panes and keeps the window from fogging up.",
        "The black box isn’t black at all. It’s bright orange, so it’s easier to find.",
      ],
    },
  ];

  // Friends inside the other buildings. They work like the family, and “room” is the building they are in.
  // “column” is the direction they face until Eda comes close: 0 right, 1 up, 2 left, 3 down.
  const friends = [
    {
      name: "Chris",
      sprite: "Chris.png",
      room: "projects",
      x: 35,
      y: 16,
      message:
        "Tech support, Chris speaking! Have you tried turning it on and off again?",
      chat: {
        question: "It’s a model of a building.",
        answer:
          "Hmm, one of those. Okay: lights off, count to ten, lights back on. If that doesn’t help, I’ll open a ticket. Anything else I can turn off for you?",
      },
    },
    {
      name: "Esra",
      sprite: "Esra.png",
      room: "education",
      x: 26,
      y: 8,
      column: 2,
      message:
        "Eda, there you are! Grab some clay, I saved you a lump. Remember when we all started at TU Delft together? And look at me now, an architect!",
      chat: {
        question: "What are you making?",
        answer:
          "A little vase. I tried not to think about floor plans. It has a floor plan.",
      },
    },
    {
      name: "Zaynab",
      sprite: "Zaynab.png",
      room: "education",
      x: 22,
      y: 8,
      column: 0,
      message:
        "Hey, Eda! We started here together and then all picked different master tracks. Mine was Management in the Built Environment. Making things together is still the best part, though.",
      chat: {
        question: "Pottery or painting today?",
        answer:
          "Both! I made a schedule: painting first, pottery after. We’re already behind, so sit down and grab a brush.",
      },
    },
  ];

  // Things that stand beside them. “frame” counts the 16 by 32 pictures in characters/crafts.png.
  const roomProps = [
    { room: "education", x: 23, y: 8, frame: 0 },
    { room: "education", x: 25, y: 8, frame: 1 },
  ];

  // Colleagues who wander around the IGG office. They start at x, y and say one of their lines at random.
  const colleagues = [
    { name: "Cost engineer", sprite: "Thomas.png", x: 9, y: 8 },
    { name: "BIM specialist", sprite: "Priya.png", x: 18, y: 8 },
    { name: "Cost engineer", sprite: "Emma.png", x: 18, y: 13 },
    { name: "BIM specialist", sprite: "Kofi.png", x: 8, y: 13 },
  ];
  // Takes the place of a colleague who looks like the player.
  const spareColleague = "Lars.png";
  const officeTalk = {
    "Cost engineer": [
      "Price per square meter? Sure. Gross or net floor area?",
      "It’s only a small change, they said. So I’m redoing the whole estimate.",
      "Rule one of cost engineering: always ask what’s not in the drawing.",
      "“Can you make it cheaper?” Yes. Can you make it smaller?",
      "My estimate was spot on. Then the façade got curves.",
      "I never say “about”. I say “plus or minus ten percent”.",
      "Unforeseen costs: the only line in my estimate I always see coming.",
      "The sketch says “nice façade”. Now find me a unit price for nice.",
      "I looked for coffee in the NL-SfB codes. Nothing. I booked it under site costs.",
    ],
    "BIM specialist": [
      "The IFC model says 412 doors. The drawings say 398. Guess who gets to count.",
      "Who modeled the walls as floors? My quantities just doubled.",
      "Clash detection found 1,204 clashes. 1,200 of them are the same pipe.",
      "An IFC file walks into a bar and loses half its properties at the door.",
      "If it’s not in the model, nobody counts it. If it’s in there twice, we pay for it twice.",
      "Someone named a wall type “Wall final FINAL 2”. I need a minute.",
      "This model is two gigabytes. It’s a bicycle shed.",
      "I asked the model what this wall is made of. It says “Default”.",
      "They asked for LOD 500. They sent me a sketch on a napkin.",
    ],
  };

  // The main story in five quests, and a secret one. Each step has a place on the map, a hint for the quest log and a thought for Eda.
  // A step with “after” only becomes the next step once those steps are done.
  const quests = {
    lunch: {
      done: "Right where I used to study. I remember that now.",
      steps: {
        Lena: {
          place: "education",
          hint: "Meet Lena outside TU Delft Architecture (Education). She works there now.",
          thought:
            "Lena’s waiting outside TU Delft Architecture, where she works now. It’s marked Education on the World Map.",
        },
        education: {
          place: "education",
          hint: "Go inside for lunch. The entrance is just left of Lena.",
          thought:
            "Lena’s expecting me for lunch. The main entrance of Education is just left of her.",
        },
        school: {
          place: "education",
          hint: "Look at one of my schools or my thesis in Education.",
          thought:
            "I should look at my schools and my thesis in Education. That might bring something back.",
        },
      },
    },
    work: {
      done: "I remember my work, my internships and my volunteering.",
      steps: {
        Omar: {
          place: "fishing",
          hint: "Say hi to Omar at the Bait Shop by the harbor.",
          thought:
            "Omar’s outside the Bait Shop by the harbor. I should say hi before work.",
        },
        IGG: {
          place: "experience",
          hint: "Head to work at IGG (Experience), west of Projects.",
          thought:
            "Time for work. IGG is the round white office just west of Projects. It’s marked Experience on the World Map.",
        },
        work: {
          place: "experience",
          hint: "Open the Work desk in Experience.",
          thought:
            "I still have to look at the Work desk at IGG. It’s marked Experience on the World Map.",
        },
        internship: {
          place: "experience",
          hint: "Open the Internships display in Experience.",
          thought:
            "My internships are on display at IGG too. It’s marked Experience on the World Map.",
        },
        volunteering: {
          place: "experience",
          hint: "Open the Volunteering display in Experience.",
          thought:
            "There’s a Volunteering display at IGG. It’s marked Experience on the World Map.",
        },
      },
    },
    projects: {
      done: "Glass Aurora and Parshade. We really made those.",
      steps: {
        Cedric: {
          place: "station",
          hint: "Ask Cedric about Projects, just east of Den Haag HS.",
          thought:
            "Cedric and I made projects together. I’ll look just east of Den Haag HS, or go straight to Projects in the stacked green houses.",
        },
        structural: {
          place: "projects",
          hint: "Find Glass Aurora in Projects, at the back on the right.",
          thought:
            "Cedric and I made the Glass Aurora Observatory. It’s in Projects, at the back of the big hall on the right.",
        },
        bucky: {
          place: "projects",
          hint: "Find Parshade in the big hall of Projects.",
          thought:
            "Parshade is another project I made with Cedric. It’s in the big hall in Projects.",
        },
      },
    },
    skills: {
      done: "Building performance. My hands do remember.",
      steps: {
        Xiaopan: {
          place: "projects",
          outdoors: true,
          after: ["structural", "bucky"],
          hint: "Meet Xiaopan outside Projects, on the right, after seeing Cedric’s projects.",
          thought:
            "Isn’t that Xiaopan, outside Projects on the right? Xiaopan knows all about building performance.",
        },
        performance: {
          place: "skills",
          hint: "Open the Building performance bench in Skills.",
          thought:
            "Xiaopan and I did schoolwork on building performance. That bench is in Skills, at the back in the middle.",
        },
      },
    },
    about: {
      done: "I’m Eda Akaltun. I remember.",
      steps: {
        about: {
          place: "about",
          hint: "Find About, in the red-brick houses by the Keukenhof ponds.",
          thought:
            "One of the red-brick houses by the Keukenhof ponds is marked About. Is that where I live?",
        },
        profile: {
          place: "about",
          hint: "Open the Profile display in About.",
          thought:
            "The Profile display in the About house should tell me who I am.",
        },
      },
    },
    // Joins the quest log after the main story. It never says who to look for, or where.
    secret: {
      secret: true,
      hint: "Find the secret interactions to go back to your old self.",
      done: "The face in the window is my own again.",
      steps: { Frank: {}, hijack: {}, permit: {} },
    },
  };

  // Answers to “Where should I go next?”. Lena is the guide for Education, Omar for Experience, Cedric for Projects
  // and Xiaopan for Skills. They point to their own building until its steps are done.
  const directions = {
    Lena: {
      own: ["education", "school"],
      tip: "Come inside, this is Education! Your schools are along the back wall and your thesis is in the middle.",
      projects:
        "You do look a little lost. Go to Projects, in the stacked green Zaandam houses. It’s all your own work in there. Cedric knows it best.",
      skills:
        "Try Skills, in the yellow Cube Houses next to Projects. Pick any bench and see what comes back to you.",
    },
    Omar: {
      own: ["IGG"],
      tip: "To work! IGG is the round white office, marked Experience on your map. Projects is right next to it, so you can go there after. You’ve got this!",
      projects:
        "Go to Projects, just east of IGG, in the stacked green houses. It’s full of things you made, and they’re really good!",
      skills:
        "Try Skills, in the yellow Cube Houses right next to Projects. You can do so much, they needed a whole building for it!",
    },
    Cedric: {
      own: ["structural", "bucky"],
      tip: "To Projects! That’s the stacked green houses south of here. Look for Glass Aurora at the back of the big hall on the right. Our Parshade façade is in there too.",
      skills:
        "Try Skills, in the yellow Cube Houses next to Projects. Xiaopan is standing right outside Projects and can tell you all about it.",
    },
    Xiaopan: {
      own: ["performance"],
      tip: "Skills, of course! The yellow Cube Houses, next to Projects. The Building performance bench is at the back in the middle. Building physics, ventilation, energy: it’s all there.",
      projects:
        "Go to Projects, in the stacked green houses next to Skills. Cedric knows that place best. Look for Cedric by Den Haag HS.",
    },
  };

  // What Eda thinks on the first visit to a building, and on arrival at a landmark.
  const roomThoughts = {
    about:
      "I’ll start with the Profile display. The other stands have my work summary and contact links.",
    projects:
      "University work is in the big hall ahead. My cost estimates are on the left and personal projects on the right.",
    skills:
      "Every bench shows one group of skills. The BIM bench is a good place to start.",
    education:
      "My schools stand along the back wall. My thesis on using IFC models to assess climate risks is in the middle.",
    experience:
      "The Work desk has my current role. My internships and volunteering have their own displays.",
  };
  const landmarkThoughts = {
    station:
      "This is Den Haag HS. The NS trains leave from the platforms behind it.",
    forest: "The boulevard runs from the woods all the way down to the harbor.",
    beach: "I can walk along the sand, or take the boulevard to the pier.",
    harbor:
      "From the quay I can see the fishing boats and the red lighthouse across the basin.",
    pier: "The Scheveningen pier has a Ferris wheel halfway and a bungy tower at the end.",
    fishing: "The bait shop is on the harbor quay by the Kuwait Towers.",
    "kuwait-towers":
      "The Kuwait Towers bring a little of Kuwait to the waterfront.",
    waterpark:
      "Slides, a pool and a playground, right behind the Kuwait Towers.",
    airport:
      "That’s Schiphol. Several of my aviation projects are on display at the Projects gallery.",
    lighthouse:
      "The red lighthouse stands at the end of the harbor’s south quay.",
    windmill:
      "The windmill overlooks the flower gardens, just like at the Keukenhof.",
    court: "There’s always a game going on at the basketball court.",
  };

  const statues = [
    {
      name: "Hatsune Miku",
      x: 187,
      y: 45,
      credit: "Hatsune Miku © Crypton Future Media, Inc. 2007",
      line: "A tiny speaker in the base plays a tune. I know every word. How can I remember a song but forget my own name?",
    },
    {
      name: "Mudkip",
      x: 181,
      y: 45,
      credit: pokemonCredit,
      line: "Mud… kip! There’s a little puddle at its feet. It hasn’t rained all day.",
    },
    {
      name: "Dialga",
      x: 178,
      y: 45,
      credit: pokemonCredit,
      line: "For a second, the waves roll backwards. Was that you?",
    },
    {
      name: "Piplup",
      x: 184,
      y: 45,
      credit: pokemonCredit,
      line: "Pip-lup! A trail of tiny footprints leads from the water to the pedestal. How did a statue get here on its own?",
    },
  ];

  return {
    arrivalScenes,
    flightScenes,
    flightReturn,
    guides,
    family,
    friends,
    roomProps,
    colleagues,
    spareColleague,
    officeTalk,
    quests,
    directions,
    roomThoughts,
    landmarkThoughts,
    statues,
  };
})();
