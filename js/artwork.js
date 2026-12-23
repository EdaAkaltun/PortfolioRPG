// Prepares the animation data for js/town.js.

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
