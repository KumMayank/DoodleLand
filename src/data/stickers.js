// Original colorful SVG stickers for DoodleLand Drawing Studio & Sticker World

const mkSvg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${body}</svg>`;

export const STICKER_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'Animals', label: 'Animals' },
  { id: 'Faces', label: 'Faces' },
  { id: 'Stars', label: 'Stars' },
  { id: 'Hearts', label: 'Hearts' },
  { id: 'Flowers', label: 'Flowers' },
  { id: 'Vehicles', label: 'Vehicles' },
  { id: 'Space', label: 'Space' },
  { id: 'Fantasy', label: 'Fantasy' },
  { id: 'Food', label: 'Food' },
  { id: 'Nature', label: 'Nature' },
];

export const STICKERS = [
  // Animals
  {
    id: 'cat-face',
    name: 'Kitty',
    category: 'Animals',
    svg: mkSvg(`
      <polygon points="24,46 34,16 54,36" fill="#FF9857" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="96,46 86,16 66,36" fill="#FF9857" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="60" cy="64" r="38" fill="#FFD84D" stroke="#34304B" stroke-width="4"/>
      <circle cx="46" cy="58" r="5" fill="#34304B"/>
      <circle cx="74" cy="58" r="5" fill="#34304B"/>
      <polygon points="55,68 65,68 60,75" fill="#FF75B5"/>
      <path d="M50 78 Q60 88 70 78" fill="none" stroke="#34304B" stroke-width="4" stroke-linecap="round"/>
      <path d="M18 64 H34 M18 74 H34 M86 64 H102 M86 74 H102" stroke="#34304B" stroke-width="3" stroke-linecap="round"/>
    `),
  },
  {
    id: 'puppy-face',
    name: 'Puppy',
    category: 'Animals',
    svg: mkSvg(`
      <ellipse cx="26" cy="62" rx="14" ry="26" transform="rotate(14 26 62)" fill="#8B5E3C" stroke="#34304B" stroke-width="4"/>
      <ellipse cx="94" cy="62" rx="14" ry="26" transform="rotate(-14 94 62)" fill="#8B5E3C" stroke="#34304B" stroke-width="4"/>
      <circle cx="60" cy="62" r="36" fill="#FFCB8E" stroke="#34304B" stroke-width="4"/>
      <circle cx="46" cy="55" r="5" fill="#34304B"/>
      <circle cx="74" cy="55" r="5" fill="#34304B"/>
      <ellipse cx="60" cy="68" rx="9" ry="7" fill="#34304B"/>
      <path d="M50 80 Q60 90 70 80" fill="none" stroke="#34304B" stroke-width="4" stroke-linecap="round"/>
    `),
  },
  {
    id: 'dino-pal',
    name: 'Baby Dino',
    category: 'Animals',
    svg: mkSvg(`
      <circle cx="60" cy="66" r="36" fill="#71E6B5" stroke="#34304B" stroke-width="4"/>
      <polygon points="44,32 54,14 64,30" fill="#FF9857" stroke="#34304B" stroke-width="3"/>
      <polygon points="64,30 76,14 82,34" fill="#FFD84D" stroke="#34304B" stroke-width="3"/>
      <circle cx="47" cy="60" r="5" fill="#34304B"/>
      <circle cx="73" cy="60" r="5" fill="#34304B"/>
      <circle cx="38" cy="70" r="5" fill="#FF75B5" opacity="0.6"/>
      <circle cx="82" cy="70" r="5" fill="#FF75B5" opacity="0.6"/>
      <path d="M48 75 Q60 86 72 75" fill="none" stroke="#34304B" stroke-width="4" stroke-linecap="round"/>
    `),
  },
  {
    id: 'butterfly',
    name: 'Butterfly',
    category: 'Animals',
    svg: mkSvg(`
      <ellipse cx="38" cy="48" rx="22" ry="18" fill="#FF75B5" stroke="#34304B" stroke-width="4"/>
      <ellipse cx="82" cy="48" rx="22" ry="18" fill="#FF75B5" stroke="#34304B" stroke-width="4"/>
      <ellipse cx="42" cy="78" rx="18" ry="15" fill="#60C9FF" stroke="#34304B" stroke-width="4"/>
      <ellipse cx="78" cy="78" rx="18" ry="15" fill="#60C9FF" stroke="#34304B" stroke-width="4"/>
      <rect x="54" y="34" width="12" height="58" rx="6" fill="#FFD84D" stroke="#34304B" stroke-width="4"/>
      <path d="M56 34 Q46 18 38 22 M64 34 Q74 18 82 22" fill="none" stroke="#34304B" stroke-width="3" stroke-linecap="round"/>
    `),
  },
  // Faces
  {
    id: 'happy-smile',
    name: 'Big Smile',
    category: 'Faces',
    svg: mkSvg(`
      <circle cx="60" cy="60" r="44" fill="#FFD84D" stroke="#34304B" stroke-width="4"/>
      <circle cx="44" cy="50" r="6" fill="#34304B"/>
      <circle cx="76" cy="50" r="6" fill="#34304B"/>
      <circle cx="34" cy="64" r="6" fill="#FF75B5" opacity="0.7"/>
      <circle cx="86" cy="64" r="6" fill="#FF75B5" opacity="0.7"/>
      <path d="M40 68 Q60 90 80 68" fill="none" stroke="#34304B" stroke-width="5" stroke-linecap="round"/>
    `),
  },
  {
    id: 'cool-shades',
    name: 'Cool Star',
    category: 'Faces',
    svg: mkSvg(`
      <circle cx="60" cy="60" r="44" fill="#60C9FF" stroke="#34304B" stroke-width="4"/>
      <rect x="26" y="42" width="28" height="18" rx="6" fill="#34304B"/>
      <rect x="66" y="42" width="28" height="18" rx="6" fill="#34304B"/>
      <line x1="54" y1="49" x2="66" y2="49" stroke="#34304B" stroke-width="4"/>
      <path d="M42 74 Q60 88 78 72" fill="none" stroke="#34304B" stroke-width="5" stroke-linecap="round"/>
    `),
  },
  // Stars
  {
    id: 'gold-star',
    name: 'Gold Star',
    category: 'Stars',
    svg: mkSvg(`
      <polygon points="60,12 74,42 108,46 82,69 89,102 60,85 31,102 38,69 12,46 46,42" fill="#FFD84D" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="51" cy="56" r="4" fill="#34304B"/>
      <circle cx="69" cy="56" r="4" fill="#34304B"/>
      <path d="M52 67 Q60 74 68 67" fill="none" stroke="#34304B" stroke-width="3.5" stroke-linecap="round"/>
    `),
  },
  {
    id: 'magic-sparkle',
    name: 'Sparkle',
    category: 'Stars',
    svg: mkSvg(`
      <path d="M60 10 Q66 54 110 60 Q66 66 60 110 Q54 66 10 60 Q54 54 60 10 Z" fill="#8457FF" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="60" cy="60" r="10" fill="#FFD84D"/>
    `),
  },
  // Hearts
  {
    id: 'pink-heart',
    name: 'Pink Heart',
    category: 'Hearts',
    svg: mkSvg(`
      <path d="M60 98 C20 70 12 44 26 28 C38 14 54 22 60 34 C66 22 82 14 94 28 C108 44 100 70 60 98 Z" fill="#FF75B5" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="42" cy="40" r="6" fill="#FFFFFF" opacity="0.65"/>
    `),
  },
  {
    id: 'rainbow-heart',
    name: 'Super Heart',
    category: 'Hearts',
    svg: mkSvg(`
      <path d="M60 98 C20 70 12 44 26 28 C38 14 54 22 60 34 C66 22 82 14 94 28 C108 44 100 70 60 98 Z" fill="#FFD84D" stroke="#34304B" stroke-width="4"/>
      <circle cx="48" cy="52" r="4.5" fill="#34304B"/>
      <circle cx="72" cy="52" r="4.5" fill="#34304B"/>
      <path d="M52 64 Q60 72 68 64" fill="none" stroke="#34304B" stroke-width="3.5" stroke-linecap="round"/>
    `),
  },
  // Flowers
  {
    id: 'daisy-flower',
    name: 'Happy Flower',
    category: 'Flowers',
    svg: mkSvg(`
      <circle cx="60" cy="26" r="16" fill="#FF75B5" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="90" cy="48" r="16" fill="#FF75B5" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="78" cy="84" r="16" fill="#FF75B5" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="42" cy="84" r="16" fill="#FF75B5" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="30" cy="48" r="16" fill="#FF75B5" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="60" cy="58" r="20" fill="#FFD84D" stroke="#34304B" stroke-width="4"/>
      <circle cx="53" cy="55" r="3.5" fill="#34304B"/>
      <circle cx="67" cy="55" r="3.5" fill="#34304B"/>
      <path d="M53 64 Q60 70 67 64" fill="none" stroke="#34304B" stroke-width="3" stroke-linecap="round"/>
    `),
  },
  // Vehicles
  {
    id: 'zoom-car',
    name: 'Zoom Car',
    category: 'Vehicles',
    svg: mkSvg(`
      <path d="M24 64 L36 40 H80 L96 64 H106 V82 H14 V64 Z" fill="#FF9857" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <rect x="40" y="46" width="18" height="14" rx="3" fill="#60C9FF" stroke="#34304B" stroke-width="3"/>
      <rect x="64" y="46" width="16" height="14" rx="3" fill="#60C9FF" stroke="#34304B" stroke-width="3"/>
      <circle cx="36" cy="84" r="12" fill="#34304B"/>
      <circle cx="36" cy="84" r="5" fill="#FFD84D"/>
      <circle cx="84" cy="84" r="12" fill="#34304B"/>
      <circle cx="84" cy="84" r="5" fill="#FFD84D"/>
    `),
  },
  // Space
  {
    id: 'space-rocket',
    name: 'Rocket',
    category: 'Space',
    svg: mkSvg(`
      <polygon points="34,74 20,94 42,88" fill="#FF9857" stroke="#34304B" stroke-width="3.5"/>
      <polygon points="86,74 100,94 78,88" fill="#FF9857" stroke="#34304B" stroke-width="3.5"/>
      <path d="M60 14 C78 32 82 62 76 86 H44 C38 62 42 32 60 14 Z" fill="#FFFFFF" stroke="#34304B" stroke-width="4"/>
      <path d="M47 34 Q60 28 73 34 L60 14 Z" fill="#FF75B5" stroke="#34304B" stroke-width="3"/>
      <circle cx="60" cy="54" r="12" fill="#60C9FF" stroke="#34304B" stroke-width="3.5"/>
      <polygon points="50,88 60,108 70,88" fill="#FFD84D" stroke="#FF9857" stroke-width="3"/>
    `),
  },
  {
    id: 'saturn-planet',
    name: 'Planet',
    category: 'Space',
    svg: mkSvg(`
      <circle cx="60" cy="60" r="28" fill="#8457FF" stroke="#34304B" stroke-width="4"/>
      <ellipse cx="60" cy="60" rx="48" ry="14" transform="rotate(-18 60 60)" fill="none" stroke="#FFD84D" stroke-width="8"/>
      <ellipse cx="60" cy="60" rx="48" ry="14" transform="rotate(-18 60 60)" fill="none" stroke="#34304B" stroke-width="2.5"/>
      <circle cx="52" cy="52" r="5" fill="#60C9FF"/>
    `),
  },
  // Fantasy
  {
    id: 'magic-crown',
    name: 'Crown',
    category: 'Fantasy',
    svg: mkSvg(`
      <polygon points="18,86 24,36 46,56 60,26 74,56 96,36 102,86" fill="#FFD84D" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="60" cy="66" r="7" fill="#FF75B5" stroke="#34304B" stroke-width="2.5"/>
      <circle cx="38" cy="70" r="5" fill="#60C9FF" stroke="#34304B" stroke-width="2.5"/>
      <circle cx="82" cy="70" r="5" fill="#71E6B5" stroke="#34304B" stroke-width="2.5"/>
    `),
  },
  {
    id: 'unicorn-head',
    name: 'Unicorn',
    category: 'Fantasy',
    svg: mkSvg(`
      <polygon points="54,28 62,6 68,28" fill="#FFD84D" stroke="#34304B" stroke-width="3.5" stroke-linejoin="round"/>
      <circle cx="60" cy="64" r="34" fill="#FFFFFF" stroke="#34304B" stroke-width="4"/>
      <path d="M36 40 Q48 26 60 36 Q72 26 84 40" fill="#FF75B5" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="48" cy="62" r="4.5" fill="#34304B"/>
      <circle cx="72" cy="62" r="4.5" fill="#34304B"/>
      <ellipse cx="60" cy="78" rx="18" ry="12" fill="#FFD8E8" stroke="#34304B" stroke-width="3"/>
    `),
  },
  // Food
  {
    id: 'ice-cream',
    name: 'Ice Cream',
    category: 'Food',
    svg: mkSvg(`
      <polygon points="40,62 80,62 60,108" fill="#FFCB8E" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="60" cy="48" r="24" fill="#FF75B5" stroke="#34304B" stroke-width="4"/>
      <circle cx="46" cy="40" r="14" fill="#71E6B5" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="60" cy="24" r="7" fill="#FF4D6D" stroke="#34304B" stroke-width="3"/>
    `),
  },
  {
    id: 'cupcake',
    name: 'Cupcake',
    category: 'Food',
    svg: mkSvg(`
      <polygon points="30,66 90,66 80,102 40,102" fill="#60C9FF" stroke="#34304B" stroke-width="4" stroke-linejoin="round"/>
      <path d="M26 66 C26 40 94 40 94 66 Z" fill="#FF75B5" stroke="#34304B" stroke-width="4"/>
      <circle cx="60" cy="36" r="12" fill="#FFD84D" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="60" cy="22" r="6" fill="#FF4D6D" stroke="#34304B" stroke-width="3"/>
    `),
  },
  // Nature
  {
    id: 'rainbow-arc',
    name: 'Rainbow',
    category: 'Nature',
    svg: mkSvg(`
      <path d="M16 84 A44 44 0 0 1 104 84" fill="none" stroke="#FF75B5" stroke-width="10" stroke-linecap="round"/>
      <path d="M26 84 A34 34 0 0 1 94 84" fill="none" stroke="#FFD84D" stroke-width="10" stroke-linecap="round"/>
      <path d="M36 84 A24 24 0 0 1 84 84" fill="none" stroke="#60C9FF" stroke-width="10" stroke-linecap="round"/>
      <circle cx="24" cy="86" r="14" fill="#FFFFFF" stroke="#34304B" stroke-width="3.5"/>
      <circle cx="96" cy="86" r="14" fill="#FFFFFF" stroke="#34304B" stroke-width="3.5"/>
    `),
  },
  {
    id: 'sunny-sun',
    name: 'Happy Sun',
    category: 'Nature',
    svg: mkSvg(`
      <circle cx="60" cy="60" r="28" fill="#FFD84D" stroke="#34304B" stroke-width="4"/>
      <path d="M60 12 V24 M60 96 V108 M12 60 H24 M96 60 H108 M26 26 L34 34 M86 86 L94 94 M94 26 L86 34 M34 86 L26 94" stroke="#FF9857" stroke-width="6" stroke-linecap="round"/>
      <circle cx="50" cy="56" r="4" fill="#34304B"/>
      <circle cx="70" cy="56" r="4" fill="#34304B"/>
      <path d="M50 68 Q60 76 70 68" fill="none" stroke="#34304B" stroke-width="3.5" stroke-linecap="round"/>
    `),
  },
];
