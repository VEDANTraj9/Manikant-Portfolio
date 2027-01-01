/** Lightning bolt outline, drawn for a 110 x 200 viewBox. */
export const BOLT_PATH = "M62 0 8 92h34L18 200 104 78H64L92 0z";

/** The name in Elder Futhark runes, drawn as strokes (10 x 16) so no rune font is needed. */
export const RUNES: Record<string, string> = {
  M: "M0 16V0L10 7M10 16V0L0 7",
  A: "M1 16V0L9 5M1 6L9 11",
  N: "M5 0V16M1 5L9 11",
  I: "M5 0V16",
  K: "M8 2L2 8L8 14",
  T: "M5 16V0M0 5L5 0L10 5",
  U: "M1 16V0L9 6V16",
  R: "M1 16V0L8 4L1 8L8 16",
  "·": "M5 5L8 8L5 11L2 8Z",
};

export const INSCRIPTION = "MANIKANT·KUMAR·MANIKANT·KUMAR·".split("");
