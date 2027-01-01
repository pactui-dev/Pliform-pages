/** The background: squares standing on a corner, in tones close to each other. The build draws it as SVG, film.js moves it. */
export const SIZE = 132; // from corner to corner
const COLS = 10;
const ROWS = 16; // half steps, even, so that it repeats
const TONES = {
  light: ["#ffffff", "#fbf9f7", "#f6f3f0", "#f1edea", "#fdf0e6"],
  dark: ["#131110", "#171513", "#1b1816", "#201c19", "#2a1a0f"],
};
export const tones = (dark) => TONES[dark ? "dark" : "light"];

/** Which tone a square has. `turn` is the scene: every scene lays them differently. */
export function pick(col, row, turn = 0) {
  const a = ((col % COLS) + COLS) % COLS;
  const b = ((row % ROWS) + ROWS) % ROWS;
  const n = Math.abs(Math.sin(a * 127.1 + b * 311.7 + turn * 74.7) * 43758.5453) % 1;
  return n > 0.93 ? 4 : Math.floor((n / 0.93) * 4);
}

export const middle = (col, row) => [(col + (row % 2 ? 0.5 : 0)) * SIZE, (row * SIZE) / 2];

export function mosaic(dark) {
  const h = SIZE / 2;
  const t = tones(dark);
  let d = "";
  for (let row = 0; row <= ROWS; row++)
    for (let col = -1; col <= COLS; col++) {
      const [x, y] = middle(col, row);
      d += `<path fill="${t[pick(col, row)]}" d="M${x} ${y - h}l${h} ${h}-${h} ${h}-${h}-${h}z"/>`;
    }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${COLS * SIZE}" height="${(ROWS * SIZE) / 2}" viewBox="0 0 ${COLS * SIZE} ${(ROWS * SIZE) / 2}">${d}</svg>`;
}
