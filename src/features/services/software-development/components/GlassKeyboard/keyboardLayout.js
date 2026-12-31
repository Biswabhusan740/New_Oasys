/* ══════════════════════════════════════════════════════════════════════════
   REALISTIC QWERTY KEYBOARD LAYOUT DEFINITION
   - Full 5-row standard mechanical keyboard geometry
   - Accurate standard key unit widths (1u, 1.25u, 1.5u, 1.75u, 2.25u, 5.5u)
   - Code mapping to standard KeyboardEvent.code
   - Story key tagging (R: React, A: API, D: Database, C: Cloud, T: Testing, G: Git, Enter: Deploy)
   ══════════════════════════════════════════════════════════════════════════ */

/* ══════════════════════════════════════════════════════════════════════════
   EXPANSIVE 3D LIQUID GLASS KEYBOARD GRID (FULL-SCREEN HERO COVERAGE)
   - Exact React Bits Pro parameters:
     * size: 0.44 (scaled KEY_SIZE: 1.05)
     * spacing: 0.32 (KEY_GAP = KEY_SIZE * 0.32 = 0.336)
     * height: 0.5 (KEY_DEPTH = KEY_SIZE * 0.5 = 0.525)
     * taper: 0.72 (top width = 72% of base)
     * radius: 0.08
     * bevel: 0.05
   - Expansive 7-row x 15-column mechanical grid covering full hero field
   - Independent 3D keycaps sitting directly on infinite dark matte floor
   ══════════════════════════════════════════════════════════════════════════ */

export const KEY_SIZE = 0.92;
export const KEY_DEPTH = KEY_SIZE * 0.50; // height: 0.50 (exact Ember preset)
export const KEY_THICKNESS = KEY_DEPTH;
export const KEY_GAP = KEY_SIZE * 0.30; // spacing: 0.30 (exact Ember preset)
export const KEY_TAPER = 0.72; // taper: 0.72
export const KEY_RADIUS = KEY_SIZE * 0.08; // radius: 0.08
export const KEY_BEVEL = KEY_SIZE * 0.050; // bevel: 0.050
export const KEY_DISH = 0.040; // dish: 0.040

export const EXPANDED_ROWS = [
  // ROW 0: Top Alphabet Row
  [
    { code: "Escape", label: "ESC", width: 1 },
    { code: "Row0_Q", label: "Q", width: 1 },
    { code: "Row0_W", label: "W", width: 1 },
    { code: "Row0_E", label: "E", width: 1 },
    { code: "Row0_R", label: "R", width: 1 },
    { code: "Row0_T", label: "T", width: 1 },
    { code: "Row0_Y", label: "Y", width: 1 },
    { code: "Row0_U", label: "U", width: 1 },
    { code: "Row0_I", label: "I", width: 1 },
    { code: "Row0_O", label: "O", width: 1 },
    { code: "Row0_P", label: "P", width: 1 },
    { code: "Row0_A", label: "A", width: 1 },
    { code: "Row0_S", label: "S", width: 1 },
    { code: "Row0_D", label: "D", width: 1 },
    { code: "Row0_F", label: "F", width: 1 },
  ],
  // ROW 1: Number & Alphabet Row (1, 2, 3 as seen in Image 2)
  [
    { code: "Backquote", label: "~", width: 1 },
    { code: "Digit1", label: "1", width: 1 },
    { code: "Digit2", label: "2", width: 1 },
    { code: "Digit3", label: "3", width: 1 },
    { code: "Digit4", label: "4", width: 1 },
    { code: "Digit5", label: "5", width: 1 },
    { code: "Digit6", label: "6", width: 1 },
    { code: "Digit7", label: "7", width: 1 },
    { code: "Digit8", label: "8", width: 1 },
    { code: "Digit9", label: "9", width: 1 },
    { code: "Digit0", label: "0", width: 1 },
    { code: "Minus", label: "-", width: 1 },
    { code: "Equal", label: "=", width: 1 },
    { code: "Backspace", label: "⌫", width: 1.2 },
    { code: "Row1_Z", label: "Z", width: 1 },
  ],
  // ROW 2: Primary QWERTY Alphabet Row
  [
    { code: "Tab", label: "TAB", width: 1.2 },
    { code: "KeyQ", label: "Q", width: 1 },
    { code: "KeyW", label: "W", width: 1 },
    { code: "KeyE", label: "E", width: 1 },
    { code: "KeyR", label: "R", width: 1 },
    { code: "KeyT", label: "T", width: 1 },
    { code: "KeyY", label: "Y", width: 1 },
    { code: "KeyU", label: "U", width: 1 },
    { code: "KeyI", label: "I", width: 1 },
    { code: "KeyO", label: "O", width: 1 },
    { code: "KeyP", label: "P", width: 1 },
    { code: "BracketLeft", label: "[", width: 1 },
    { code: "BracketRight", label: "]", width: 1 },
    { code: "Backslash", label: "\\", width: 1 },
    { code: "Row2_X", label: "X", width: 1 },
  ],
  // ROW 3: Primary Home Alphabet Row (A, S, D, F, G, H, J, K, L)
  [
    { code: "CapsLock", label: "CAPS", width: 1.3 },
    { code: "KeyA", label: "A", width: 1 },
    { code: "KeyS", label: "S", width: 1 },
    { code: "KeyD", label: "D", width: 1 },
    { code: "KeyF", label: "F", width: 1 },
    { code: "KeyG", label: "G", width: 1 },
    { code: "KeyH", label: "H", width: 1 },
    { code: "KeyJ", label: "J", width: 1 },
    { code: "KeyK", label: "K", width: 1 },
    { code: "KeyL", label: "L", width: 1 },
    { code: "Semicolon", label: ";", width: 1 },
    { code: "Quote", label: "'", width: 1 },
    { code: "Enter", label: "ENTER", width: 1.5 },
    { code: "Row3_C", label: "C", width: 1 },
  ],
  // ROW 4: Primary Bottom Alphabet Row (Z, X, C, V, B, N, M)
  [
    { code: "ShiftLeft", label: "SHIFT", width: 1.4 },
    { code: "KeyZ", label: "Z", width: 1 },
    { code: "KeyX", label: "X", width: 1 },
    { code: "KeyC", label: "C", width: 1 },
    { code: "KeyV", label: "V", width: 1 },
    { code: "KeyB", label: "B", width: 1 },
    { code: "KeyN", label: "N", width: 1 },
    { code: "KeyM", label: "M", width: 1 },
    { code: "Comma", label: "<", width: 1 },
    { code: "Period", label: ">", width: 1 },
    { code: "Slash", label: "/", width: 1 },
    { code: "ShiftRight", label: "SHIFT", width: 1.4 },
    { code: "Row4_V", label: "V", width: 1 },
    { code: "Row4_B", label: "B", width: 1 },
  ],
  // ROW 5: Modifiers & Alphabet Extension Row
  [
    { code: "ControlLeft", label: "CTRL", width: 1.2 },
    { code: "MetaLeft", label: "CMD", width: 1.1 },
    { code: "AltLeft", label: "ALT", width: 1.1 },
    { code: "Space", label: "", width: 4.8 },
    { code: "AltRight", label: "ALT", width: 1.1 },
    { code: "MetaRight", label: "CMD", width: 1.1 },
    { code: "Fn", label: "FN", width: 1 },
    { code: "ControlRight", label: "CTRL", width: 1.2 },
    { code: "Row5_N", label: "N", width: 1 },
    { code: "Row5_M", label: "M", width: 1 },
    { code: "Row5_K", label: "K", width: 1 },
  ],
  // ROW 6: Foreground Atmosphere Alphabet Row
  [
    { code: "Aux_A", label: "A", width: 1 },
    { code: "Aux_B", label: "B", width: 1 },
    { code: "Aux_C", label: "C", width: 1 },
    { code: "Aux_D", label: "D", width: 1 },
    { code: "Aux_E", label: "E", width: 1 },
    { code: "Aux_F", label: "F", width: 1 },
    { code: "Aux_G", label: "G", width: 1 },
    { code: "Aux_H", label: "H", width: 1 },
    { code: "Aux_I", label: "I", width: 1 },
    { code: "Aux_J", label: "J", width: 1 },
    { code: "Aux_K", label: "K", width: 1 },
    { code: "Aux_L", label: "L", width: 1 },
    { code: "Aux_M", label: "M", width: 1 },
    { code: "Aux_N", label: "N", width: 1 },
    { code: "Aux_O", label: "O", width: 1 },
  ],
];

export const RAW_ROWS = EXPANDED_ROWS;

export function buildKeyboardLayout() {
  const rowCount = EXPANDED_ROWS.length;
  const rowWidths = EXPANDED_ROWS.map((row) =>
    row.reduce((sum, k) => sum + k.width * KEY_SIZE + KEY_GAP, -KEY_GAP)
  );
  const maxRowWidth = Math.max(...rowWidths);
  const totalDepth = rowCount * KEY_SIZE + (rowCount - 1) * KEY_GAP;

  const keys = [];

  EXPANDED_ROWS.forEach((row, rowIndex) => {
    const thisRowWidth = rowWidths[rowIndex];
    let currentX = -thisRowWidth / 2;
    const z = -totalDepth / 2 + rowIndex * (KEY_SIZE + KEY_GAP) + KEY_SIZE / 2;
    const y = 0;

    row.forEach((k) => {
      const actualWidth = k.width * KEY_SIZE + (k.width - 1) * KEY_GAP;
      const x = currentX + actualWidth / 2;

      keys.push({
        ...k,
        actualWidth,
        actualHeight: KEY_SIZE,
        actualDepth: KEY_DEPTH,
        position: [x, y, z],
        rotation: [0, 0, 0],
        gridX: x,
        gridZ: z,
        rowIndex,
      });

      currentX += actualWidth + KEY_GAP;
    });
  });

  return {
    keys,
    totalWidth: maxRowWidth,
    totalDepth,
  };
}

export const KEYBOARD_LAYOUT = buildKeyboardLayout();

