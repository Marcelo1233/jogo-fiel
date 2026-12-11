// Scene coordinates are percentages of the 16:9 stage (x of width, y of height), measured at the feet.
export type Rect = [x1: number, y1: number, x2: number, y2: number];

export const BLOCKED: Rect[] = [
  [0, 0, 100, 45.5], // house, greenhouse, trees, back fence
  [0, 0, 12, 71], // left fence and forest
  [92.5, 0, 100, 100], // right fence
  [70.5, 41, 90, 59.5], // pond and dock
  [0, 70.5, 44.5, 75.5], // front fence left of the gate
  [53.5, 70.5, 100, 75.5], // front fence right of the gate
  [0, 80, 45.2, 100], // river left of the bridge
  [52.3, 80, 100, 100], // river right of the bridge
];

export const WALK_SPEED = 9;
export const MAILBOX = { x: 60, y: 47 };
export const nearMailbox = (x: number, y: number) => Math.hypot(x - MAILBOX.x, (y - MAILBOX.y) / 1.6) <= 4;
export const SWING = { x: 77, y: 37 };
export const nearSwing = (x: number, y: number) => Math.hypot(x - SWING.x, (y - SWING.y) / 1.6) <= 4;
// A narrow grassy approach beside the tree; the pond remains blocked.
const swingPath = (x: number, y: number) =>
  (x >= 65 && x <= 70 && y >= 35 && y <= 46) ||
  (x >= 65 && x <= 80 && y >= 35 && y <= 40.5);
export const isFree = (x: number, y: number) => swingPath(x, y) ||
  x > 1 && x < 99 && y > 1 && y < 99 && !BLOCKED.some(([a, b, c, d]) => x > a && x < c && y > b && y < d);

export const GARDEN: Rect = [12, 47, 37.5, 68.5];
export const inRect = (x: number, y: number, [a, b, c, d]: Rect) => x >= a && x <= c && y >= b && y <= d;

export const SPOTS = [
  { ...MAILBOX, label: "Caixa de correio", text: "Uma cartinha! \"Bem-vinda ao seu refúgio 💌\"" },
  { x: 34, y: 37, label: "Banco", text: "Você descansa um pouquinho no banco. Que paz… ☁️" },
  { ...SWING, label: "Balanço", text: "Wiii! Você balança sob a grande árvore 🌳" },
  { x: 70, y: 62, label: "Piquenique", text: "Hmm, um lanchinho da cesta! +5 energia 🧺" },
  { x: 53, y: 45, label: "Casa", text: "A porta de coração está trancada… por enquanto 💜" },
  { x: 25, y: 46, label: "Estufa", text: "As mudinhas da estufa estão crescendo bem 🌿" },
];

/** Advance a game clock by minutes, rolling the weekday. */
const DAYS = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
export function advanceClock(c: { min: number; day: number; date: number }, by: number) {
  let min = c.min + by;
  let { day, date } = c;
  while (min >= 1440) {
    min -= 1440;
    day = (day + 1) % 7;
    date = date >= 30 ? 1 : date + 1;
  }
  return { min, day, date };
}
export const formatClock = (c: { min: number; day: number; date: number }) => ({
  time: `${String(Math.floor(c.min / 60)).padStart(2, "0")}:${String(c.min % 60).padStart(2, "0")}`,
  date: `${DAYS[c.day] ?? ""}, ${c.date}`,
});
