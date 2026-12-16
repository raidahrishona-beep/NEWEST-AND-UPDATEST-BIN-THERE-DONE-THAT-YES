export type PowerupKind =
  | 'spread'
  | 'homing'
  | 'laser'
  | 'shield'
  | 'slowmo'
  | 'bomb'
  | 'heal';

export interface PowerupMeta {
  label: string;
  desc: string;
  color: string;
  bg: string;
  glow: string;
}

export const POWERUP_META: Record<PowerupKind, PowerupMeta> = {
  spread: {
    label: '5-Way Aqua Wave',
    desc: 'Fires a 5-stream eco water fan',
    color: '#0284C7',
    bg: '#E0F2FE',
    glow: 'rgba(56, 189, 248, 0.5)',
  },
  homing: {
    label: 'Kiko Homing Sprouts',
    desc: 'Guided golden seedlings lock on',
    color: '#B45309',
    bg: '#FEF3C7',
    glow: 'rgba(250, 204, 21, 0.5)',
  },
  laser: {
    label: 'Solar Prism Beam',
    desc: 'Rapid piercing emerald sun-beam',
    color: '#15803D',
    bg: '#DCFCE7',
    glow: 'rgba(74, 222, 128, 0.52)',
  },
  shield: {
    label: 'Compost Leaf Shield',
    desc: 'Blocks 1 hit & blasts nearby bullets',
    color: '#047857',
    bg: '#D1FAE5',
    glow: 'rgba(52, 211, 153, 0.52)',
  },
  slowmo: {
    label: 'Chrono Hourglass',
    desc: 'Slows all enemy bullets for 5.5s',
    color: '#7E22CE',
    bg: '#F3E8FF',
    glow: 'rgba(192, 132, 252, 0.52)',
  },
  bomb: {
    label: 'Eco-Nova Seed Bomb',
    desc: '+1 screen-clearing Eco-Nova charge',
    color: '#C2410C',
    bg: '#FFEDD5',
    glow: 'rgba(251, 146, 60, 0.55)',
  },
  heal: {
    label: 'Vitality Eco-Heart',
    desc: 'Restores +1 heart (up to 5 max)',
    color: '#BE123C',
    bg: '#FFE4E6',
    glow: 'rgba(251, 113, 133, 0.55)',
  },
};

/**
 * Shared 14x14 crisp 8-bit pixel-art grids for all 7 boss powerups.
 * Used identically by both the HTML5 Canvas renderer and the React SVG UI icons!
 */
interface PixelSpriteDef {
  palette: Record<string, string>;
  rows: string[];
}

const PIXEL_SPRITES: Record<PowerupKind, PixelSpriteDef> = {
  // 5-Way Aqua Wave: sparkling triple water-droplet fan + eco brass nozzle
  spread: {
    palette: {
      K: '#1E3124',
      B: '#0284C7',
      C: '#38BDF8',
      L: '#BAE6FD',
      W: '#FFFFFF',
      G: '#D9AE34',
      Y: '#F4D35E',
    },
    rows: [
      '......KK......',
      '..KK.KCK..KK..',
      '.KCK.KLWK.KCK.',
      '.KLWK.KCK.KLWK',
      '.KBCK.KBK.KBCK',
      '..KK..KBK..KK.',
      '....K.KBK.K...',
      '...KCKKCKKCK..',
      '....KKKBKKK...',
      '.....KGYGK....',
      '....KGYYYGk...',
      '....KGGGGGK...',
      '.....KGGGK....',
      '......KKK.....',
    ].map((r) => r.replace(/k/g, 'K')),
  },

  // Kiko Homing Sprouts: winged golden sprout seed with emerald twin leaves + star glint
  homing: {
    palette: {
      K: '#1E3124',
      G: '#2E6744',
      E: '#4ADE80',
      L: '#BBF7D0',
      Y: '#F4D35E',
      O: '#D97706',
      W: '#FFFFFF',
      C: '#FEF9C3',
    },
    rows: [
      '...KK....KK...',
      '..KEEK..KGGK..',
      '.KELEEK.KGEGK.',
      '..KGGEEKGGGK..',
      '....KKGGKK....',
      '.KK..KYYK..KK.',
      'KWWKKYCCYKKWWK',
      'KWCWKYWWYKWCK.',
      '.KK.KYYYYK.KK.',
      '....KYYYYK....',
      '....KOYYOK....',
      '.....KOOK.....',
      '......KK......',
      '..............',
    ],
  },

  // Solar Prism Beam: radiant emerald crystal prism with solar gold core & rays
  laser: {
    palette: {
      K: '#1E3124',
      D: '#15803D',
      G: '#4ADE80',
      L: '#BBF7D0',
      Y: '#F4D35E',
      W: '#FFFFFF',
    },
    rows: [
      '......YY......',
      '..Y...KK...Y..',
      '.....KGLK.....',
      '....KGLLGK....',
      '...KGLWWLGK...',
      '.Y.KGWWYWGK.Y.',
      '...KDGWWGDK...',
      '...KDGWWGDK...',
      '....KDGDDK....',
      '.....KDDK.....',
      '....KKYYKK....',
      '...KYYYYYYK...',
      '....KKKKKK....',
      '......YY......',
    ],
  },

  // Compost Leaf Shield: RPG emerald-leaf kite buckler with gold rim & leaf vein
  shield: {
    palette: {
      K: '#1E3124',
      Y: '#F4D35E',
      O: '#C69214',
      D: '#166534',
      G: '#3A7D54',
      L: '#7AC48E',
      W: '#ECFDF5',
    },
    rows: [
      '....KKKKKK....',
      '..KKYYYYYYKK..',
      '.KYGGGGGGGGYK.',
      '.KYGLLGGLGGYK.',
      '.KYGLWGGLLGYK.',
      '.KYGLGGWGGGYK.',
      '.KYGGGGWGGDYK.',
      '..KYGGWGGDYK..',
      '..KYGGGGDDYK..',
      '...KYGGDDYK...',
      '....KYDDYK....',
      '.....KOYK.....',
      '......KK......',
      '..............',
    ],
  },

  // Chrono Hourglass: golden-framed violet time glass with flowing glowing sand
  slowmo: {
    palette: {
      K: '#1E3124',
      Y: '#F4D35E',
      O: '#B45309',
      P: '#9333EA',
      L: '#D8B4FE',
      W: '#FFFFFF',
      C: '#E9D5FF',
    },
    rows: [
      '..KKKKKKKKKK..',
      '.KYYYYYYYYYYK.',
      '..KOOKKKKOOK..',
      '...KCLPPCLK...',
      '...KCLPPCLK...',
      '....KCPPCK....',
      '.....KPPK.....',
      '.....KLPK.....',
      '....KCPPCK....',
      '...KCPLLPCK...',
      '...KPLWWLPK...',
      '..KOOKKKKOOK..',
      '.KYYYYYYYYYYK.',
      '..KKKKKKKKKK..',
    ],
  },

  // Eco-Nova Seed Bomb: glowing emerald-gold nova orb bomb with sparking sunflower fuse
  bomb: {
    palette: {
      K: '#1E3124',
      R: '#EA580C',
      O: '#FB923C',
      Y: '#FDE047',
      W: '#FFFFFF',
      D: '#1E4F33',
      G: '#3A7D54',
      L: '#7AC48E',
    },
    rows: [
      '.........YW...',
      '.......RYWYR..',
      '......KK.Y....',
      '.....KYYK.....',
      '....KGGGGK....',
      '...KGLYYLGK...',
      '..KGLLWWLLGK..',
      '..KGYWWWWYGK..',
      '..KGYYWWYYGK..',
      '..KDGGYYGGDK..',
      '...KDDGGDDK...',
      '....KDDDDK....',
      '.....KKKK.....',
      '..............',
    ],
  },

  // Vitality Eco-Heart: juicy beveled ruby heart with specular shine + green sprout on top
  heal: {
    palette: {
      K: '#1E3124',
      G: '#3A7D54',
      E: '#7AC48E',
      R: '#E11D48',
      D: '#9F1239',
      P: '#FDA4AF',
      W: '#FFFFFF',
    },
    rows: [
      '......KEEK....',
      '.....KGGGK....',
      '..KKK..K..KKK.',
      '.KRRRK...KRRRK',
      'KRPWWRKKKRRRRK',
      'KRWPRRRRRRRRRK',
      'KRRRRRRRRRRRDK',
      'KRRRRRRRRRRRDK',
      '.KRRRRRRRRRDK.',
      '..KRRRRRRRDK..',
      '...KRRRRRDK...',
      '....KRRRDK....',
      '.....KRDK.....',
      '......KK......',
    ],
  },
};

/**
 * Draw a detailed, animated 8-bit pixel-art powerup medallion on the boss canvas.
 * Zero random letters — instantly recognizable iconic eco-sprites!
 */
export function drawPixelPowerupOnCanvas(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  kind: PowerupKind,
  time: number
) {
  const meta = POWERUP_META[kind];
  const sprite = PIXEL_SPRITES[kind];
  const cx = Math.round(x);
  const cy = Math.round(y + Math.sin(time * 6 + x * 0.05) * 2.5);

  ctx.save();

  // 1. Pulsing outer aura halo so drops stand out clearly against dense bullets
  const pulseR = 20 + Math.sin(time * 8) * 2.5;
  ctx.fillStyle = meta.glow;
  ctx.beginPath();
  ctx.arc(cx, cy, pulseR, 0, Math.PI * 2);
  ctx.fill();

  // 2. Crisp beveled 8-bit octagonal medallion frame
  ctx.fillStyle = '#1E3124';
  ctx.fillRect(cx - 17, cy - 15, 34, 30);
  ctx.fillRect(cx - 15, cy - 17, 30, 34);

  ctx.fillStyle = meta.bg;
  ctx.fillRect(cx - 15, cy - 13, 30, 26);
  ctx.fillRect(cx - 13, cy - 15, 26, 30);

  // Colored inner rim
  ctx.strokeStyle = meta.color;
  ctx.lineWidth = 2;
  ctx.strokeRect(cx - 14, cy - 14, 28, 28);

  // 3. Render 14x14 hand-crafted pixel sprite at 2px per texel (28x28)
  const pxSize = 2;
  const startX = cx - 14;
  const startY = cy - 14;
  for (let row = 0; row < sprite.rows.length; row++) {
    const line = sprite.rows[row];
    for (let col = 0; col < line.length; col++) {
      const ch = line[col];
      if (ch === '.') continue;
      const fill = sprite.palette[ch];
      if (!fill) continue;
      ctx.fillStyle = fill;
      ctx.fillRect(startX + col * pxSize, startY + row * pxSize, pxSize, pxSize);
    }
  }

  // 4. Orbiting golden pixel sparkles around the powerup
  for (let i = 0; i < 2; i++) {
    const ang = time * 4.5 + i * Math.PI;
    const sx = Math.round(cx + Math.cos(ang) * 20);
    const sy = Math.round(cy + Math.sin(ang) * 20);
    ctx.fillStyle = '#FEF08A';
    ctx.fillRect(sx - 2, sy - 2, 4, 4);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(sx - 1, sy - 1, 2, 2);
  }

  ctx.restore();
}

/**
 * Matching crisp 8-bit SVG icon component for Briefing cards, HUD, and Endless info!
 */
export function PowerupPixelIcon({
  kind,
  size = 28,
}: {
  kind: PowerupKind;
  size?: number;
}) {
  const sprite = PIXEL_SPRITES[kind];
  const meta = POWERUP_META[kind];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 18 18"
      shapeRendering="crispEdges"
      className="shrink-0 block"
      aria-hidden="true"
    >
      {/* Crisp 8-bit framed tile backdrop */}
      <rect x="0" y="1" width="18" height="16" fill="#1E3124" />
      <rect x="1" y="0" width="16" height="18" fill="#1E3124" />
      <rect x="1" y="1" width="16" height="16" fill={meta.bg} />
      <rect
        x="1.5"
        y="1.5"
        width="15"
        height="15"
        fill="none"
        stroke={meta.color}
        strokeWidth="1"
      />
      {sprite.rows.map((line, r) =>
        line.split('').map((ch, c) => {
          if (ch === '.') return null;
          const fill = sprite.palette[ch];
          if (!fill) return null;
          return <rect key={`${r}-${c}`} x={c + 2} y={r + 2} width="1" height="1" fill={fill} />;
        })
      )}
    </svg>
  );
}
