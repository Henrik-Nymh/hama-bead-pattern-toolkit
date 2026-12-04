// Hama bead palettes.
// RGB values: github.com/maxcleme/beadcolors (MIT License, (c) 2020 maxcleme), raw/hama*.csv.
// Mini and Maxi use the same values as Midi; they only offer fewer colours.
(function (H) {
  'use strict';

  const RGB = '1:e5ecf1 2:e4e4c5 3:e9c704 4:d14803 5:b4060e 6:ea8aa5 7:712297 8:0239a3 9:025bc3 ' +
    '10:027643 11:19cda7 12:3e271a 13:c02435 14:e4aa32 15:487ed5 16:37b876 17:838f98 18:141315 ' +
    '19:d8d2ce 20:8d2a0f 21:be6c21 22:91020a 24:683e9a 25:87593d 26:e8a498 27:dcb18e 28:1e2c1c ' +
    '29:bf0142 30:4e0c1b 31:489ab9 32:ff208d 33:ff3956 34:e5ef13 35:ff2833 36:2353b0 37:06b73c ' +
    '38:fd8600 39:f1f21c 40:fe630b 41:2659b2 42:0cbd51 43:e7e45a 44:f96160 45:8e69cd 46:51aee4 ' +
    '47:80df96 48:d67ad1 49:0facd1 55:faf8ed 56:edbf9f 57:c4d0e3 60:f0981e 61:d99350 62:48474a ' +
    '63:42312f 64:efebe4 70:a5b3c0 71:445059 72:f097b0 73:59aef5 74:5b55bd 75:b78c6d 76:8a5937 ' +
    '77:ced1c8 78:f7c1aa 79:f87633 82:91175a 83:037a9f 84:687836 95:dd9ba3 96:b491ad 97:8aafc2 ' +
    '98:94cca4 101:a9c39b 102:356b2d 103:ffe660 104:bcd122 105:ffac78 106:ccc5ed 107:6a87c1 ' +
    '108:2a2536 109:8a847f 110:838956 111:835854 112:ad8a82 113:5f887b 114:9a2c31 115:6e975f ' +
    '116:222838 117:777169 118:612932 119:4167b4';

  // code: name
  const NAMES = {
    1: 'White', 2: 'Cream', 3: 'Yellow', 4: 'Orange',
    5: 'Red', 6: 'Pink', 7: 'Purple', 8: 'Blue',
    9: 'Light Blue', 10: 'Green', 11: 'Light Green',
    12: 'Brown', 13: 'Transparent Red',
    14: 'Transparent Yellow', 15: 'Transparent Blue',
    16: 'Transparent Green', 17: 'Grey', 18: 'Black',
    19: 'Clear', 20: 'Reddish Brown', 21: 'Light Brown',
    22: 'Dark Red', 24: 'Translucent Purple',
    25: 'Translucent Brown', 26: 'Matt Rose',
    27: 'Beige', 28: 'Dark Green', 29: 'Claret',
    30: 'Burgundy', 31: 'Turquoise', 32: 'Neon Fuchsia',
    33: 'Cerise', 34: 'Neon Yellow', 35: 'Neon Red',
    36: 'Neon Blue', 37: 'Neon Green', 38: 'Neon Orange',
    39: 'Fluorescent Yellow', 40: 'Fluorescent Orange',
    41: 'Fluorescent Blue', 42: 'Fluorescent Green',
    43: 'Pastel Yellow', 44: 'Pastel Red',
    45: 'Pastel Purple', 46: 'Pastel Blue',
    47: 'Pastel Green', 48: 'Pastel Pink', 49: 'Azure',
    55: 'Glow Green', 56: 'Glow Red',
    57: 'Glow Blue', 60: 'Teddybear Brown', 61: 'Gold',
    62: 'Silver', 63: 'Bronze', 64: 'Pearl',
    70: 'Light Grey', 71: 'Dark Grey', 72: 'Translucent Pink',
    73: 'Translucent Aqua', 74: 'Translucent Lilac',
    75: 'Tan', 76: 'Nougat', 77: 'Cloudy White',
    78: 'Light Peach', 79: 'Apricot', 82: 'Plum',
    83: 'Petrol Blue', 84: 'Olive Green', 95: 'Pastel Rose',
    96: 'Pastel Lilac', 97: 'Pastel Ice Blue',
    98: 'Pastel Mint', 101: 'Eucalyptus', 102: 'Forest Green',
    103: 'Light Yellow', 104: 'Lime', 105: 'Light Apricot',
    106: 'Light Lavender', 107: 'Lavender', 108: 'Aubergine',
    109: 'Cloudy Grey', 110: 'Matcha', 111: 'Dark Blush',
    112: 'Blush', 113: 'Aqua', 114: 'Cherry Red',
    115: 'Bright Green', 116: 'Midnight Blue', 117: 'Taupe Grey',
    118: 'Maroon Red', 119: 'Sky Blue',
  };

  const GROUPS = [
    { id: 'std', name: 'Common colours', on: true },
    { id: 'pastel', name: 'Pastel', on: true },
    { id: 'new', name: 'Newer colours (101–119)', on: false },
    { id: 'trans', name: 'Transparent', on: false },
    { id: 'neon', name: 'Neon and fluorescent', on: false },
    { id: 'special', name: 'Glow, metallic and pearl', on: false },
  ];

  function groupOf(code) {
    if (code >= 101) return 'new';
    if ([13, 14, 15, 16, 19, 24, 25, 72, 73, 74].includes(code)) return 'trans';
    if (code === 32 || (code >= 34 && code <= 42)) return 'neon';
    if ([55, 56, 57, 61, 62, 63, 64].includes(code)) return 'special';
    if ((code >= 43 && code <= 48) || (code >= 95 && code <= 98)) return 'pastel';
    return 'std';
  }

  const MINI = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 24, 26, 27, 28,
    29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 42, 43, 44, 45, 46, 47, 48, 49, 60, 70, 71, 75, 76, 77, 78, 79, 82,
    83, 84, 95, 96, 97, 98, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116,
    117, 118, 119];
  const MAXI = [1, 3, 5, 7, 9, 10, 17, 18, 20, 26, 32, 34, 35, 36, 37, 38, 43, 44, 45, 46, 47, 48, 60, 70, 79];

  const ALL = RGB.split(' ').map((s) => {
    const [c, hex] = s.split(':');
    const code = +c;
    const n = parseInt(hex, 16);
    return {
      code,
      label: String(code).padStart(2, '0'),
      name: NAMES[code],
      en: NAMES[code],
      rgb: [(n >> 16) & 255, (n >> 8) & 255, n & 255],
      hex: '#' + hex,
      group: groupOf(code),
    };
  });

  // Bead sizes. pitch = distance between peg centres in mm.
  // Board presets: Midi large square (29x29, 841 pegs) and small square (14x14, 196 pegs) are
  // confirmed; Mini 57x57 and Maxi 8x8 are best guesses, the user can type their own size.
  const TYPES = {
    midi: { name: 'Midi (5 mm)', pitch: 5, codes: ALL.map((c) => c.code),
      boards: [{ n: 29, name: 'Large square board, 29 × 29' }, { n: 14, name: 'Small square board, 14 × 14' }] },
    mini: { name: 'Mini (2.5 mm)', pitch: 2.5, codes: MINI,
      boards: [{ n: 57, name: 'Large square board, approx. 57 × 57' }] },
    maxi: { name: 'Maxi (10 mm)', pitch: 10, codes: MAXI,
      boards: [{ n: 8, name: 'Small square board, 8 × 8' }] },
  };

  H.palette = { ALL, GROUPS, TYPES, groupOf, byCode: new Map(ALL.map((c) => [c.code, c])) };
})(globalThis.Hama = globalThis.Hama || {});
