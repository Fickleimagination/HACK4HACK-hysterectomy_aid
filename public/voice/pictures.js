// Every drawing in the app, as inline SVG, so there is nothing extra to download on 2G and they are
// saved for airplane mode with the rest of the code. Screens keep naming a picture by its emoji.
// Drawings stay neutral on purpose: a person glancing at the phone should not learn what it is about.

const TEAL = '#0d5257', DEEP = '#093f44', LEAF = '#2f8f7a', GOLD = '#f6a821', CREAM = '#fff3d6';
const SKIN = '#b97a4e', SHADE = '#96593a', HAIR = '#2b1b18', INDIGO = '#34509a', WHITE = '#fff';

const at = (x, y, size, art) => `<g transform="translate(${x} ${y}) scale(${size})">${art}</g>`;
const line = (d, colour, width) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const shape = (d, colour) => `<path d="${d}" fill="${colour}"/>`;
const dot = (x, y, r, colour) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`;

// Every picture sits on the same evening sky and sun, and is never cropped: spare space is sky.
const scene = art => `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true">` +
  dot(160, 104, 82, '#17696b') + dot(160, 104, 66, GOLD) + art + '</svg>';

const HAPPY = 'M-4 15q4 4 8 0', CALM = 'M-4 16h8', HURT = 'M-5 18q5 -6 10 0';

const face = mouth => shape('M-15 -4C-15 20 -7 27 0 27S15 20 15 -4C15 -22 -15 -22 -15 -4Z', SKIN) +
  shape('M4 26C11 22 15 13 15 -4C15 -10 12 -15 8 -17C11 0 10 15 4 26Z', SHADE) +
  line('M-9 2q3 -3 6 0M4 2q3 -3 6 0', HAIR, 2) + line(mouth, HAIR, 2) +
  (mouth === HURT ? line('M-10 -4l6 -3M10 -4l-6 -3', HAIR, 2) : '');

// A woman with her sari over her head. Head at 0,0; shoulders reach y = 100.
const woman = (sari, edge, mouth = CALM) =>
  shape('M-54 104C-54 64 -34 52 -26 40C-34 8 -26 -32 0 -32S34 8 26 40C34 52 54 64 54 104Z', sari) +
  shape('M54 104C54 64 34 52 26 40C34 8 26 -32 0 -32C20 -26 24 8 16 40C30 60 34 80 34 104Z', 'rgba(0,0,0,.16)') +
  shape('M-19 0C-20 -26 20 -26 19 0L12 26H-12Z', HAIR) + shape('M-7 20H7V42Q0 50 -7 42Z', SHADE) + face(mouth) +
  shape('M-15 -4C-15 -22 15 -22 15 -4C11 -12 5 -15 0 -17C-5 -15 -11 -12 -15 -4Z', HAIR) + dot(0, -6, 2, '#8c1c2c') +
  line('M-16 44C-26 12 -24 -26 0 -27S26 12 16 44Q4 66 -34 72', edge, 5);

const doctor = shape('M-54 104C-54 66 -30 52 0 48C30 52 54 66 54 104Z', WHITE) +
  shape('M54 104C54 66 30 52 8 49C26 62 34 80 34 104Z', '#d5e3e2') + shape('M-14 50L0 74L14 50L0 44Z', LEAF) +
  shape('M-20 10C-26 -28 26 -28 20 10L16 30H-16Z', HAIR) + shape('M-7 20H7V46Q0 54 -7 46Z', SHADE) + face(CALM) +
  shape('M-15 -4C-15 -22 15 -22 15 -4C6 -8 -2 -12 -6 -16C-8 -10 -12 -8 -15 -4Z', HAIR) +
  line('M-22 56C-24 78 -14 84 -10 84M22 56C24 74 20 78 18 82', DEEP, 3.5) + dot(18, 86, 5, DEEP) + dot(18, 86, 2, WHITE);

const cane = (x, h, colour) => line(`M${x} 182V${180 - h}`, colour, 5) +
  line(`M${x} ${184 - h}q-16 -20 -26 -8M${x} ${184 - h}q-4 -26 -14 -28M${x} ${184 - h}q14 -24 24 -10M${x} ${200 - h}q12 -16 22 -6`, colour, 4);

const phoneCard = shape('M106 24h108a10 10 0 0 1 10 10V190H96V34a10 10 0 0 1 10 -10Z', CREAM) + shape('M206 24h8a10 10 0 0 1 10 10V190h-12V34Z', '#ecd9ae');
const drop = (x, y, s, colour) => at(x, y, s, shape('M0 -16C8 -4 12 2 12 9A12 12 0 0 1 -12 9C-12 2 -8 -4 0 -16Z', colour) + line('M-6 9a6 6 0 0 0 5 6', WHITE, 2.5));
const clock = (x, y, r) => dot(x, y, r, DEEP) + dot(x, y, r - 5, WHITE) + line(`M${x} ${y - r * 0.5}V${y}L${x + r * 0.35} ${y + r * 0.2}`, DEEP, 4);
const calendar = shape('M108 44h104a8 8 0 0 1 8 8v104a8 8 0 0 1 -8 8H108a8 8 0 0 1 -8 -8V52a8 8 0 0 1 8 -8Z', WHITE) +
  shape('M108 44h104a8 8 0 0 1 8 8v20H100V52a8 8 0 0 1 8 -8Z', INDIGO) + line('M128 36v18M192 36v18', DEEP, 6) +
  [0, 1, 2, 3, 4, 5, 6, 7].map(i => shape(`M${114 + i % 4 * 25} ${86 + (i > 3) * 34}h16v16h-16Z`, '#cfe0e2')).join('');

const mic = line('M132 92a28 30 0 0 0 56 0M160 122v20M142 144h36', DEEP, 7) +
  '<rect x="142" y="36" width="36" height="74" rx="18" fill="#fff"/><path d="M166 37a18 18 0 0 1 12 17v38a18 18 0 0 1 -12 17Z" fill="#d5e3e2"/>' +
  line('M150 60h12M150 72h12M150 84h12', TEAL, 4);

export const PICTURES = {
  '🌐': scene(shape('M-500 150Q-240 100 0 132Q80 112 160 130T320 124Q600 100 820 150V180H-500Z', LEAF) + cane(-150, 96, '#5fb08a') + cane(-96, 74, '#8ccfa4') + cane(-40, 88, '#5fb08a') + cane(362, 84, '#8ccfa4') + cane(420, 100, '#5fb08a') + cane(470, 72, '#8ccfa4') + cane(24, 104, '#5fb08a') + cane(58, 78, '#8ccfa4') + cane(268, 82, '#8ccfa4') + cane(300, 110, '#5fb08a') +
    shape('M-500 160Q-200 176 0 156Q90 138 170 156T320 150Q560 136 820 160V180H-500Z', '#1f7466') + at(160, 86, 0.92, woman(INDIGO, CREAM, HAPPY))),
  '🔒': scene(line('M134 86V66a26 26 0 0 1 52 0v20', DEEP, 11) + shape('M120 82h80a10 10 0 0 1 10 10v56a10 10 0 0 1 -10 10h-80a10 10 0 0 1 -10 -10V92a10 10 0 0 1 10 -10Z', CREAM) +
    shape('M192 82h8a10 10 0 0 1 10 10v56a10 10 0 0 1 -10 10h-8Z', '#ecd9ae') + dot(160, 114, 9, DEEP) + line('M160 116v18', DEEP, 7)),
  '🤝': scene(at(122, 84, 0.95, woman(LEAF, CREAM)) + at(204, 92, 0.88, woman(INDIGO, GOLD)) + shape('M150 158Q176 138 214 150L212 168Q180 158 156 172Z', SKIN)),
  '🩸': scene(shape('M92 128h112l12 12v18a6 6 0 0 1 -6 6H98a6 6 0 0 1 -6 -6Z', WHITE) + shape('M92 146h124v12a6 6 0 0 1 -6 6H98a6 6 0 0 1 -6 -6Z', '#d5e3e2') +
    shape('M100 108h100l8 14H92Z', CREAM) + drop(136, 74, 1.35, '#a3202c') + clock(206, 72, 30)),
  '⚡': scene(at(160, 76, 1.05, woman(INDIGO, CREAM, HURT)) + line('M112 150Q136 176 160 154M208 150Q184 176 160 158', SKIN, 13) +
    line('M84 84l-18 -8M80 106H60M236 84l18 -8M240 106h20M96 62L84 48M224 62l12 -14', WHITE, 6)),
  '🚫🚽': scene(shape('M118 74h72q22 34 8 62q-10 22 -44 22t-44 -22q-14 -28 8 -62Z', CREAM) + shape('M176 74h14q22 34 8 62q-10 22 -44 22q36 -24 22 -84Z', '#ecd9ae') +
    shape('M108 62h92v14h-92Z', WHITE) + drop(246, 104, 2, WHITE) + line('M272 66L222 136', TEAL, 14) + line('M272 66L222 136', GOLD, 6)),
  '📅🩸': scene(calendar + drop(202, 134, 1.7, '#a3202c')),
  '👫🩸': scene(at(116, 82, 0.95, woman(LEAF, CREAM)) + at(204, 78, 1, shape('M-54 104C-54 66 -30 52 0 48C30 52 54 66 54 104Z', WHITE) + shape('M54 104C54 66 30 52 8 49C26 62 34 80 34 104Z', '#d5e3e2') +
    shape('M-7 20H7V46Q0 54 -7 46Z', SHADE) + face(CALM) + shape('M-17 0C-22 -32 22 -32 17 0C12 -14 -10 -14 -17 0Z', HAIR) + line('M-7 11q7 -4 14 0', HAIR, 4)) + drop(160, 142, 1.1, '#a3202c')),
  '💧': scene(shape('M92 124h112l12 14v20a6 6 0 0 1 -6 6H98a6 6 0 0 1 -6 -6Z', INDIGO) + shape('M92 146h124v12a6 6 0 0 1 -6 6H98a6 6 0 0 1 -6 -6Z', '#263c78') +
    drop(136, 82, 1.2, WHITE) + drop(178, 70, 1.7, WHITE)),
  '🤰': scene(at(150, 66, 0.95, woman(LEAF, CREAM)) + shape('M106 180C104 140 122 118 150 118C196 116 222 146 212 180Z', LEAF) + shape('M196 180C204 150 190 128 172 120C206 122 220 150 212 180Z', '#25755f') + line('M112 134Q132 172 184 150', SKIN, 13)),
  '🏥': scene(shape('M84 70h152v110H84Z', WHITE) + shape('M212 70h24v110h-24Z', '#ecd5d2') + shape('M76 60h168v14H76Z', CREAM) + shape('M146 134h28v46h-28Z', '#8a1016') +
    [100, 194].map(x => shape(`M${x} 96h24v22h-24ZM${x} 134h24v22h-24Z`, '#d99a95')).join('') + line('M160 88v30M145 103h30', '#c4161c', 10)),
  '👩‍⚕️': scene(at(160, 78, 1.08, doctor)),
  '🧑‍⚕️': scene(at(118, 84, 0.95, woman(INDIGO, CREAM)) + at(206, 80, 1, woman('#8a4f7d', CREAM)) + shape('M138 124l46 -8 8 48 -46 8Z', WHITE) + line('M148 134l26 -5M150 146l26 -5', TEAL, 4)),
  '🎤': scene(mic),
  '👂': scene('<g class="pulse">' + dot(160, 92, 78, 'rgba(255,255,255,.28)') + '</g>' + mic),
  '⏳': scene('<g class="turning">' + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="160" cy="64" r="8" fill="${DEEP}" opacity="${(i + 1) / 8}" transform="rotate(${i * 45} 160 104)"/>`).join('') + '</g>'),
  '📷': scene(phoneCard + line('M116 52h60M116 70h84M116 88h72M116 106h84', '#8ba9a8', 5) + line('M82 62V28h34M238 62V28h-34M82 128v34h20M238 128v34h-20', WHITE, 7) +
    shape('M128 118h16l6 -10h20l6 10h16a8 8 0 0 1 8 8v38a8 8 0 0 1 -8 8h-64a8 8 0 0 1 -8 -8v-38a8 8 0 0 1 8 -8Z', DEEP) + dot(160, 144, 16, WHITE) + dot(160, 144, 10, INDIGO)),
  // For screens that name no picture: her answers, read back to check.
  answers: scene(phoneCard + line('M116 52h60M116 72h84M116 92h72M116 112h40', '#8ba9a8', 6) + line('M200 144l26 26', DEEP, 14) + dot(184, 126, 30, DEEP) + dot(184, 126, 22, WHITE) + line('M172 122h24M172 132h16', TEAL, 5)),
  '⚠️': scene(phoneCard + line('M126 66q34 -24 68 0M138 84q22 -14 44 0', '#8ba9a8', 8) + line('M136 116a26 26 0 1 1 6 28M136 116l-6 -14M136 116l16 -4', DEEP, 8))
};

const icon = art => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;

export const ICONS = {
  '✅': icon('<path d="M4 13l5.500 5.500L20 6.500"/>'),
  '❌': icon('<path d="M5.500 5.500l13 13M18.500 5.500l-13 13"/>'),
  '❓': icon('<path d="M7.500 8.500a4.500 4.500 0 1 1 6.500 4c-1.500 .8 -2 1.500 -2 3M12 20v.1"/>'),
  '🔊': icon('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500ZM15.500 9a4 4 0 0 1 0 6M18 6.200a8 8 0 0 1 0 11.600"/>'),
  '🎤': icon('<path d="M12 3.500a3 3 0 0 1 3 3v5a3 3 0 0 1 -6 0v-5a3 3 0 0 1 3 -3ZM5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'),
  '⏹': icon('<path d="M4 13l5.500 5.500L20 6.500"/>'),
  '📷': icon('<path d="M4 7.500h4l1.500 -2.500h5L16 7.500h4a1 1 0 0 1 1 1V18a1 1 0 0 1 -1 1H4a1 1 0 0 1 -1 -1V8.500a1 1 0 0 1 1 -1ZM12 9.800a3.200 3.200 0 1 1 0 6.400a3.200 3.200 0 0 1 0 -6.400"/>'),
  '🔄': icon('<path d="M20 12a8 8 0 1 1 -2.500 -5.800M20 3.500v4.500h-4.500"/>'),
  '📞': icon('<path d="M6 3.500h3l1.500 4.500 -2 1.500a11 11 0 0 0 6 6l1.500 -2 4.500 1.500v3a2 2 0 0 1 -2 2A15 15 0 0 1 4 5.500a2 2 0 0 1 2 -2Z"/>'),
  '←': icon('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  '🧍‍♀️': icon('<path d="M12 4.500a3.500 3.500 0 1 1 0 7a3.500 3.500 0 0 1 0 -7M5 20.500a7 7 0 0 1 14 0"/>'),
  '👥': icon('<path d="M8.500 5.500a3 3 0 1 1 0 6a3 3 0 0 1 0 -6M2.500 19.500a6 6 0 0 1 12 0M15.500 5.700a3 3 0 0 1 0 5.700M17.500 14.200a6 6 0 0 1 4 5.300"/>')
};
