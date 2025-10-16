import type { Row } from "./types";

export const rows: Row[] = [
  {
    type: "truck",
    direction: true,
    speed: 100,
    vehicles: [{ initialTileIndex: -4, color: "#00FF00" }],
  },
  {
    type: "forest",
    trees: [
      { height: 50, tileIndex: 2 },
      { height: 30, tileIndex: -4 },
      { height: 60, tileIndex: 5 },
    ],
  },
  {
    type: "car",
    direction: false,
    speed: 100,
    vehicles: [{ initialTileIndex: 3, color: "#ff5500" }],
  },
];
