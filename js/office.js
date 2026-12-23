// The colleagues who wander around the IGG office. Their words are in js/story.js, js/town.js draws them.
function portfolioOffice({ colleagues, room }) {
  const speed = 2.2; // Tiles per second.
  const steps = [
    [1, 0],
    [0, -1],
    [-1, 0],
    [0, 1],
  ];
  const key = (x, y) => `${x},${y}`;
  const between = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);
  const [doorX, doorY] = room.spawn;
  const door = { x: doorX, y: doorY };

  // They leave the wall behind the displays, the displays themselves and the door free.
  const open = (x, y) =>
    room.cells[y]?.[x] === "." &&
    y >= 6 &&
    between({ x, y }, door) > 3 &&
    room.displays.every((display) => between({ x, y }, display) > 1);
  const places = room.cells.flatMap((row, y) =>
    [...row].flatMap((_, x) => (open(x, y) ? [{ x, y }] : [])),
  );

  // Column is the direction someone faces: right, up, left or down.
  const people = colleagues.map((colleague, i) => ({
    ...colleague,
    column: 3,
    path: [],
    wait: 0.6 + i * 0.9,
    walking: false,
  }));

  // The shortest way over open floor, as a list of tiles.
  function findPath(from, to, blocked) {
    const cameFrom = new Map([[key(from.x, from.y), null]]);
    const queue = [from];
    for (const tile of queue) {
      if (tile.x === to.x && tile.y === to.y) {
        const path = [];
        for (let at = tile; cameFrom.get(key(at.x, at.y));)
          (path.unshift(at), (at = cameFrom.get(key(at.x, at.y))));
        return path;
      }
      for (const [dx, dy] of steps) {
        const next = { x: tile.x + dx, y: tile.y + dy };
        const name = key(next.x, next.y);
        if (cameFrom.has(name) || !open(next.x, next.y) || blocked.has(name))
          continue;
        cameFrom.set(name, tile);
        queue.push(next);
      }
    }
    return [];
  }

  function face(person, { x, y }) {
    const dx = x - person.x;
    const dy = y - person.y;
    if (Math.abs(dx) > Math.abs(dy)) person.column = dx > 0 ? 0 : 2;
    else person.column = dy < 0 ? 1 : 3;
  }

  function move(person, seconds, player) {
    person.walking = false;
    const onTile = Number.isInteger(person.x) && Number.isInteger(person.y);
    if (onTile) {
      // Someone the player walks up to stops for a chat.
      if (between(person, player) <= 1.5) {
        face(person, player);
        person.wait = Math.max(person.wait, 0.8);
        return;
      }
      if ((person.wait -= seconds) > 0) return;
      // Tiles where others stand or are about to step.
      const taken = new Set(
        [player, ...people.filter((other) => other !== person)].flatMap(
          (other) =>
            [other, other.path?.[0] ?? other].map(({ x, y }) =>
              key(Math.round(x), Math.round(y)),
            ),
        ),
      );
      if (!person.path.length) {
        const goal = places[Math.floor(Math.random() * places.length)];
        person.path = findPath(person, goal, taken);
      }
      const [next] = person.path;
      if (!next || taken.has(key(next.x, next.y))) {
        person.path = [];
        person.wait = 0.5;
        return;
      }
    }
    const [next] = person.path;
    face(person, next);
    person.walking = true;
    const distance = speed * seconds;
    if (between(person, next) > distance) {
      person.x += Math.sign(next.x - person.x) * distance;
      person.y += Math.sign(next.y - person.y) * distance;
      return;
    }
    person.x = next.x;
    person.y = next.y;
    person.path.shift();
    if (!person.path.length) person.wait = 1.5 + Math.random() * 4;
  }

  return {
    people,
    face,
    move(seconds, player) {
      for (const person of people) move(person, seconds, player);
    },
  };
}
