import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildMetadata } from "@/app/metadata";
import { en } from "@/content/en";
import { fr } from "@/content/fr";

const publicDir = join(__dirname, "../public");

/** Reads the 32-bit bitmaps of an .ico file. `pixel(x, y)` returns "#RRGGBBAA", from the top left. */
function readIco(file: Buffer) {
  expect([file.readUInt16LE(0), file.readUInt16LE(2)]).toEqual([0, 1]);
  return Array.from({ length: file.readUInt16LE(4) }, (_, i) => {
    const entry = 6 + 16 * i;
    const [width, height] = [file[entry], file[entry + 1]];
    const length = file.readUInt32LE(entry + 8);
    const start = file.readUInt32LE(entry + 12);
    const bitmap = file.subarray(start, start + length);
    expect(bitmap).toHaveLength(length);
    expect([bitmap.readInt32LE(4), bitmap.readUInt16LE(14)]).toEqual([width, 32]);
    // Rows are stored bottom to top, each pixel as blue, green, red, alpha.
    const pixel = (x: number, y: number) => {
      const [b, g, r, a] = bitmap.subarray(40 + ((height - 1 - y) * width + x) * 4);
      return `#${Buffer.from([r, g, b, a]).toString("hex").toUpperCase()}`;
    };
    return { width, height, pixel };
  });
}

describe("favicon.ico", () => {
  const icons = readIco(readFileSync(join(publicDir, "favicon.ico")));
  const svg = readFileSync(join(publicDir, "favicon.svg"), "utf8");
  const [background, letters] = [...svg.matchAll(/fill="(#[0-9A-F]{6})"/g)].map(([, color]) => color);

  it("contains the 16, 32 and 48px sizes", () => {
    expect(icons.map(({ width, height }) => [width, height])).toEqual([[16, 16], [32, 32], [48, 48]]);
  });

  it("uses the background color of favicon.svg up to the corners, at every size", () => {
    for (const { width, height, pixel } of icons) {
      const corners = [pixel(0, 0), pixel(width - 1, 0), pixel(0, height - 1), pixel(width - 1, height - 1)];
      expect(corners).toEqual(Array(4).fill(`${background}FF`));
    }
  });

  it("draws the monogram in the letter color of favicon.svg", () => {
    // Checked at the largest size: at 16px the strokes are thinner than a pixel, so every one is blended.
    const { width, height, pixel } = icons[icons.length - 1];
    const colors = Array.from({ length: width * height }, (_, i) => pixel(i % width, Math.floor(i / width)));
    expect(colors).toContain(`${letters}FF`);
  });
});

describe("icons metadata", () => {
  it.each([en, fr])("keeps the SVG and Apple icons for $locale, and both files exist", (content) => {
    expect(buildMetadata(content).icons).toEqual({
      icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
      apple: "/apple-touch-icon.png",
    });
    expect(existsSync(join(publicDir, "favicon.svg"))).toBe(true);
    expect(existsSync(join(publicDir, "apple-touch-icon.png"))).toBe(true);
  });
});
