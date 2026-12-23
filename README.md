# PortfolioRPG

My portfolio as a small browser RPG. Pick a character, land at Schiphol and walk through a pixel-art town where every building holds a part of my work.

**[Play the game](https://edaakaltun.github.io/PortfolioRPG/)** · [Regular portfolio website](https://edaakaltun.github.io/Portfolio/)

![The player and Lena in front of the Architecture faculty](docs/screenshots/education.png)

## The town

| Building   | Inspired by               | What you find inside                                               |
| ---------- | ------------------------- | ------------------------------------------------------------------ |
| About      | A Dutch terraced house    | Who I am                                                           |
| Education  | TU Delft Architecture     | Studies and master's thesis                                        |
| Experience | IGG Bouweconomie          | Work, internships and volunteering                                 |
| Projects   | Zaandam green houses      | Professional, academic and personal projects                       |
| Skills     | The Rotterdam cube houses | Cost estimating, BIM, building performance, programming and design |

Around them are Den Haag HS, Schiphol, the Keukenhof, the Scheveningen pier and beach, the Kuwait Towers, a water park and the harbor.

|                                                                               |                                                                                     |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| ![World map with all buildings and landmarks](docs/screenshots/world-map.png) | ![The Keukenhof with its windmill and tulip fields](docs/screenshots/keukenhof.png) |
| ![Inside the Projects gallery](docs/screenshots/projects-room.png)            | ![The Projects panel with case studies](docs/screenshots/projects-panel.png)        |

## Controls

| Action                 | Keyboard           | Touch |
| ---------------------- | ------------------ | ----- |
| Walk                   | WASD or arrow keys | D-pad |
| Walk faster            | Hold Shift         |       |
| Talk or open a display | E                  | A     |
| Go back or close       | B                  | B     |

Walk into a doorway to enter a building. The world map takes you straight to any building or landmark, and the buttons at the bottom open each portfolio section directly. On a phone, those buttons fold into one menu button at the bottom left. The quest log follows the story in five quests: lunch with Lena, work at IGG, projects with Cedric, skills with Xiaopan, and finding out who Eda is. After that, there is a secret to find. Your progress is saved in the browser.

<img src="docs/screenshots/mobile.png" alt="The game on a phone" width="260">

## How it works

The game is plain HTML, CSS and JavaScript on a 2D canvas, with no dependencies and no build step.

| Path            | Contents                                                                                     |
| --------------- | -------------------------------------------------------------------------------------------- |
| `index.html`    | Page structure, panels and dialogs                                                           |
| `js/story.js`   | Dialogue, quest steps and other story texts                                                  |
| `js/town.js`    | Game loop, movement, camera, quests and drawing                                              |
| `js/artwork.js` | Prepares the animation data                                                                  |
| `js/people.js`  | Moves the people and cars through the streets                                                |
| `js/office.js`  | Moves the colleagues in the IGG office                                                       |
| `js/flight.js`  | Draws some of the story scenes                                                               |
| `js/panels.js`  | Turns the portfolio data into the in-game panels                                             |
| `js/script.js`  | Opening, closing and moving panels                                                           |
| `js/filter.js`  | Color filter settings                                                                        |
| `scenes/`       | Map images, navigation and animation data, exported from [Tiled](https://www.mapeditor.org/) |
| `characters/`   | Walking sprites                                                                              |
| `portfolio/`    | Portfolio texts, images and documents                                                        |

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

## Credits

- Town, vehicles, props and several characters: [Modern Exteriors](https://limezu.itch.io/modernexteriors) (full version) by [LimeZu](https://limezu.itch.io/)
- Interiors and several characters: [Modern Interiors](https://limezu.itch.io/moderninteriors) (free version, for non-commercial use) by [LimeZu](https://limezu.itch.io/)
- Additional artwork: some other assets were AI-generated to fit the existing Modern tiles
- Font: Silkscreen by Jason Kottke, under the [Open Font License](fonts/silkscreen-license.txt)
- Skill icons: see [icon sources](portfolio/assets/skills/badge-credits/Icon%20sources.md)
- Hatsune Miku © Crypton Future Media, Inc. 2007. Mudkip, Piplup and Dialga © Nintendo / Creatures Inc. / GAME FREAK inc. This is a non-commercial fan tribute and is not affiliated with them.

The artwork belongs to its creators and may not be taken from this repository for reuse. Project images and documents are © Eda Akaltun and the project teams.
