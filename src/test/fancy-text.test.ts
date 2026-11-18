import { describe, expect, it } from "vitest";
import { bold, circled, doubleStruck, script, upsideDown, FONT_STYLES } from "@/lib/fancy-text";

describe("fancy text", () => {
  it("converts letters and digits to bold", () => {
    expect(bold("Ab1")).toBe("𝐀𝐛𝟏");
  });
  it("uses the reserved script letters", () => {
    expect(script("Be")).toBe("ℬℯ");
  });
  it("uses the reserved outline letters", () => {
    expect(doubleStruck("CR")).toBe("ℂℝ");
  });
  it("circles letters and digits", () => {
    expect(circled("a1")).toBe("ⓐ①");
  });
  it("flips and reverses text", () => {
    expect(upsideDown("ab")).toBe("qɐ");
  });
  it("leaves spaces and unsupported characters alone", () => {
    expect(bold("A é")).toBe("𝐀 é");
  });
  it("has unique style ids", () => {
    const ids = FONT_STYLES.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
