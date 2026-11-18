/**
 * Converts plain text into "stylish" text using Unicode characters, so the result
 * can be pasted anywhere (Instagram, WhatsApp, games) without a special font.
 */

export type StyleCategory = "bold" | "script" | "gothic" | "outline" | "bubble" | "decorated" | "fun";

export interface FontStyle {
  id: string;
  name: string;
  category: StyleCategory;
  transform: (text: string) => string;
}

export const CATEGORY_LABELS: Record<StyleCategory, string> = {
  bold: "Bold & Clean",
  script: "Script",
  gothic: "Gothic",
  outline: "Outline & Mono",
  bubble: "Bubble & Box",
  decorated: "Decorated",
  fun: "Fun",
};

const cp = (n: number) => String.fromCodePoint(n);

/** Maps A–Z / a–z / 0–9 onto a contiguous Unicode block, with per-letter exceptions. */
function offsetStyle(
  upper: number,
  lower: number | null,
  digit: number | null,
  exceptions: Record<string, number> = {},
) {
  return (text: string) =>
    Array.from(text)
      .map((ch) => {
        if (exceptions[ch] !== undefined) return cp(exceptions[ch]);
        const c = ch.codePointAt(0)!;
        if (c >= 65 && c <= 90) return cp(upper + c - 65);
        if (c >= 97 && c <= 122) {
          if (lower === null) {
            const up = String.fromCharCode(c - 32);
            if (exceptions[up] !== undefined) return cp(exceptions[up]);
            return cp(upper + c - 97);
          }
          return cp(lower + c - 97);
        }
        if (c >= 48 && c <= 57 && digit !== null) return cp(digit + c - 48);
        return ch;
      })
      .join("");
}

const LOWER_ALPHA = "abcdefghijklmnopqrstuvwxyz";

function letterMap(target: string, caseInsensitive = true) {
  const glyphs = Array.from(target);
  return (text: string) =>
    Array.from(text)
      .map((ch) => {
        const key = caseInsensitive ? ch.toLowerCase() : ch;
        const i = LOWER_ALPHA.indexOf(key);
        return i >= 0 ? glyphs[i] : ch;
      })
      .join("");
}

const withMark = (mark: string) => (text: string) =>
  Array.from(text)
    .map((ch) => (ch === " " ? ch : ch + mark))
    .join("");

// --- Mathematical alphanumeric families ---
export const bold = offsetStyle(0x1d400, 0x1d41a, 0x1d7ce);
export const italic = offsetStyle(0x1d434, 0x1d44e, null, { h: 0x210e });
export const boldItalic = offsetStyle(0x1d468, 0x1d482, null);
export const script = offsetStyle(0x1d49c, 0x1d4b6, null, {
  B: 0x212c, E: 0x2130, F: 0x2131, H: 0x210b, I: 0x2110, L: 0x2112, M: 0x2133, R: 0x211b,
  e: 0x212f, g: 0x210a, o: 0x2134,
});
export const boldScript = offsetStyle(0x1d4d0, 0x1d4ea, null);
export const fraktur = offsetStyle(0x1d504, 0x1d51e, null, {
  C: 0x212d, H: 0x210c, I: 0x2111, R: 0x211c, Z: 0x2128,
});
export const boldFraktur = offsetStyle(0x1d56c, 0x1d586, null);
export const doubleStruck = offsetStyle(0x1d538, 0x1d552, 0x1d7d8, {
  C: 0x2102, H: 0x210d, N: 0x2115, P: 0x2119, Q: 0x211a, R: 0x211d, Z: 0x2124,
});
export const sans = offsetStyle(0x1d5a0, 0x1d5ba, 0x1d7e2);
export const sansBold = offsetStyle(0x1d5d4, 0x1d5ee, 0x1d7ec);
export const sansItalic = offsetStyle(0x1d608, 0x1d622, null);
export const sansBoldItalic = offsetStyle(0x1d63c, 0x1d656, null);
export const monospace = offsetStyle(0x1d670, 0x1d68a, 0x1d7f6);

// --- Enclosed letters ---
export const circled = (text: string) =>
  Array.from(text)
    .map((ch) => {
      const c = ch.codePointAt(0)!;
      if (c >= 65 && c <= 90) return cp(0x24b6 + c - 65);
      if (c >= 97 && c <= 122) return cp(0x24d0 + c - 97);
      if (c === 48) return cp(0x24ea);
      if (c >= 49 && c <= 57) return cp(0x2460 + c - 49);
      return ch;
    })
    .join("");
export const negativeCircled = offsetStyle(0x1f150, null, null);
export const squared = offsetStyle(0x1f130, null, null);
export const negativeSquared = offsetStyle(0x1f170, null, null);
export const parenthesized = offsetStyle(0x249c, 0x249c, null);

export const fullwidth = (text: string) =>
  Array.from(text)
    .map((ch) => {
      const c = ch.codePointAt(0)!;
      if (c === 32) return cp(0x3000);
      if (c >= 0x21 && c <= 0x7e) return cp(c + 0xfee0);
      return ch;
    })
    .join("");

export const smallCaps = letterMap("ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ");
export const superscript = letterMap("ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖᑫʳˢᵗᵘᵛʷˣʸᶻ");

const FLIP: Record<string, string> = {
  a: "ɐ", b: "q", c: "ɔ", d: "p", e: "ǝ", f: "ɟ", g: "ƃ", h: "ɥ", i: "ᴉ", j: "ɾ", k: "ʞ", l: "l",
  m: "ɯ", n: "u", o: "o", p: "d", q: "b", r: "ɹ", s: "s", t: "ʇ", u: "n", v: "ʌ", w: "ʍ", x: "x",
  y: "ʎ", z: "z", A: "∀", B: "ꓭ", C: "Ɔ", D: "ꓷ", E: "Ǝ", F: "Ⅎ", G: "⅁", H: "H", I: "I", J: "ſ",
  K: "ꓘ", L: "⅂", M: "W", N: "N", O: "O", P: "Ԁ", Q: "Ό", R: "ꓤ", S: "S", T: "⊥", U: "∩", V: "Λ",
  W: "M", X: "X", Y: "⅄", Z: "Z", "1": "Ɩ", "2": "ᄅ", "3": "Ɛ", "4": "ㄣ", "5": "ϛ", "6": "9",
  "7": "ㄥ", "8": "8", "9": "6", "0": "0", ".": "˙", ",": "'", "!": "¡", "?": "¿",
};
export const upsideDown = (text: string) =>
  Array.from(text)
    .reverse()
    .map((ch) => FLIP[ch] ?? ch)
    .join("");

export const strikethrough = withMark("\u0336");
export const underline = withMark("\u0332");
export const slashed = withMark("\u0338");
export const doubleUnderline = withMark("\u0333");

const wrap = (left: string, right: string, base: (t: string) => string) => (text: string) =>
  `${left}${base(text)}${right}`;
const joinWith = (sep: string, base: (t: string) => string = (t) => t) => (text: string) =>
  Array.from(base(text).replace(/\s+/g, " ")).filter((ch) => ch !== " ").join(sep);

export const FONT_STYLES: FontStyle[] = [
  { id: "bold", name: "Bold Serif", category: "bold", transform: bold },
  { id: "sans-bold", name: "Bold Sans", category: "bold", transform: sansBold },
  { id: "italic", name: "Elegant Italic", category: "bold", transform: italic },
  { id: "bold-italic", name: "Bold Italic", category: "bold", transform: boldItalic },
  { id: "sans-bold-italic", name: "Sporty Italic", category: "bold", transform: sansBoldItalic },
  { id: "sans-italic", name: "Soft Italic", category: "bold", transform: sansItalic },
  { id: "small-caps", name: "Small Caps", category: "bold", transform: smallCaps },
  { id: "script", name: "Classic Script", category: "script", transform: script },
  { id: "bold-script", name: "Bold Script", category: "script", transform: boldScript },
  { id: "fraktur", name: "Old English", category: "gothic", transform: fraktur },
  { id: "bold-fraktur", name: "Bold Gothic", category: "gothic", transform: boldFraktur },
  { id: "double-struck", name: "Outline", category: "outline", transform: doubleStruck },
  { id: "monospace", name: "Typewriter", category: "outline", transform: monospace },
  { id: "sans", name: "Minimal Sans", category: "outline", transform: sans },
  { id: "fullwidth", name: "Wide Aesthetic", category: "outline", transform: fullwidth },
  { id: "circled", name: "Bubbles", category: "bubble", transform: circled },
  { id: "negative-circled", name: "Dark Bubbles", category: "bubble", transform: negativeCircled },
  { id: "squared", name: "Boxed", category: "bubble", transform: squared },
  { id: "negative-squared", name: "Dark Boxes", category: "bubble", transform: negativeSquared },
  { id: "parenthesized", name: "Brackets", category: "bubble", transform: parenthesized },
  { id: "royal", name: "Royal Crown", category: "decorated", transform: wrap("꧁༺ ", " ༻꧂", boldScript) },
  { id: "star", name: "Shooting Star", category: "decorated", transform: wrap("★彡 ", " 彡★", sansBold) },
  { id: "hearts", name: "Sweetheart", category: "decorated", transform: wrap("♡ ", " ♡", script) },
  { id: "sound", name: "Soundwave", category: "decorated", transform: wrap("ıllıllı ", " ıllıllı", boldFraktur) },
  { id: "wave", name: "Wavy", category: "decorated", transform: wrap("•´¯`•. ", " .•´¯`•", doubleStruck) },
  { id: "lenticular", name: "Lenticular", category: "decorated", transform: wrap("【 ", " 】", sansBold) },
  { id: "flower", name: "Blossom", category: "decorated", transform: wrap("✿ ", " ✿", smallCaps) },
  { id: "gamer", name: "Gamer Tag", category: "decorated", transform: wrap("▄︻デ ", " ══━一", bold) },
  { id: "sparkle", name: "Sparkle", category: "decorated", transform: wrap("✧･ﾟ: ", " :ﾟ･✧", italic) },
  { id: "upside-down", name: "Upside Down", category: "fun", transform: upsideDown },
  { id: "superscript", name: "Tiny", category: "fun", transform: superscript },
  { id: "strikethrough", name: "Strikethrough", category: "fun", transform: strikethrough },
  { id: "underline", name: "Underlined", category: "fun", transform: underline },
  { id: "double-underline", name: "Double Underline", category: "fun", transform: doubleUnderline },
  { id: "slashed", name: "Slashed", category: "fun", transform: slashed },
  { id: "spaced", name: "Spaced Out", category: "fun", transform: joinWith(" ") },
  { id: "hearts-between", name: "Love Letters", category: "fun", transform: joinWith("♥") },
];

export const MAX_NAME_LENGTH = 40;
