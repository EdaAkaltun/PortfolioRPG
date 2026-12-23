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

  const guides = [
    {
      name: "Cedric",
      x: 116,
      y: 50,
      sprite: "Adam.png",
      message:
        "Hey, Eda! Remember our Glass Aurora Observatory at TU Delft? We could’ve picked a nice flat field. We picked a waterfall in Iceland. I still love those renders you made.",
    },
    {
      name: "Lena",
      x: 115,
      y: 128,
      sprite: "Amelia.png",
      message:
        "Eda, you made it! I work here now, so of course I had to invite you. Remember how we used to sit in the courtyard here at TU Delft, right under that little tower? Let’s go in and have lunch!",
    },
    {
      name: "Xiaopan",
      x: 171,
      y: 77,
      sprite: "Bob.png",
      message:
        "Hey, Eda! I’m going to be the very best at building performance, just you wait. Remember the schoolwork we did on it together? Meet me at the Building performance bench in Skills sometime.",
    },
  ];

  // The story in five quests. Each step has a place on the map, a hint for the quest log and a thought for Eda.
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
          place: "pier",
          hint: "Ask Xiaopan about Skills, just west of the pier.",
          thought:
            "Xiaopan knows all about building performance. I’ll look just west of the pier, or go straight to Skills in the yellow Cube Houses.",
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
        "Try Skills, in the yellow Cube Houses next to Projects. Ask Xiaopan about it, he’s just west of the pier.",
    },
    Omar: {
      own: ["IGG"],
      tip: "To work! IGG is the round white office, marked Experience on your map. And after that, Projects is right next to it.",
      projects:
        "Projects is just east of IGG, in the stacked green houses. Go see your own work for once.",
      skills:
        "Skills. The yellow Cube Houses, right next to Projects. You can’t miss them.",
    },
    Cedric: {
      own: ["structural", "bucky"],
      tip: "To Projects! That’s the stacked green houses south of here. Look for Glass Aurora at the back of the big hall on the right. Our Parshade façade is in there too.",
      skills:
        "Try Skills, in the yellow Cube Houses next to Projects. Ask Xiaopan about it. He’s just west of the pier.",
    },
    Xiaopan: {
      own: ["performance"],
      tip: "Skills, of course! The yellow Cube Houses, west of here. The Building performance bench is at the back in the middle. Building physics, ventilation, energy: it’s all there.",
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
      x: 174,
      y: 49,
      credit: "Hatsune Miku © Crypton Future Media, Inc. 2007",
      line: "A tiny speaker in the base plays a tune. I know every word. How can I remember a song but forget my own name?",
    },
    {
      name: "Mudkip",
      x: 168,
      y: 49,
      credit: pokemonCredit,
      line: "Mud… kip! There’s a little puddle at its feet. It hasn’t rained all day.",
    },
    {
      name: "Dialga",
      x: 165,
      y: 49,
      credit: pokemonCredit,
      line: "For a second, the waves roll backwards. Was that you?",
    },
    {
      name: "Piplup",
      x: 171,
      y: 49,
      credit: pokemonCredit,
      line: "Pip-lup! A trail of tiny footprints leads from the water to the pedestal. How did a statue get here on its own?",
    },
  ];

  return {
    arrivalScenes,
    guides,
    quests,
    directions,
    roomThoughts,
    landmarkThoughts,
    statues,
  };
})();
