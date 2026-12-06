import type { FlowerType } from "./messages";

export type AsciiPalette = {
  center: string;
  highlight: string;
  inner: string;
  mid: string;
  shadow: string;
};

export type GeneratedFlower = {
  rows: string[];
  colors: string[][];
};

export type BouquetSlot = {
  leftPercent: number;
  topPercent: number;
  zIndex: number;
  scale: number;
  rotate: number;
  depthDim: number;
};

// Posisi 7 bunga membentuk buket 3D bertumpuk (belakang -> tengah -> depan)
export const BOUQUET_SLOTS: BouquetSlot[] = [
  { leftPercent: 50, topPercent: 19, zIndex: 20, scale: 0.96, rotate: 0, depthDim: 0.88 },
  { leftPercent: 25, topPercent: 27, zIndex: 15, scale: 0.9, rotate: -14, depthDim: 0.82 },
  { leftPercent: 75, topPercent: 27, zIndex: 15, scale: 0.9, rotate: 14, depthDim: 0.82 },
  { leftPercent: 34, topPercent: 45, zIndex: 35, scale: 1.06, rotate: -7, depthDim: 0.95 },
  { leftPercent: 66, topPercent: 45, zIndex: 35, scale: 1.06, rotate: 7, depthDim: 0.95 },
  { leftPercent: 21, topPercent: 59, zIndex: 25, scale: 0.88, rotate: -18, depthDim: 0.88 },
  { leftPercent: 51, topPercent: 57, zIndex: 50, scale: 1.16, rotate: 3, depthDim: 1.0 },
];

export const FLOWER_PALETTES: Record<FlowerType, AsciiPalette> = {
  tulip: {
    center: "#FFE66D",
    highlight: "#FFE5EC",
    inner: "#FF4D79",
    mid: "#FF85A1",
    shadow: "#9E1B43",
  },
  sunflower: {
    center: "#5C3A21",
    highlight: "#FFF9C4",
    inner: "#FFB703",
    mid: "#F4A261",
    shadow: "#9C5214",
  },
  lavender: {
    center: "#FFF0F6",
    highlight: "#F3E8FF",
    inner: "#9D4EDD",
    mid: "#C77DFF",
    shadow: "#5A189A",
  },
  daisy: {
    center: "#FFD166",
    highlight: "#FFFFFF",
    inner: "#2EC4B6",
    mid: "#80ED99",
    shadow: "#1B6B63",
  },
  cherry: {
    center: "#FFE5EC",
    highlight: "#FFF0F3",
    inner: "#FB6F92",
    mid: "#FF8FAB",
    shadow: "#A4133C",
  },
  rose: {
    center: "#FFF1E6",
    highlight: "#FFD6E0",
    inner: "#E63946",
    mid: "#FF758F",
    shadow: "#78001A",
  },
  lily: {
    center: "#FFD166",
    highlight: "#FFF5FF",
    inner: "#D946EF",
    mid: "#F0ABFC",
    shadow: "#701A75",
  },
};

const SHADE_CHARS = [" ", ".", ":", "-", "=", "+", "*", "#", "%", "@"];

/**
 * Menghasilkan bunga ASCII 3D dengan pencahayaan arah (top-left light),
 * kelengkungan kelopak (heightmap), dan shading per karakter.
 */
export function generateAsciiFlower(flower: FlowerType): GeneratedFlower {
  const cols = 31;
  const rowsCount = 19;
  const cx = (cols - 1) / 2;
  const cy = (rowsCount - 1) / 2;
  const palette = FLOWER_PALETTES[flower];

  const petalCount =
    flower === "sunflower"
      ? 10
      : flower === "daisy"
        ? 8
        : flower === "cherry"
          ? 5
          : 6;

  const sharpness =
    flower === "lily" || flower === "tulip"
      ? 1.95
      : flower === "rose"
        ? 0.95
        : 1.45;

  const rows: string[] = [];
  const colors: string[][] = [];

  for (let y = 0; y < rowsCount; y++) {
    let rowStr = "";
    const rowColors: string[] = [];

    for (let x = 0; x < cols; x++) {
      // Koreksi aspek karakter monospace agar proporsi bunga bulat 3D
      const dx = (x - cx) * 0.54;
      const dy = y - cy;
      const r = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);

      const wave = Math.abs(Math.cos((angle * petalCount) / 2));
      const maxRadius = 2.2 + Math.pow(wave, sharpness) * 6.1;

      if (r > maxRadius) {
        rowStr += " ";
        rowColors.push("transparent");
        continue;
      }

      const normR = r / maxRadius;

      // Benang sari 3D di pusat bunga
      if (r < 1.45) {
        const isTip = r > 0.75 && Math.sin(angle * 6) > 0.3;
        rowStr += r < 0.65 ? "@" : isTip ? "*" : "+";
        rowColors.push(palette.center);
        continue;
      }

      // Simulasi pencahayaan 3D dari kiri-atas (-0.6, -0.7)
      const nx = dx / (r + 0.001);
      const ny = dy / (r + 0.001);
      const lightDot = nx * -0.58 + ny * -0.72; // [-1, 1]
      const cupDepth = Math.sin(normR * Math.PI) * 0.45; // kelopak melengkung ke luar lalu turun
      const vein = Math.abs(Math.sin((angle * petalCount) / 2));

      const luminance = Math.max(
        0.12,
        Math.min(
          0.99,
          0.52 + lightDot * 0.28 + cupDepth - normR * 0.26 + (1 - vein) * 0.14
        )
      );

      const charIdx = Math.min(
        SHADE_CHARS.length - 1,
        Math.max(1, Math.floor(luminance * SHADE_CHARS.length))
      );

      rowStr += SHADE_CHARS[charIdx];

      if (luminance > 0.78) {
        rowColors.push(palette.highlight);
      } else if (normR < 0.42) {
        rowColors.push(palette.inner);
      } else if (luminance < 0.42) {
        rowColors.push(palette.shadow);
      } else {
        rowColors.push(palette.mid);
      }
    }

    rows.push(rowStr);
    colors.push(rowColors);
  }

  return { rows, colors };
}

// Tangkai & daun hijau 3D ASCII di bagian bawah buket
export const STEMS_ART: string[] = [
  "        \\    |   \\  |  /   |    /        ",
  "         \\   |    \\ | /    |   /         ",
  "      .   \\  |     \\|/     |  /   .      ",
  "     /#\\   \\ |    /|||\\    | /   /#\\     ",
  "    (###)   \\|   / ||| \\   |/   (###)    ",
  "     \\#/     \\  /  |||  \\  /     \\#/     ",
  "              \\|   |||   |/              ",
  "               \\   |||   /               ",
  "               [===🎀===]                ",
  "                /  |||  \\                ",
  "               /   |||   \\               ",
];
