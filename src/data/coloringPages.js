// Genuine closed-region SVG coloring book templates.
// Thick #222233 outlines on pure #FFFFFF backgrounds ensure clean scanline flood-fill!

const wrapSvg = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 560" width="800" height="560">
    <rect width="800" height="560" fill="#FFFFFF"/>
    <g stroke="#222233" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="#FFFFFF">
      ${body}
    </g>
  </svg>`;

export const COLORING_CATEGORIES = [
  'All',
  'Animals',
  'Fantasy',
  'Vehicles',
  'Nature',
  'Food',
];

export const COLORING_PAGES = [
  // ================= ANIMALS =================
  {
    id: 'lion',
    title: 'Happy Lion',
    category: 'Animals',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28" fill="#FFFFFF"/>
      <ellipse cx="400" cy="465" rx="240" ry="38" fill="#FFFFFF"/>
      <ellipse cx="400" cy="390" rx="115" ry="90"/>
      <path d="M510 380 Q610 350 615 280 Q620 250 595 250 Q575 250 578 280 Q580 330 500 355 Z"/>
      <circle cx="595" cy="242" r="24"/>
      <circle cx="400" cy="220" r="140"/>
      <circle cx="315" cy="115" r="34"/>
      <circle cx="485" cy="115" r="34"/>
      <circle cx="400" cy="225" r="95"/>
      <circle cx="362" cy="205" r="14"/>
      <circle cx="438" cy="205" r="14"/>
      <circle cx="362" cy="205" r="5" fill="#222233"/>
      <circle cx="438" cy="205" r="5" fill="#222233"/>
      <polygon points="384,235 416,235 400,256"/>
      <path d="M368 272 Q400 296 432 272" fill="none"/>
      <ellipse cx="340" cy="468" rx="34" ry="22"/>
      <ellipse cx="460" cy="468" rx="34" ry="22"/>
    `),
  },
  {
    id: 'elephant',
    title: 'Friendly Elephant',
    category: 'Animals',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <ellipse cx="360" cy="340" rx="150" ry="115"/>
      <ellipse cx="260" cy="250" rx="85" ry="105"/>
      <ellipse cx="515" cy="240" rx="75" ry="95"/>
      <circle cx="405" cy="245" r="105"/>
      <path d="M475 255 Q560 270 555 360 Q550 400 515 395 Q490 390 500 355 Q505 310 455 300 Z"/>
      <circle cx="425" cy="220" r="13"/>
      <circle cx="425" cy="220" r="5" fill="#222233"/>
      <rect x="255" y="425" width="56" height="80" rx="18"/>
      <rect x="385" y="425" width="56" height="80" rx="18"/>
      <path d="M210 320 Q165 340 170 380" fill="none"/>
      <circle cx="660" cy="110" r="42"/>
    `),
  },
  {
    id: 'cat',
    title: 'Playful Cat',
    category: 'Animals',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <path d="M510 420 Q640 410 645 300 Q650 250 618 250 Q595 250 598 295 Q600 370 500 385 Z"/>
      <ellipse cx="400" cy="375" rx="115" ry="105"/>
      <ellipse cx="400" cy="385" rx="65" ry="70"/>
      <polygon points="295,180 315,75 375,145"/>
      <polygon points="505,180 485,75 425,145"/>
      <circle cx="400" cy="215" r="100"/>
      <circle cx="360" cy="200" r="14"/>
      <circle cx="440" cy="200" r="14"/>
      <circle cx="360" cy="200" r="5" fill="#222233"/>
      <circle cx="440" cy="200" r="5" fill="#222233"/>
      <polygon points="386,225 414,225 400,242"/>
      <path d="M366 258 Q400 280 434 258" fill="none"/>
      <circle cx="190" cy="430" r="46"/>
    `),
  },
  {
    id: 'dog',
    title: 'Happy Puppy',
    category: 'Animals',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <ellipse cx="265" cy="235" rx="45" ry="95" transform="rotate(14 265 235)"/>
      <ellipse cx="535" cy="235" rx="45" ry="95" transform="rotate(-14 535 235)"/>
      <ellipse cx="400" cy="385" rx="120" ry="95"/>
      <circle cx="400" cy="215" r="102"/>
      <rect x="335" y="295" width="130" height="28" rx="14"/>
      <circle cx="400" cy="332" r="18"/>
      <circle cx="362" cy="195" r="14"/>
      <circle cx="438" cy="195" r="14"/>
      <circle cx="362" cy="195" r="5" fill="#222233"/>
      <circle cx="438" cy="195" r="5" fill="#222233"/>
      <ellipse cx="400" cy="232" rx="24" ry="16"/>
      <path d="M372 260 Q400 284 428 260" fill="none"/>
      <ellipse cx="330" cy="470" rx="34" ry="22"/>
      <ellipse cx="470" cy="470" rx="34" ry="22"/>
    `),
  },
  {
    id: 'butterfly',
    title: 'Garden Butterfly',
    category: 'Animals',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <ellipse cx="255" cy="200" rx="135" ry="105"/>
      <ellipse cx="545" cy="200" rx="135" ry="105"/>
      <circle cx="240" cy="195" r="52"/>
      <circle cx="560" cy="195" r="52"/>
      <ellipse cx="275" cy="375" rx="105" ry="90"/>
      <ellipse cx="525" cy="375" rx="105" ry="90"/>
      <circle cx="275" cy="380" r="40"/>
      <circle cx="525" cy="380" r="40"/>
      <rect x="374" y="155" width="52" height="260" rx="26"/>
      <circle cx="400" cy="135" r="38"/>
      <path d="M382 102 Q345 45 310 60" fill="none"/>
      <path d="M418 102 Q455 45 490 60" fill="none"/>
      <circle cx="310" cy="60" r="12"/>
      <circle cx="490" cy="60" r="12"/>
    `),
  },
  {
    id: 'fish',
    title: 'Bubble Fish',
    category: 'Animals',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <polygon points="530,280 675,180 650,280 675,380"/>
      <path d="M350 165 Q410 85 465 170 Z"/>
      <path d="M370 390 Q415 455 455 390 Z"/>
      <ellipse cx="360" cy="280" rx="190" ry="125"/>
      <path d="M295 168 Q335 280 295 392" fill="none"/>
      <circle cx="245" cy="250" r="22"/>
      <circle cx="245" cy="250" r="8" fill="#222233"/>
      <path d="M215 310 Q245 335 275 315" fill="none"/>
      <circle cx="395" cy="255" r="32"/>
      <circle cx="455" cy="310" r="28"/>
      <circle cx="120" cy="180" r="24"/>
      <circle cx="155" cy="115" r="18"/>
      <circle cx="110" cy="90" r="12"/>
    `),
  },
  {
    id: 'dinosaur',
    title: 'Doodle Dino',
    category: 'Animals',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <polygon points="240,260 270,210 300,255"/>
      <polygon points="300,255 335,205 365,255"/>
      <polygon points="365,255 400,205 430,258"/>
      <path d="M135 375 Q200 355 245 320 Q280 250 385 255 Q460 258 475 210 Q485 135 555 125 Q625 120 635 180 Q645 230 570 238 Q535 242 525 295 Q525 405 425 420 L425 485 L370 485 L370 422 L295 422 L295 485 L240 485 L240 410 Q170 410 135 375 Z"/>
      <circle cx="355" cy="340" r="34"/>
      <circle cx="430" cy="350" r="24"/>
      <circle cx="575" cy="168" r="14"/>
      <circle cx="575" cy="168" r="5" fill="#222233"/>
      <path d="M565 205 Q595 220 618 202" fill="none"/>
    `),
  },
  {
    id: 'panda',
    title: 'Bamboo Panda',
    category: 'Animals',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <circle cx="305" cy="125" r="42"/>
      <circle cx="495" cy="125" r="42"/>
      <ellipse cx="400" cy="380" rx="135" ry="110"/>
      <ellipse cx="400" cy="390" rx="80" ry="70"/>
      <circle cx="400" cy="210" r="105"/>
      <ellipse cx="355" cy="200" rx="30" ry="24" transform="rotate(-20 355 200)"/>
      <ellipse cx="445" cy="200" rx="30" ry="24" transform="rotate(20 445 200)"/>
      <circle cx="355" cy="200" r="9" fill="#222233"/>
      <circle cx="445" cy="200" r="9" fill="#222233"/>
      <ellipse cx="400" cy="235" rx="18" ry="12"/>
      <path d="M372 260 Q400 282 428 260" fill="none"/>
      <ellipse cx="295" cy="465" rx="42" ry="28"/>
      <ellipse cx="505" cy="465" rx="42" ry="28"/>
      <rect x="640" y="90" width="32" height="400" rx="10"/>
      <ellipse cx="605" cy="190" rx="38" ry="16" transform="rotate(-25 605 190)"/>
      <ellipse cx="605" cy="310" rx="38" ry="16" transform="rotate(-25 605 310)"/>
    `),
  },

  // ================= FANTASY =================
  {
    id: 'unicorn',
    title: 'Magic Unicorn',
    category: 'Fantasy',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <polygon points="465,125 505,40 515,135"/>
      <ellipse cx="340" cy="355" rx="135" ry="95"/>
      <path d="M210 330 Q125 320 120 390 Q120 445 170 430 Q180 385 220 375 Z"/>
      <path d="M405 280 Q415 160 475 130 Q545 115 565 180 Q580 225 515 245 Q475 255 460 325 Z"/>
      <path d="M385 165 Q340 190 355 245 Q385 245 405 220 Z"/>
      <rect x="245" y="425" width="38" height="75" rx="12"/>
      <rect x="395" y="425" width="38" height="75" rx="12"/>
      <circle cx="510" cy="168" r="12"/>
      <circle cx="510" cy="168" r="5" fill="#222233"/>
      <polygon points="150,115 164,148 198,152 172,174 179,208 150,190 121,208 128,174 102,152 136,148"/>
      <polygon points="665,105 676,130 704,133 682,150 688,178 665,162 642,178 648,150 626,133 654,130"/>
    `),
  },
  {
    id: 'dragon',
    title: 'Friendly Dragon',
    category: 'Fantasy',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <path d="M280 250 Q165 150 185 280 Q210 340 295 315 Z"/>
      <path d="M430 250 Q545 150 525 280 Q500 340 415 315 Z"/>
      <ellipse cx="360" cy="360" rx="115" ry="105"/>
      <ellipse cx="360" cy="375" rx="65" ry="75"/>
      <circle cx="360" cy="200" r="85"/>
      <polygon points="300,130 280,65 335,115"/>
      <polygon points="420,130 440,65 385,115"/>
      <circle cx="330" cy="185" r="13"/>
      <circle cx="390" cy="185" r="13"/>
      <circle cx="330" cy="185" r="5" fill="#222233"/>
      <circle cx="390" cy="185" r="5" fill="#222233"/>
      <path d="M325 225 Q360 250 395 225" fill="none"/>
      <path d="M475 395 Q595 425 635 340 Q655 305 615 305 Q595 350 470 365 Z"/>
    `),
  },
  {
    id: 'castle',
    title: 'Dream Castle',
    category: 'Fantasy',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <rect x="200" y="240" width="400" height="250"/>
      <rect x="135" y="190" width="95" height="300"/>
      <rect x="570" y="190" width="95" height="300"/>
      <rect x="335" y="130" width="130" height="160"/>
      <polygon points="120,190 182,85 245,190"/>
      <polygon points="555,190 617,85 680,190"/>
      <polygon points="315,130 400,40 485,130"/>
      <path d="M345 490 V385 A55 55 0 0 1 455 385 V490 Z"/>
      <circle cx="400" cy="205" r="28"/>
      <rect x="165" y="270" width="35" height="55" rx="16"/>
      <rect x="600" y="270" width="35" height="55" rx="16"/>
      <polygon points="400,40 400,15 445,28 400,40"/>
    `),
  },
  {
    id: 'fairy',
    title: 'Sparkle Fairy',
    category: 'Fantasy',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <ellipse cx="265" cy="235" rx="115" ry="70" transform="rotate(-20 265 235)"/>
      <ellipse cx="535" cy="235" rx="115" ry="70" transform="rotate(20 535 235)"/>
      <ellipse cx="285" cy="340" rx="85" ry="50" transform="rotate(20 285 340)"/>
      <ellipse cx="515" cy="340" rx="85" ry="50" transform="rotate(-20 515 340)"/>
      <polygon points="340,260 460,260 495,430 305,430"/>
      <circle cx="400" cy="185" r="72"/>
      <path d="M335 165 Q400 100 465 165" fill="#FFFFFF"/>
      <circle cx="378" cy="185" r="10"/>
      <circle cx="422" cy="185" r="10"/>
      <circle cx="378" cy="185" r="4" fill="#222233"/>
      <circle cx="422" cy="185" r="4" fill="#222233"/>
      <path d="M380 215 Q400 232 420 215" fill="none"/>
      <line x1="530" y1="380" x2="625" y2="230"/>
      <polygon points="635,190 645,216 672,218 650,235 656,262 635,247 614,262 620,235 598,218 625,216"/>
    `),
  },
  {
    id: 'mermaid',
    title: 'Ocean Mermaid',
    category: 'Fantasy',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <path d="M350 280 Q340 390 420 445 Q495 450 535 415 Q465 375 440 280 Z"/>
      <polygon points="535,415 625,380 595,435 630,485 525,445"/>
      <rect x="355" y="210" width="85" height="75" rx="20"/>
      <circle cx="398" cy="150" r="65"/>
      <path d="M332 145 Q300 220 335 280 Q365 240 365 180 Z"/>
      <circle cx="378" cy="145" r="9"/>
      <circle cx="418" cy="145" r="9"/>
      <circle cx="378" cy="145" r="4" fill="#222233"/>
      <circle cx="418" cy="145" r="4" fill="#222233"/>
      <path d="M380 175 Q398 190 416 175" fill="none"/>
      <circle cx="170" cy="170" r="35"/>
      <circle cx="215" cy="110" r="20"/>
      <circle cx="655" cy="160" r="32"/>
    `),
  },
  {
    id: 'magical-forest',
    title: 'Magical Forest',
    category: 'Fantasy',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <path d="M20 420 Q220 370 400 410 Q580 450 780 395 L780 540 L20 540 Z"/>
      <rect x="165" y="250" width="55" height="175"/>
      <circle cx="192" cy="195" r="90"/>
      <rect x="575" y="240" width="60" height="185"/>
      <circle cx="605" cy="180" r="95"/>
      <rect x="375" y="340" width="50" height="90"/>
      <path d="M315 345 C315 260 485 260 485 345 Z"/>
      <circle cx="365" cy="305" r="18"/>
      <circle cx="430" cy="300" r="16"/>
      <circle cx="400" cy="110" r="42"/>
    `),
  },

  // ================= VEHICLES =================
  {
    id: 'car',
    title: 'Zooming Car',
    category: 'Vehicles',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <line x1="20" y1="435" x2="780" y2="435"/>
      <path d="M135 335 L205 205 H545 L645 335 H690 V405 H105 V335 Z"/>
      <polygon points="225,225 385,225 385,320 168,320"/>
      <polygon points="410,225 530,225 605,320 410,320"/>
      <circle cx="240" cy="405" r="65"/>
      <circle cx="240" cy="405" r="28"/>
      <circle cx="560" cy="405" r="65"/>
      <circle cx="560" cy="405" r="28"/>
      <circle cx="145" cy="120" r="42"/>
    `),
  },
  {
    id: 'bus',
    title: 'School Bus',
    category: 'Vehicles',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <line x1="20" y1="445" x2="780" y2="445"/>
      <rect x="105" y="165" width="590" height="245" rx="34"/>
      <rect x="140" y="200" width="95" height="90" rx="14"/>
      <rect x="255" y="200" width="95" height="90" rx="14"/>
      <rect x="370" y="200" width="95" height="90" rx="14"/>
      <rect x="485" y="200" width="95" height="90" rx="14"/>
      <rect x="600" y="200" width="65" height="190" rx="14"/>
      <rect x="105" y="325" width="495" height="26"/>
      <circle cx="235" cy="415" r="58"/>
      <circle cx="235" cy="415" r="24"/>
      <circle cx="555" cy="415" r="58"/>
      <circle cx="555" cy="415" r="24"/>
    `),
  },
  {
    id: 'airplane',
    title: 'Sky Airplane',
    category: 'Vehicles',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <polygon points="150,245 105,155 185,175 235,245"/>
      <polygon points="340,240 430,115 485,115 435,240"/>
      <ellipse cx="400" cy="285" rx="245" ry="62"/>
      <polygon points="345,320 445,455 505,455 430,320"/>
      <circle cx="305" cy="280" r="22"/>
      <circle cx="380" cy="280" r="22"/>
      <circle cx="455" cy="280" r="22"/>
      <path d="M545 245 Q620 250 635 285 L545 285 Z"/>
      <circle cx="155" cy="105" r="34"/>
      <circle cx="195" cy="100" r="38"/>
      <circle cx="235" cy="110" r="30"/>
    `),
  },
  {
    id: 'rocket',
    title: 'Space Rocket',
    category: 'Vehicles',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <polygon points="295,345 215,445 315,410"/>
      <polygon points="505,345 585,445 485,410"/>
      <path d="M400 75 C495 160 515 290 485 415 H315 C285 290 305 160 400 75 Z"/>
      <path d="M335 170 Q400 140 465 170 L400 75 Z"/>
      <circle cx="400" cy="265" r="56"/>
      <circle cx="400" cy="265" r="34"/>
      <polygon points="345,415 400,510 455,415"/>
      <circle cx="155" cy="140" r="42"/>
      <circle cx="655" cy="140" r="30"/>
    `),
  },
  {
    id: 'train',
    title: 'Choo-Choo Train',
    category: 'Vehicles',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <line x1="20" y1="455" x2="780" y2="455"/>
      <rect x="135" y="165" width="175" height="220" rx="16"/>
      <rect x="170" y="200" width="105" height="75" rx="12"/>
      <rect x="310" y="235" width="285" height="150" rx="16"/>
      <polygon points="595,385 675,385 625,315 595,315"/>
      <rect x="495" y="145" width="52" height="90" rx="8"/>
      <circle cx="520" cy="95" r="30"/>
      <circle cx="570" cy="75" r="24"/>
      <circle cx="215" cy="405" r="52"/>
      <circle cx="385" cy="405" r="52"/>
      <circle cx="525" cy="405" r="52"/>
    `),
  },

  // ================= NATURE =================
  {
    id: 'flowers',
    title: 'Smiling Flowers',
    category: 'Nature',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <rect x="385" y="275" width="30" height="225"/>
      <ellipse cx="325" cy="390" rx="60" ry="26" transform="rotate(-25 325 390)"/>
      <ellipse cx="475" cy="365" rx="60" ry="26" transform="rotate(25 475 365)"/>
      <circle cx="400" cy="120" r="52"/>
      <circle cx="495" cy="190" r="52"/>
      <circle cx="460" cy="295" r="52"/>
      <circle cx="340" cy="295" r="52"/>
      <circle cx="305" cy="190" r="52"/>
      <circle cx="400" cy="215" r="62"/>
      <circle cx="378" cy="205" r="8" fill="#222233"/>
      <circle cx="422" cy="205" r="8" fill="#222233"/>
      <path d="M378 232 Q400 250 422 232" fill="none"/>
    `),
  },
  {
    id: 'trees',
    title: 'Happy Trees',
    category: 'Nature',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <path d="M20 430 Q220 390 400 425 Q580 460 780 415 L780 540 L20 540 Z"/>
      <rect x="220" y="275" width="60" height="165"/>
      <circle cx="250" cy="215" r="105"/>
      <circle cx="195" cy="185" r="22"/>
      <circle cx="290" cy="230" r="22"/>
      <rect x="520" y="285" width="52" height="160"/>
      <polygon points="546,95 435,285 657,285"/>
      <polygon points="546,160 450,335 642,335"/>
      <circle cx="680" cy="95" r="42"/>
    `),
  },
  {
    id: 'rainbow',
    title: 'Big Rainbow',
    category: 'Nature',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <path d="M120 390 A280 280 0 0 1 680 390 L635 390 A235 235 0 0 0 165 390 Z"/>
      <path d="M165 390 A235 235 0 0 1 635 390 L590 390 A190 190 0 0 0 210 390 Z"/>
      <path d="M210 390 A190 190 0 0 1 590 390 L545 390 A145 145 0 0 0 255 390 Z"/>
      <path d="M255 390 A145 145 0 0 1 545 390 L500 390 A100 100 0 0 0 300 390 Z"/>
      <ellipse cx="170" cy="405" rx="95" ry="52"/>
      <ellipse cx="630" cy="405" rx="95" ry="52"/>
      <circle cx="400" cy="365" r="44"/>
    `),
  },
  {
    id: 'sun',
    title: 'Smiling Sun',
    category: 'Nature',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <polygon points="400,50 430,120 370,120"/>
      <polygon points="400,510 430,440 370,440"/>
      <polygon points="165,280 235,250 235,310"/>
      <polygon points="635,280 565,250 565,310"/>
      <polygon points="235,115 295,145 260,185"/>
      <polygon points="565,115 505,145 540,185"/>
      <polygon points="235,445 295,415 260,375"/>
      <polygon points="565,445 505,415 540,375"/>
      <circle cx="400" cy="280" r="140"/>
      <circle cx="350" cy="255" r="16"/>
      <circle cx="450" cy="255" r="16"/>
      <circle cx="350" cy="255" r="6" fill="#222233"/>
      <circle cx="450" cy="255" r="6" fill="#222233"/>
      <path d="M350 315 Q400 358 450 315" fill="none"/>
    `),
  },
  {
    id: 'mountains',
    title: 'Mountain Valley',
    category: 'Nature',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <circle cx="645" cy="115" r="48"/>
      <polygon points="40,460 250,150 460,460"/>
      <polygon points="285,460 495,120 740,460"/>
      <polygon points="180,255 250,150 320,255 280,235 250,260 218,235"/>
      <polygon points="420,240 495,120 580,240 535,220 495,245 458,220"/>
      <path d="M20 455 H780 V540 H20 Z"/>
      <ellipse cx="170" cy="120" rx="65" ry="34"/>
    `),
  },
  {
    id: 'ocean',
    title: 'Ocean Waves',
    category: 'Nature',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <circle cx="150" cy="115" r="46"/>
      <path d="M20 340 Q140 285 260 340 Q380 395 500 340 Q620 285 780 340 L780 540 L20 540 Z"/>
      <path d="M270 300 H520 L480 365 H310 Z"/>
      <rect x="385" y="140" width="18" height="160"/>
      <polygon points="403,145 520,275 403,275"/>
      <ellipse cx="620" cy="435" rx="65" ry="34"/>
      <polygon points="685,435 735,405 735,465"/>
    `),
  },

  // ================= FOOD =================
  {
    id: 'ice-cream',
    title: 'Sweet Ice Cream',
    category: 'Food',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <polygon points="295,280 505,280 400,505"/>
      <line x1="335" y1="340" x2="465" y2="340"/>
      <line x1="365" y1="405" x2="435" y2="405"/>
      <circle cx="335" cy="240" r="78"/>
      <circle cx="465" cy="240" r="78"/>
      <circle cx="400" cy="165" r="82"/>
      <circle cx="400" cy="72" r="24"/>
      <circle cx="370" cy="150" r="14"/>
      <circle cx="435" cy="175" r="14"/>
    `),
  },
  {
    id: 'cupcake',
    title: 'Party Cupcake',
    category: 'Food',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <polygon points="245,295 555,295 505,490 295,490"/>
      <line x1="340" y1="295" x2="355" y2="490"/>
      <line x1="400" y1="295" x2="400" y2="490"/>
      <line x1="460" y1="295" x2="445" y2="490"/>
      <path d="M225 295 C220 205 580 205 575 295 Z"/>
      <path d="M275 225 C275 145 525 145 525 225 Z"/>
      <circle cx="400" cy="145" r="55"/>
      <circle cx="400" cy="82" r="26"/>
    `),
  },
  {
    id: 'pizza',
    title: 'Yummy Pizza',
    category: 'Food',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <path d="M210 120 Q400 75 590 120 L565 170 Q400 130 235 170 Z"/>
      <polygon points="235,170 565,170 400,495"/>
      <circle cx="350" cy="240" r="34"/>
      <circle cx="455" cy="245" r="34"/>
      <circle cx="400" cy="340" r="34"/>
      <circle cx="360" cy="310" r="16"/>
      <circle cx="435" cy="395" r="16"/>
    `),
  },
  {
    id: 'fruits',
    title: 'Fruit Basket',
    category: 'Food',
    svg: wrapSvg(`
      <rect x="20" y="20" width="760" height="520" rx="28"/>
      <path d="M210 320 H590 L535 485 H265 Z"/>
      <circle cx="315" cy="260" r="78"/>
      <ellipse cx="330" cy="160" rx="34" ry="16" transform="rotate(-20 330 160)"/>
      <circle cx="485" cy="265" r="72"/>
      <path d="M350 265 Q405 120 515 160 Q450 240 375 300 Z"/>
      <circle cx="240" cy="280" r="34"/>
      <circle cx="285" cy="290" r="34"/>
    `),
  },
];
