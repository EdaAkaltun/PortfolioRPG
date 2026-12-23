// The flight at the very end of the game: over the runway, into the clouds and through the portal.
// js/town.js decides when each stage starts, the words are in js/story.js.
const portfolioFlight = (() => {
  // How long the plane is busy in each stage, in milliseconds. The words wait for it.
  const durations = [0, 4200, 0, 4600, 2600];
  const planeWidth = 247;
  const runway = { start: 520, y: 309, center: 392 };
  const daySky = [
    "#4d8fcb",
    "#62a2d8",
    "#7ab4e2",
    "#95c6ea",
    "#b2d8f0",
    "#d0e8f5",
  ];
  const homeSky = [
    "#46457f",
    "#6d578f",
    "#9d6a97",
    "#cf8391",
    "#f0a586",
    "#fbd09a",
  ];

  function makeCanvas(width, height) {
    const picture = document.createElement("canvas");
    picture.width = width;
    picture.height = height;
    return [picture, picture.getContext("2d")];
  }

  // A cloud is a row of pixel circles, painted three times for its shadow, middle and top.
  function makeCloud(width, colors) {
    const height = Math.round(width * 0.42);
    const [picture, paint] = makeCanvas(width, height);
    const puffs = [
      [0.16, 0.76, 0.13],
      [0.34, 0.58, 0.19],
      [0.56, 0.48, 0.2],
      [0.74, 0.64, 0.16],
      [0.88, 0.8, 0.1],
    ];
    colors.forEach((color, layer) => {
      paint.globalCompositeOperation = layer ? "source-atop" : "source-over";
      paint.fillStyle = color;
      const lift = Math.round(layer * height * 0.13);
      for (const [x, y, size] of puffs) {
        const radius = Math.round(size * width);
        for (let row = -radius; row <= radius; row++) {
          const half = Math.round(Math.sqrt(radius * radius - row * row));
          const top = Math.round(y * height) + row - lift;
          if (top < height * 0.94)
            paint.fillRect(Math.round(x * width) - half, top, half * 2, 1);
        }
      }
    });
    return picture;
  }
  const cloudSizes = [70, 104, 150, 230];
  const makeClouds = (colors) =>
    cloudSizes.map((width) => makeCloud(width, colors));

  // Eight turning frames of the ring of light.
  function makePortal() {
    const [width, height] = [66, 188];
    return Array.from({ length: 8 }, (_, frame) => {
      const [picture, paint] = makeCanvas(width, height);
      const turn = (frame / 8) * Math.PI * 2;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const across = (x + 0.5 - width / 2) / 28;
          const down = (y + 0.5 - height / 2) / 86;
          const distance = Math.hypot(across, down);
          const angle = Math.atan2(down, across);
          const ripple = Math.sin(angle * 5 - turn) * 0.03;
          let color;
          if (distance < 0.8 + ripple) {
            const swirl = Math.sin(angle * 2 + distance * 11 - turn);
            color =
              swirl > 0.5 ? "#ffffff" : swirl > -0.3 ? "#d9f6ff" : "#a9e2f7";
          } else if (distance < 0.87 + ripple) color = "#ffffff";
          else if (distance < 0.95 + ripple) color = "#ffe9a3";
          else if (distance < 1.02 + ripple) color = "#f4c64f";
          else if (distance < 1.09 && (x + y + frame) % 3 === 0)
            color = "#ffe9a3";
          if (!color) continue;
          paint.fillStyle = color;
          paint.fillRect(x, y, 1, 1);
        }
      }
      return picture;
    });
  }

  let art;
  const prepare = () =>
    (art ??= {
      day: makeClouds(["#a9c3e0", "#dbe7f4", "#ffffff"]),
      home: makeClouds(["#8b6a9c", "#e59c9a", "#ffd9b8"]),
      portal: makePortal(),
    });

  const ease = (value) => {
    const share = Math.min(1, Math.max(0, value));
    return share * share * (3 - 2 * share);
  };

  function paintSky(paint, width, height, colors) {
    const band = Math.ceil(height / colors.length);
    colors.forEach((color, i) => {
      paint.fillStyle = color;
      paint.fillRect(0, i * band, width, band);
      if (!i) return;
      // A checkered edge softens the step to the band above.
      for (let y = 1; y <= 4; y++)
        for (let x = (y % 2) * 2; x < width; x += y > 2 ? 8 : 4)
          paint.fillRect(x, i * band - y, 2, 1);
    });
  }

  // Clouds drift to the right because the plane flies to the left.
  function paintClouds(paint, clouds, width, height, time, front) {
    const rows = front
      ? [
          [3, 0.05, 0.8, 0.09],
          [2, 0.55, 0.9, 0.08],
          [3, 0.8, 0.86, 0.09],
        ]
      : [
          [0, 0.1, 0.1, 0.012],
          [1, 0.7, 0.05, 0.016],
          [0, 0.5, 0.26, 0.012],
          [1, 0.95, 0.5, 0.02],
          [2, 0.3, 0.62, 0.03],
          [2, 0.8, 0.7, 0.03],
        ];
    for (const [size, across, down, speed] of rows) {
      const cloud = clouds[size];
      const span = width + cloud.width;
      const x = ((across * span + time * speed) % span) - cloud.width;
      paint.drawImage(cloud, Math.round(x), Math.round(down * height));
    }
  }

  function paintPortal(paint, x, y, open, time) {
    if (open <= 0) return;
    const picture = art.portal[Math.floor(time / 90) % 8];
    const width = Math.round(picture.width * open);
    const height = Math.round(picture.height * open);
    paint.drawImage(
      picture,
      Math.round(x - width / 2),
      Math.round(y - height / 2),
      width,
      height,
    );
  }

  function paintRunway(paint, { width, height, map, plane, passed, rolling }) {
    const seconds = rolling ? passed / 1000 : 0;
    const x = runway.start - 64 * seconds * seconds;
    const airborne = Math.max(0, seconds - 1.9);
    const lift = 42 * airborne * airborne;
    const left = Math.round(
      Math.min(
        map.naturalWidth - width,
        Math.max(0, x + planeWidth / 2 - width / 2),
      ),
    );
    const top = Math.round(Math.max(0, runway.center - height * 0.42));
    paint.drawImage(map, left, top, width, height, 0, 0, width, height);
    paint.translate(Math.round(x) - left, runway.y - top);
    paint.fillStyle = "#3a3a5050";
    const shadow = Math.max(60, 210 - lift);
    for (let row = -5; row <= 5; row++) {
      const half = Math.round((shadow / 2) * Math.sqrt(1 - (row / 6) ** 2));
      paint.fillRect(planeWidth / 2 - half, 92 + row, half * 2, 1);
    }
    paint.translate(0, -Math.round(lift));
    paint.translate(150, 70);
    paint.rotate(Math.min(0.16, airborne * 0.16));
    paint.translate(-150, -70);
    if (airborne < 0.7) {
      for (const wheel of [44, 128, 137]) {
        paint.fillStyle = "#8a8fa6";
        paint.fillRect(wheel + 2, 80, 2, 8);
        paint.fillStyle = "#33364a";
        paint.fillRect(wheel, 87, 6, 6);
        paint.fillStyle = "#c6bdd5";
        paint.fillRect(wheel + 2, 89, 2, 2);
      }
    }
    paint.drawImage(plane, 0, 0);
    paint.setTransform(1, 0, 0, 1, 0, 0);
  }

  function paintFlight(paint, scene) {
    const { width, height, plane, stage, passed, time, still } = scene;
    const middle = Math.round(height * 0.4);
    const home = stage === 4 || (stage === 3 && passed > 2300);
    paintSky(paint, width, height, home ? homeSky : daySky);
    const clouds = home ? art.home : art.day;
    paintClouds(paint, clouds, width, height, time, false);

    const waiting = Math.round(
      (width - planeWidth) * (stage === 1 ? 0.5 : 0.8),
    );
    const bob = still ? 0 : Math.round(Math.sin(time / 520) * 3);
    let portalX = Math.round(Math.max(36, width * 0.17));
    let open = 0;
    let x = waiting;
    if (stage === 2) {
      open = ease(passed / 1300);
      const start = (width - planeWidth) * 0.5;
      x = start + (waiting - start) * open;
    } else if (stage === 3 && !home) {
      open = 1;
      const share = Math.min(1, passed / 1900);
      x = waiting - (waiting + planeWidth - portalX) * share * share;
    } else if (stage === 4) {
      // The plane flies on, out of the picture.
      const share = Math.min(1, passed / 2400);
      const start = (width - planeWidth) / 2;
      x = start - (start + planeWidth + 10) * share * share;
    } else if (home) {
      const share = ease((passed - 2300) / 1900);
      portalX = Math.round(width * 0.83);
      open = 1 - ease((passed - 3700) / 800);
      x = portalX + ((width - planeWidth) / 2 - portalX) * share;
    }
    paintPortal(paint, portalX, middle, open, time);
    paint.save();
    if (stage === 3 && open > 0) {
      // Whatever has crossed the ring is on the other side.
      paint.beginPath();
      if (home) paint.rect(0, 0, portalX, height);
      else paint.rect(portalX, 0, width, height);
      paint.clip();
    }
    paint.drawImage(plane, Math.round(x), middle - 66 + bob);
    paint.restore();
    paintClouds(paint, clouds, width, height, time, true);
  }

  // Paints on a small canvas first, so every pixel of the scene has the same size.
  const [stageCanvas, paint] = makeCanvas(1, 1);
  function paintStage(target, scene) {
    prepare();
    const { stage, passed, dpr } = scene;
    const scale = Math.max(
      1,
      Math.round(Math.min(scene.width / 480, scene.height / 300)),
    );
    const width = Math.ceil(scene.width / scale);
    const height = Math.ceil(scene.height / scale);
    if (stageCanvas.width !== width || stageCanvas.height !== height) {
      stageCanvas.width = width;
      stageCanvas.height = height;
    }
    paint.imageSmoothingEnabled = false;
    const small = { ...scene, width, height };
    let flash = 0;
    if (stage === 0 || (stage === 1 && passed < 3400)) {
      paintRunway(paint, { ...small, rolling: stage === 1 });
      if (stage === 1) flash = ease((passed - 2900) / 500);
    } else {
      paintFlight(paint, small);
      if (stage === 1) flash = 1 - ease((passed - 3400) / 700);
      if (stage === 3)
        flash =
          passed < 2300
            ? ease((passed - 1600) / 600)
            : 1 - ease((passed - 2300) / 700);
    }
    if (flash > 0) {
      paint.fillStyle = `rgb(255 255 255 / ${flash})`;
      paint.fillRect(0, 0, width, height);
    }
    target.setTransform(dpr, 0, 0, dpr, 0, 0);
    target.imageSmoothingEnabled = false;
    target.drawImage(stageCanvas, 0, 0, width * scale, height * scale);
  }

  return { durations, paintStage };
})();
