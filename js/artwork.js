// Prepares the animation data and the shopkeeper's sprite for js/town.js.

// scripts/export-city.cjs stores each number as the difference from the one before it.
function readPortfolioMotion(packed, cellCount) {
  const lists = (text) => {
    let last = 0;
    return text
      .split(";")
      .map((list) =>
        list.split(",").map((difference) => (last += Number(difference))),
      );
  };
  let tile = 0;
  const animations = packed.animations.split(";").map((text) => {
    const parts = text.split(",");
    let end = 0;
    let duration = 0;
    return parts.map((part, i) => {
      if (i % 2) {
        if (part) duration = Number(part);
        return (end += duration);
      }
      return part === "x" ? -1 : (tile += Number(part));
    });
  });
  const cellStacks = new Int32Array(cellCount).fill(-1);
  const [firsts, lengths, stackIds] = packed.runs.map((text) => lists(text)[0]);
  firsts.forEach((first, i) =>
    cellStacks.fill(stackIds[i], first, first + lengths[i]),
  );
  const depthSteps = lists(packed.depthSteps);
  return {
    columns: packed.columns,
    animations,
    stacks: lists(packed.stacks),
    cellStacks,
    depth: new Map(
      lists(packed.depthCells)[0].map((cell, i) => [cell, depthSteps[i]]),
    ),
  };
}

function makeShopkeeperSprite(bob) {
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
