// Interactive Step-by-Step Drawing Tutorials for Kids
// Categories: Animals, Objects, Fantasy

export const TUTORIAL_CATEGORIES = ['All', 'Animals', 'Objects', 'Fantasy'];

export const DRAWING_TUTORIALS = [
  // ================= ANIMALS =================
  {
    id: 'cat',
    title: 'Cute Cat',
    category: 'Animals',
    accent: '#FF9857',
    steps: [
      {
        title: 'Draw a big circle for the head',
        instruction: 'Start with a nice round circle right in the middle!',
        paths: [{ d: 'M120,160 A80,80 0 1,1 280,160 A80,80 0 1,1 120,160 Z', stroke: '#34304B' }],
      },
      {
        title: 'Add two pointy triangle ears',
        instruction: 'Draw two cute triangle ears on top of the head.',
        paths: [
          { d: 'M135,105 L145,45 L180,85 Z', stroke: '#FF9857' },
          { d: 'M265,105 L255,45 L220,85 Z', stroke: '#FF9857' },
        ],
      },
      {
        title: 'Draw cute eyes and a tiny nose',
        instruction: 'Two round eyes and an upside-down triangle nose!',
        paths: [
          { d: 'M165,150 A9,9 0 1,1 183,150 A9,9 0 1,1 165,150 Z', stroke: '#34304B' },
          { d: 'M217,150 A9,9 0 1,1 235,150 A9,9 0 1,1 217,150 Z', stroke: '#34304B' },
          { d: 'M192,172 L208,172 L200,184 Z', stroke: '#FF75B5' },
        ],
      },
      {
        title: 'Add a smile and whiskers',
        instruction: 'Draw a happy smile and 4 playful whiskers!',
        paths: [
          { d: 'M180,192 Q200,210 220,192', stroke: '#34304B' },
          { d: 'M95,165 L140,170', stroke: '#8457FF' },
          { d: 'M95,185 L140,182', stroke: '#8457FF' },
          { d: 'M305,165 L260,170', stroke: '#8457FF' },
          { d: 'M305,185 L260,182', stroke: '#8457FF' },
        ],
      },
    ],
  },
  {
    id: 'dog',
    title: 'Happy Dog',
    category: 'Animals',
    accent: '#FFD84D',
    steps: [
      {
        title: 'Draw a round puppy face',
        instruction: 'Make a big friendly circle for your puppy.',
        paths: [{ d: 'M125,165 A75,75 0 1,1 275,165 A75,75 0 1,1 125,165 Z', stroke: '#34304B' }],
      },
      {
        title: 'Add floppy ears',
        instruction: 'Draw two oval floppy ears on the left and right!',
        paths: [
          { d: 'M125,130 Q85,155 100,215 Q125,215 135,170', stroke: '#FF9857' },
          { d: 'M275,130 Q315,155 300,215 Q275,215 265,170', stroke: '#FF9857' },
        ],
      },
      {
        title: 'Draw eyes and a puppy nose',
        instruction: 'Give your puppy bright eyes and a big round nose.',
        paths: [
          { d: 'M166,148 A8,8 0 1,1 182,148 A8,8 0 1,1 166,148 Z', stroke: '#34304B' },
          { d: 'M218,148 A8,8 0 1,1 234,148 A8,8 0 1,1 218,148 Z', stroke: '#34304B' },
          { d: 'M186,174 A14,10 0 1,1 214,174 A14,10 0 1,1 186,174 Z', stroke: '#34304B' },
        ],
      },
      {
        title: 'Add a wagging tongue smile',
        instruction: 'Draw a happy smile with a cute pink tongue!',
        paths: [
          { d: 'M174,195 Q200,215 226,195', stroke: '#34304B' },
          { d: 'M190,204 Q200,235 210,204', stroke: '#FF75B5' },
        ],
      },
    ],
  },
  {
    id: 'rabbit',
    title: 'Bouncy Rabbit',
    category: 'Animals',
    accent: '#FF75B5',
    steps: [
      {
        title: 'Draw two tall bunny ears',
        instruction: 'Make two tall loops at the top!',
        paths: [
          { d: 'M165,120 Q150,35 178,40 Q198,45 190,120', stroke: '#FF75B5' },
          { d: 'M210,120 Q202,45 222,40 Q250,35 235,120', stroke: '#FF75B5' },
        ],
      },
      {
        title: 'Draw the round bunny head',
        instruction: 'Connect the ears with a chubby circle head.',
        paths: [{ d: 'M135,180 A65,60 0 1,1 265,180 A65,60 0 1,1 135,180 Z', stroke: '#34304B' }],
      },
      {
        title: 'Add eyes and pink nose',
        instruction: 'Draw two sparkly eyes and a button nose!',
        paths: [
          { d: 'M168,168 A7,7 0 1,1 182,168 A7,7 0 1,1 168,168 Z', stroke: '#34304B' },
          { d: 'M218,168 A7,7 0 1,1 232,168 A7,7 0 1,1 218,168 Z', stroke: '#34304B' },
          { d: 'M194,185 L206,185 L200,195 Z', stroke: '#FF75B5' },
        ],
      },
      {
        title: 'Add a smile and bunny cheeks',
        instruction: 'Draw a sweet smile and rosy cheeks!',
        paths: [
          { d: 'M180,205 Q200,222 220,205', stroke: '#34304B' },
          { d: 'M152,190 A10,8 0 1,1 172,190 A10,8 0 1,1 152,190 Z', stroke: '#FF75B5' },
          { d: 'M228,190 A10,8 0 1,1 248,190 A10,8 0 1,1 228,190 Z', stroke: '#FF75B5' },
        ],
      },
    ],
  },
  {
    id: 'lion',
    title: 'Sunny Lion',
    category: 'Animals',
    accent: '#FFD84D',
    steps: [
      {
        title: 'Draw the fluffy mane',
        instruction: 'Draw a big wavy flower-like circle for the lion mane!',
        paths: [{ d: 'M100,160 A100,100 0 1,1 300,160 A100,100 0 1,1 100,160 Z', stroke: '#FF9857' }],
      },
      {
        title: 'Draw the inner face',
        instruction: 'Make a smaller circle inside for the face.',
        paths: [{ d: 'M135,160 A65,65 0 1,1 265,160 A65,65 0 1,1 135,160 Z', stroke: '#34304B' }],
      },
      {
        title: 'Add round ears',
        instruction: 'Add two little half-circle ears on top.',
        paths: [
          { d: 'M135,105 A20,20 0 1,1 168,88', stroke: '#34304B' },
          { d: 'M232,88 A20,20 0 1,1 265,105', stroke: '#34304B' },
        ],
      },
      {
        title: 'Draw eyes, nose & roar smile',
        instruction: 'Finish with happy eyes, triangle nose, and smile!',
        paths: [
          { d: 'M170,148 A7,7 0 1,1 184,148 A7,7 0 1,1 170,148 Z', stroke: '#34304B' },
          { d: 'M216,148 A7,7 0 1,1 230,148 A7,7 0 1,1 216,148 Z', stroke: '#34304B' },
          { d: 'M190,168 L210,168 L200,180 Z', stroke: '#34304B' },
          { d: 'M178,192 Q200,210 222,192', stroke: '#34304B' },
        ],
      },
    ],
  },
  {
    id: 'dinosaur',
    title: 'Friendly Dino',
    category: 'Animals',
    accent: '#71E6B5',
    steps: [
      {
        title: 'Draw the dino body',
        instruction: 'Draw a cozy oval in the bottom center.',
        paths: [{ d: 'M115,200 A75,52 0 1,1 265,200 A75,52 0 1,1 115,200 Z', stroke: '#71E6B5' }],
      },
      {
        title: 'Add the long neck & head',
        instruction: 'Curve up from the right side to draw a smiling head!',
        paths: [{ d: 'M235,165 Q250,90 285,95 A32,28 0 1,1 275,145 Q265,175 260,195', stroke: '#34304B' }],
      },
      {
        title: 'Draw spikes & tail',
        instruction: 'Add triangle spikes on the back and a swishy tail.',
        paths: [
          { d: 'M155,152 L170,126 L185,150', stroke: '#FF9857' },
          { d: 'M185,150 L202,126 L218,152', stroke: '#FFD84D' },
          { d: 'M122,215 Q70,220 65,190 Q95,190 120,185', stroke: '#34304B' },
        ],
      },
      {
        title: 'Add legs and a happy face',
        instruction: 'Draw two sturdy legs, a cute eye, and smile!',
        paths: [
          { d: 'M150,245 L150,275 L176,275 L176,248', stroke: '#34304B' },
          { d: 'M215,245 L215,275 L240,275 L240,245', stroke: '#34304B' },
          { d: 'M278,108 A5,5 0 1,1 288,108 A5,5 0 1,1 278,108 Z', stroke: '#34304B' },
          { d: 'M276,125 Q292,135 306,122', stroke: '#34304B' },
        ],
      },
    ],
  },

  // ================= OBJECTS =================
  {
    id: 'house',
    title: 'Dream House',
    category: 'Objects',
    accent: '#60C9FF',
    steps: [
      {
        title: 'Draw a square wall',
        instruction: 'Make a big cozy box for the house walls.',
        paths: [{ d: 'M120,145 L280,145 L280,265 L120,265 Z', stroke: '#34304B' }],
      },
      {
        title: 'Add a triangle roof',
        instruction: 'Put a big pointy roof right on top!',
        paths: [{ d: 'M98,145 L200,65 L302,145 Z', stroke: '#FF75B5' }],
      },
      {
        title: 'Draw a front door',
        instruction: 'Draw a tall arched door in the middle.',
        paths: [{ d: 'M180,265 L180,200 A20,20 0 0,1 220,200 L220,265', stroke: '#8457FF' }],
      },
      {
        title: 'Add windows and a chimney',
        instruction: 'Two square windows and a cute chimney on the roof!',
        paths: [
          { d: 'M135,175 L168,175 L168,208 L135,208 Z', stroke: '#60C9FF' },
          { d: 'M232,175 L265,175 L265,208 L232,208 Z', stroke: '#60C9FF' },
          { d: 'M240,95 L240,62 L266,62 L266,115', stroke: '#FF9857' },
        ],
      },
    ],
  },
  {
    id: 'car',
    title: 'Zoom Car',
    category: 'Objects',
    accent: '#FF9857',
    steps: [
      {
        title: 'Draw the car body',
        instruction: 'Draw a long rounded rectangle for the bottom.',
        paths: [{ d: 'M75,180 L325,180 L325,225 L75,225 Z', stroke: '#FF9857' }],
      },
      {
        title: 'Add the car roof',
        instruction: 'Draw a curvy cabin on top for the windows!',
        paths: [{ d: 'M125,180 L155,120 L255,120 L285,180', stroke: '#34304B' }],
      },
      {
        title: 'Draw two big wheels',
        instruction: 'Draw two round wheels at the bottom!',
        paths: [
          { d: 'M115,225 A28,28 0 1,1 171,225 A28,28 0 1,1 115,225 Z', stroke: '#34304B' },
          { d: 'M235,225 A28,28 0 1,1 291,225 A28,28 0 1,1 235,225 Z', stroke: '#34304B' },
        ],
      },
      {
        title: 'Add windows and headlight',
        instruction: 'Draw two windows and a bright headlight!',
        paths: [
          { d: 'M160,132 L195,132 L195,172 L138,172 Z', stroke: '#60C9FF' },
          { d: 'M208,132 L248,132 L270,172 L208,172 Z', stroke: '#60C9FF' },
          { d: 'M310,192 A10,10 0 1,1 324,192', stroke: '#FFD84D' },
        ],
      },
    ],
  },
  {
    id: 'flower',
    title: 'Happy Flower',
    category: 'Objects',
    accent: '#FF75B5',
    steps: [
      {
        title: 'Draw the flower center',
        instruction: 'Start with a sunny circle in the upper middle.',
        paths: [{ d: 'M172,125 A28,28 0 1,1 228,125 A28,28 0 1,1 172,125 Z', stroke: '#FFD84D' }],
      },
      {
        title: 'Add 5 big petals around it',
        instruction: 'Draw five puffy loops all around the circle!',
        paths: [
          { d: 'M180,102 Q200,45 220,102', stroke: '#FF75B5' },
          { d: 'M222,110 Q275,95 228,140', stroke: '#FF75B5' },
          { d: 'M218,148 Q255,195 198,153', stroke: '#FF75B5' },
          { d: 'M182,148 Q145,195 202,153', stroke: '#FF75B5' },
          { d: 'M178,110 Q125,95 172,140', stroke: '#FF75B5' },
        ],
      },
      {
        title: 'Draw a tall stem and leaves',
        instruction: 'Draw a straight stem down and add two leafy ovals.',
        paths: [
          { d: 'M200,158 L200,265', stroke: '#71E6B5' },
          { d: 'M200,220 Q150,195 155,230 Q175,245 200,220', stroke: '#71E6B5' },
          { d: 'M200,205 Q250,180 245,215 Q225,230 200,205', stroke: '#71E6B5' },
        ],
      },
      {
        title: 'Give your flower a smile!',
        instruction: 'Two tiny eyes and a big happy grin.',
        paths: [
          { d: 'M187,120 A4,4 0 1,1 195,120 A4,4 0 1,1 187,120 Z', stroke: '#34304B' },
          { d: 'M205,120 A4,4 0 1,1 213,120 A4,4 0 1,1 205,120 Z', stroke: '#34304B' },
          { d: 'M188,133 Q200,145 212,133', stroke: '#34304B' },
        ],
      },
    ],
  },
  {
    id: 'tree',
    title: 'Cozy Tree',
    category: 'Objects',
    accent: '#71E6B5',
    steps: [
      {
        title: 'Draw the tree trunk',
        instruction: 'Draw two curved lines getting wider at the bottom.',
        paths: [
          { d: 'M182,165 L175,265 L225,265 L218,165', stroke: '#8B5E3C' },
        ],
      },
      {
        title: 'Draw the fluffy tree top',
        instruction: 'Draw a big bubbly cloud shape over the trunk.',
        paths: [{ d: 'M130,155 Q110,95 165,85 Q200,45 240,85 Q290,95 270,155 Q235,180 165,180 Q130,175 130,155 Z', stroke: '#71E6B5' }],
      },
      {
        title: 'Add yummy apples',
        instruction: 'Draw three round apples hiding in the leaves!',
        paths: [
          { d: 'M158,125 A10,10 0 1,1 178,125 A10,10 0 1,1 158,125 Z', stroke: '#FF75B5' },
          { d: 'M215,105 A10,10 0 1,1 235,105 A10,10 0 1,1 215,105 Z', stroke: '#FF75B5' },
          { d: 'M192,145 A10,10 0 1,1 212,145 A10,10 0 1,1 192,145 Z', stroke: '#FF75B5' },
        ],
      },
      {
        title: 'Add grass at the bottom',
        instruction: 'Draw wavy green grass around the roots!',
        paths: [{ d: 'M105,265 Q150,250 200,265 Q250,250 295,265', stroke: '#71E6B5' }],
      },
    ],
  },
  {
    id: 'rocket',
    title: 'Space Rocket',
    category: 'Objects',
    accent: '#8457FF',
    steps: [
      {
        title: 'Draw the rocket body',
        instruction: 'Draw a pointy oval shape pointing straight up!',
        paths: [{ d: 'M200,45 C245,95 250,175 238,225 L162,225 C150,175 155,95 200,45 Z', stroke: '#34304B' }],
      },
      {
        title: 'Add two side fins',
        instruction: 'Draw two triangular wings on the left and right.',
        paths: [
          { d: 'M158,185 L125,235 L162,220', stroke: '#FF9857' },
          { d: 'M242,185 L275,235 L238,220', stroke: '#FF9857' },
        ],
      },
      {
        title: 'Draw the porthole window',
        instruction: 'Draw a big circle window in the center!',
        paths: [{ d: 'M176,140 A24,24 0 1,1 224,140 A24,24 0 1,1 176,140 Z', stroke: '#60C9FF' }],
      },
      {
        title: 'Add blast-off flames!',
        instruction: 'Draw zig-zag flames shooting out the bottom!',
        paths: [{ d: 'M172,225 L186,272 L200,248 L214,272 L228,225', stroke: '#FFD84D' }],
      },
    ],
  },

  // ================= FANTASY =================
  {
    id: 'unicorn',
    title: 'Rainbow Unicorn',
    category: 'Fantasy',
    accent: '#FF75B5',
    steps: [
      {
        title: 'Draw the unicorn head',
        instruction: 'Draw a gentle oval tilted slightly sideways.',
        paths: [{ d: 'M140,165 A62,55 0 1,1 264,165 A62,55 0 1,1 140,165 Z', stroke: '#34304B' }],
      },
      {
        title: 'Add the magic horn & ears',
        instruction: 'Draw a tall pointy horn and two cute ears!',
        paths: [
          { d: 'M190,112 L202,42 L214,112 Z', stroke: '#FFD84D' },
          { d: 'M155,120 L145,82 L175,112', stroke: '#34304B' },
          { d: 'M245,120 L255,82 L225,112', stroke: '#34304B' },
        ],
      },
      {
        title: 'Draw colorful bangs',
        instruction: 'Add wavy swoops of hair on the forehead!',
        paths: [{ d: 'M155,130 Q180,105 202,126 Q225,105 248,130', stroke: '#FF75B5' }],
      },
      {
        title: 'Add eyes and a sweet smile',
        instruction: 'Draw friendly eyes and a happy grin!',
        paths: [
          { d: 'M172,158 A7,7 0 1,1 186,158 A7,7 0 1,1 172,158 Z', stroke: '#34304B' },
          { d: 'M216,158 A7,7 0 1,1 230,158 A7,7 0 1,1 216,158 Z', stroke: '#34304B' },
          { d: 'M182,190 Q202,206 222,190', stroke: '#34304B' },
        ],
      },
    ],
  },
  {
    id: 'dragon',
    title: 'Baby Dragon',
    category: 'Fantasy',
    accent: '#71E6B5',
    steps: [
      {
        title: 'Draw the dragon head',
        instruction: 'Start with a friendly rounded face.',
        paths: [{ d: 'M140,150 A60,55 0 1,1 260,150 A60,55 0 1,1 140,150 Z', stroke: '#71E6B5' }],
      },
      {
        title: 'Add cute dragon horns',
        instruction: 'Draw two curved horns on top.',
        paths: [
          { d: 'M158,104 L140,60 L176,96', stroke: '#FFD84D' },
          { d: 'M242,104 L260,60 L224,96', stroke: '#FFD84D' },
        ],
      },
      {
        title: 'Add tiny wings & belly',
        instruction: 'Draw an oval body and two bat-like dragon wings!',
        paths: [
          { d: 'M155,235 A45,38 0 1,1 245,235 A45,38 0 1,1 155,235 Z', stroke: '#34304B' },
          { d: 'M156,215 Q100,175 110,235 L155,238', stroke: '#8457FF' },
          { d: 'M244,215 Q300,175 290,235 L245,238', stroke: '#8457FF' },
        ],
      },
      {
        title: 'Draw eyes and smile',
        instruction: 'Give your baby dragon big happy eyes!',
        paths: [
          { d: 'M172,145 A7,7 0 1,1 186,145 A7,7 0 1,1 172,145 Z', stroke: '#34304B' },
          { d: 'M214,145 A7,7 0 1,1 228,145 A7,7 0 1,1 214,145 Z', stroke: '#34304B' },
          { d: 'M180,172 Q200,188 220,172', stroke: '#34304B' },
        ],
      },
    ],
  },
  {
    id: 'mermaid',
    title: 'Cute Mermaid',
    category: 'Fantasy',
    accent: '#60C9FF',
    steps: [
      {
        title: 'Draw the mermaid head',
        instruction: 'Start with a friendly circle for the face.',
        paths: [{ d: 'M162,102 A38,38 0 1,1 238,102 A38,38 0 1,1 162,102 Z', stroke: '#34304B' }],
      },
      {
        title: 'Add wavy ocean hair',
        instruction: 'Draw flowing waves around the head!',
        paths: [{ d: 'M165,90 Q135,120 155,158 M235,90 Q265,120 245,158', stroke: '#FF75B5' }],
      },
      {
        title: 'Draw the curving mermaid tail',
        instruction: 'Draw a torso and a graceful curved fish tail!',
        paths: [
          { d: 'M176,140 L176,188 L224,188 L224,140', stroke: '#34304B' },
          { d: 'M176,188 Q175,245 230,260 Q260,245 224,188', stroke: '#60C9FF' },
          { d: 'M230,260 L270,242 L255,268 L272,285 L226,265', stroke: '#71E6B5' },
        ],
      },
      {
        title: 'Add eyes and a shell smile',
        instruction: 'Two shiny eyes and a happy smile!',
        paths: [
          { d: 'M183,98 A5,5 0 1,1 193,98 A5,5 0 1,1 183,98 Z', stroke: '#34304B' },
          { d: 'M207,98 A5,5 0 1,1 217,98 A5,5 0 1,1 207,98 Z', stroke: '#34304B' },
          { d: 'M188,116 Q200,126 212,116', stroke: '#34304B' },
        ],
      },
    ],
  },
  {
    id: 'robot',
    title: 'Doodle Robot',
    category: 'Fantasy',
    accent: '#8457FF',
    steps: [
      {
        title: 'Draw the square robot head',
        instruction: 'Draw a big rounded square with an antenna on top!',
        paths: [
          { d: 'M140,85 L260,85 L260,165 L140,165 Z', stroke: '#60C9FF' },
          { d: 'M200,85 L200,54', stroke: '#34304B' },
          { d: 'M192,46 A8,8 0 1,1 208,46 A8,8 0 1,1 192,46 Z', stroke: '#FFD84D' },
        ],
      },
      {
        title: 'Add the robot body',
        instruction: 'Draw a bigger rectangle underneath for the chest.',
        paths: [{ d: 'M130,172 L270,172 L270,255 L130,255 Z', stroke: '#8457FF' }],
      },
      {
        title: 'Draw arms and legs',
        instruction: 'Add two robot arms and two sturdy legs!',
        paths: [
          { d: 'M130,192 L95,192 L95,230', stroke: '#FF9857' },
          { d: 'M270,192 L305,192 L305,230', stroke: '#FF9857' },
          { d: 'M160,255 L160,285', stroke: '#34304B' },
          { d: 'M240,255 L240,285', stroke: '#34304B' },
        ],
      },
      {
        title: 'Add glowing eyes and chest heart',
        instruction: 'Give your robot big circle eyes and a happy screen!',
        paths: [
          { d: 'M165,118 A12,12 0 1,1 189,118 A12,12 0 1,1 165,118 Z', stroke: '#FFD84D' },
          { d: 'M211,118 A12,12 0 1,1 235,118 A12,12 0 1,1 211,118 Z', stroke: '#FFD84D' },
          { d: 'M172,145 L228,145', stroke: '#34304B' },
          { d: 'M175,200 L225,200 L225,230 L175,230 Z', stroke: '#71E6B5' },
        ],
      },
    ],
  },
];
