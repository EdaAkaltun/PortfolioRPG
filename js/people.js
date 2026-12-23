// The people and cars in the streets. scripts/export-city.cjs reads their places and routes from the Tiled map.
// Pictures are in scenes/street-people.png (standing and walking, six frames each to the right, up, left and down)
// and scenes/street-cars.png (one picture for each of those directions).
function portfolioStreetLife({ people, walkers, cars, carBottoms }) {
  function makeRoute(points) {
    const parts = [];
    let length = 0;
    for (let i = 2; i < points.length; i += 2) {
      const [x, y, nextX, nextY] = points.slice(i - 2, i + 2);
      const acrossX = nextX - x;
      const acrossY = nextY - y;
      const distance = Math.hypot(acrossX, acrossY);
      if (!distance) continue;
      const sideways = Math.abs(acrossX) >= Math.abs(acrossY);
      const direction = sideways ? (acrossX > 0 ? 0 : 2) : acrossY < 0 ? 1 : 3;
      parts.push({ x, y, acrossX, acrossY, distance, direction });
      length += distance;
    }
    return { parts, length };
  }
  function placeOn({ parts, length }, travelled) {
    let left = travelled % length;
    let part = parts[0];
    for (part of parts) {
      if (left < part.distance) break;
      left -= part.distance;
    }
    const share = left / part.distance;
    return {
      x: part.x + part.acrossX * share,
      y: part.y + part.acrossY * share,
      direction: part.direction,
    };
  }

  const walks = walkers.map(([person, speed, ...points]) => ({
    person,
    speed,
    route: makeRoute(points),
  }));
  const drives = cars.map(([car, speed, start, ...points]) => {
    const route = makeRoute(points);
    return { car, speed, route, start: start * route.length };
  });

  // Where everyone is at this moment, in map pixels. A person's x and y are the left top corner of their tile.
  // Column and row are in the picture, counted in frames.
  return (time) => ({
    people: [
      ...people.map(([person, direction, x, y], i) => ({
        x,
        y,
        column: direction * 6 + (Math.floor(time / 190 + i * 1.7) % 6),
        row: person * 2,
      })),
      ...walks.map(({ person, speed, route }) => {
        const travelled = (time / 1000) * speed;
        const { x, y, direction } = placeOn(route, travelled);
        return {
          x,
          y,
          column: direction * 6 + (Math.floor(travelled / 2.7) % 6),
          row: person * 2 + 1,
        };
      }),
    ],
    cars: drives.map(({ car, speed, start, route }) => {
      const place = placeOn(route, start + (time / 1000) * speed);
      const bottom = carBottoms[car][place.direction];
      return { ...place, column: place.direction, row: car, bottom };
    }),
  });
}
