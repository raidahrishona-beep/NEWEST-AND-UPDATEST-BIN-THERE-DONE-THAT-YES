import type {
  HeadStyle,
  NpcActionType,
  ShirtColor,
  SkinTone,
} from '../data/sniperData';

export type NpcVisualState = 'active' | 'reformed' | 'startled';

interface SniperNpcSpriteProps {
  action: NpcActionType;
  shirt: ShirtColor;
  headStyle: HeadStyle;
  skin: SkinTone;
  hasStripe?: boolean;
  facing: 'left' | 'right';
  state: NpcVisualState;
  isScoped: boolean;
  /** Animation tick 0 | 1 | 2 | 3 driven by lightweight interval so every NPC has crisp multi-frame pixel animation */
  frame: number;
  className?: string;
}

const SHIRT_PALETTES: Record<ShirtColor, { main: string; shadow: string; accent: string }> = {
  crimson: { main: '#D9483B', shadow: '#992820', accent: '#FCA5A5' },
  amber: { main: '#E07A22', shadow: '#9E4D0E', accent: '#FDE68A' },
  charcoal: { main: '#4A5568', shadow: '#2D3748', accent: '#CBD5E1' },
  purple: { main: '#7C4DA8', shadow: '#522C78', accent: '#DDD6FE' },
  sage: { main: '#3E8E5A', shadow: '#27643D', accent: '#BBF7D0' },
  teal: { main: '#2B8A8A', shadow: '#1B5E5E', accent: '#99F6E4' },
  sky: { main: '#3B82B8', shadow: '#245882', accent: '#BAE6FD' },
  butter: { main: '#EAB308', shadow: '#A16207', accent: '#FEF08A' },
};

const SKIN_PALETTES: Record<SkinTone, { face: string; blush: string }> = {
  warm: { face: '#F4CBA3', blush: '#E59B82' },
  medium: { face: '#E0AC7E', blush: '#C98266' },
  tan: { face: '#C68B59', blush: '#A86748' },
  deep: { face: '#9A6440', blush: '#7D4B30' },
};

/**
 * Crisp 8-bit style SVG pixel-art NPC + animated action prop.
 * Every NPC has a diverse everyday Indonesian neighborhood look (hair, hijab, sun hat, beanie,
 * cap, glasses, skin tone, outfits) independent of their role—so you identify polluters purely
 * by watching their animated behavior (or reading Scope Intel), never by cartoon villain costumes.
 */
export function SniperNpcSprite({
  action,
  shirt,
  headStyle,
  skin,
  hasStripe = false,
  facing,
  state,
  isScoped,
  frame,
  className = 'w-full h-full',
}: SniperNpcSpriteProps) {
  const colors = SHIRT_PALETTES[shirt];
  const skinColors = SKIN_PALETTES[skin];
  const isOdd = frame % 2 === 1;
  const f4 = frame % 4;
  const flipTransform = facing === 'left' ? 'scale(-1, 1)' : undefined;

  const isSurrendered = state === 'reformed';
  const isStartled = state === 'startled';
  const bobY = isSurrendered ? 0 : isOdd ? -1 : 0;

  // Render diverse everyday headwear / hairstyles (shared naturally across ALL NPCs)
  const renderHeadwear = () => {
    switch (headStyle) {
      case 'spiky_hair':
        return (
          <g>
            <rect x="12" y="7" width="12" height="4" fill="#2A1F1B" stroke="#1E3124" strokeWidth="1" />
            <rect x="13" y="5" width="3" height="2" fill="#2A1F1B" />
            <rect x="17" y="5" width="3" height="2" fill="#2A1F1B" />
            <rect x="21" y="6" width="2" height="2" fill="#2A1F1B" />
            <rect x="12" y="10" width="2" height="4" fill="#2A1F1B" />
          </g>
        );

      case 'bob_hair':
        return (
          <g>
            <rect x="12" y="7" width="12" height="4" fill="#3B271F" stroke="#1E3124" strokeWidth="1" />
            <rect x="11" y="10" width="3" height="9" fill="#3B271F" stroke="#1E3124" strokeWidth="0.8" />
            <rect x="22" y="10" width="2" height="5" fill="#3B271F" />
          </g>
        );

      case 'hijab':
        return (
          <g>
            <rect x="11" y="7" width="13" height="12" fill={colors.accent} stroke="#1E3124" strokeWidth="1" />
            <rect x="14" y="11" width="9" height="8" fill={skinColors.face} stroke="#1E3124" strokeWidth="0.9" />
            <rect x="12" y="18" width="11" height="3" fill={colors.accent} stroke="#1E3124" strokeWidth="0.8" />
          </g>
        );

      case 'sun_hat':
        return (
          <g>
            <rect x="13" y="6" width="10" height="4" fill="#D9A84E" stroke="#1E3124" strokeWidth="1" />
            <rect x="9" y="9" width="18" height="2" fill="#E8C26E" stroke="#1E3124" strokeWidth="1" />
            <rect x="14" y="8" width="8" height="1" fill={colors.main} />
          </g>
        );

      case 'beanie':
        return (
          <g>
            <rect x="13" y="6" width="10" height="5" fill={colors.shadow} stroke="#1E3124" strokeWidth="1" />
            <rect x="12" y="9" width="12" height="2" fill={colors.accent} stroke="#1E3124" strokeWidth="0.8" />
            <rect x="16" y="4" width="4" height="2" fill={colors.accent} stroke="#1E3124" strokeWidth="0.8" />
          </g>
        );

      case 'cap':
        return (
          <g>
            <rect x="13" y="7" width="10" height="4" fill={colors.shadow} stroke="#1E3124" strokeWidth="1" />
            <rect x="21" y="9" width="4" height="2" fill={colors.shadow} stroke="#1E3124" strokeWidth="1" />
            <rect x="15" y="8" width="4" height="2" fill={colors.accent} />
          </g>
        );

      case 'bun_hair':
        return (
          <g>
            <rect x="14" y="4" width="6" height="3" fill="#2A1F1B" stroke="#1E3124" strokeWidth="0.9" />
            <rect x="12" y="7" width="11" height="4" fill="#2A1F1B" stroke="#1E3124" strokeWidth="1" />
            <rect x="12" y="10" width="2" height="5" fill="#2A1F1B" />
          </g>
        );

      case 'glasses_part':
        return (
          <g>
            <rect x="12" y="7" width="11" height="4" fill="#3B2B23" stroke="#1E3124" strokeWidth="1" />
            <rect x="12" y="10" width="2" height="4" fill="#3B2B23" />
          </g>
        );
    }
  };

  // Render the unmistakable animated pixel prop beside the NPC
  const renderActionProp = () => {
    if (isSurrendered) {
      return (
        <g>
          <rect x="13" y="0" width="10" height="8" fill="#E6F4E0" stroke="#1E3124" strokeWidth="1" />
          <rect x="15" y="4" width="2" height="2" fill="#2E6744" />
          <rect x="17" y="5" width="2" height="2" fill="#2E6744" />
          <rect x="19" y="2" width="2" height="4" fill="#2E6744" />
          <rect x="27" y="29" width="8" height="8" fill="#4E9467" stroke="#1E3124" strokeWidth="1" />
          <rect x="29" y="27" width="4" height="2" fill="#F4D35E" />
        </g>
      );
    }

    if (isStartled) {
      return (
        <g>
          <rect x="13" y="0" width="10" height="9" fill="#FEF3C7" stroke="#1E3124" strokeWidth="1" />
          <rect x="17" y="2" width="2" height="4" fill="#B45309" />
          <rect x="17" y="7" width="2" height="1" fill="#B45309" />
        </g>
      );
    }

    switch (action) {
      case 'toss_litter': {
        const bx = 26 + f4 * 4;
        const by = f4 === 0 ? 18 : f4 === 1 ? 11 : f4 === 2 ? 17 : 31;
        const wx = 29 + ((f4 + 2) % 4) * 3;
        const wy = f4 === 2 ? 15 : f4 === 3 ? 24 : 33;
        return (
          <g>
            <rect x="29" y="34" width="6" height="3" fill="#E2E8F0" stroke="#1E3124" strokeWidth="1" />
            <rect x="37" y="35" width="5" height="3" fill="#F87171" stroke="#1E3124" strokeWidth="1" />
            <g transform={`translate(${bx}, ${by})`}>
              <rect x="0" y="0" width="5" height="3" fill="#7DD3FC" stroke="#1E3124" strokeWidth="1" />
              <rect x="5" y="1" width="2" height="1" fill="#EF4444" />
            </g>
            <rect x={wx} y={wy} width="4" height="3" fill="#FDE047" stroke="#1E3124" strokeWidth="1" />
          </g>
        );
      }

      case 'burn_trash': {
        const flameH = isOdd ? 9 : 6;
        const smokeY1 = 14 - f4 * 3;
        const smokeY2 = 20 - ((f4 + 2) % 4) * 3;
        return (
          <g>
            <rect x="24" y="22" width="5" height="2" fill="#F59E0B" />
            <rect x="28" y="32" width="13" height="5" fill="#475569" stroke="#1E3124" strokeWidth="1" />
            <rect x="30" y="31" width="5" height="3" fill="#CBD5E1" />
            <rect x="30" y={32 - flameH} width="9" height={flameH} fill="#EF4444" />
            <rect x="32" y={32 - flameH + 2} width="5" height={flameH - 2} fill="#F97316" />
            <rect x="33" y={32 - flameH + 4} width="3" height={Math.max(2, flameH - 4)} fill="#FDE047" />
            <rect x="31" y={smokeY1} width="6" height="5" fill="#64748B" opacity="0.85" />
            <rect x="35" y={smokeY2} width="5" height="4" fill="#94A3B8" opacity="0.75" />
            <rect x="29" y={smokeY1 - 4} width="4" height="3" fill="#475569" opacity="0.65" />
          </g>
        );
      }

      case 'dump_river': {
        const drop1Y = 23 + f4 * 3;
        const drop2Y = 21 + ((f4 + 2) % 4) * 3;
        return (
          <g>
            <rect x="23" y="16" width="10" height="8" fill="#334155" stroke="#1E3124" strokeWidth="1" />
            <rect x="25" y="18" width="4" height="3" fill="#64748B" />
            <rect x="33" y={drop1Y} width="4" height="5" fill="#38BDF8" stroke="#1E3124" strokeWidth="1" />
            <rect x="37" y={drop2Y} width="4" height="4" fill="#FCA5A5" stroke="#1E3124" strokeWidth="1" />
            <rect x="31" y="34" width="12" height="3" fill="#38BDF8" opacity="0.7" />
          </g>
        );
      }

      case 'pour_oil': {
        const dripY1 = 24 + f4 * 3;
        const dripY2 = 22 + ((f4 + 2) % 4) * 3;
        return (
          <g>
            <rect x="23" y="16" width="9" height="8" fill="#D97706" stroke="#1E3124" strokeWidth="1" />
            <rect x="25" y="18" width="5" height="4" fill="#1E293B" />
            <rect x="32" y="21" width="3" height="2" fill="#1E293B" />
            <rect x="34" y={dripY1} width="3" height="4" fill="#1E1B18" />
            <rect x="35" y={dripY2} width="2" height="3" fill="#78350F" />
            <rect x={isOdd ? 29 : 30} y="34" width={isOdd ? 13 : 11} height="4" fill="#1E1B18" stroke="#854D0E" strokeWidth="1" />
            <rect x="33" y="35" width="4" height="1" fill="#A16207" />
          </g>
        );
      }

      case 'chop_tree': {
        const swingUp = isOdd;
        return (
          <g>
            <rect x="35" y="22" width="4" height="15" fill="#78350F" stroke="#1E3124" strokeWidth="1" />
            <rect x="31" y="12" width="12" height="11" fill="#3E8E5A" stroke="#1E3124" strokeWidth="1" />
            <rect x="33" y="14" width="5" height="4" fill="#86EFAC" />
            <rect x="35" y="27" width="2" height="3" fill="#FDE68A" />
            <g transform={swingUp ? 'translate(23, 13) rotate(-35)' : 'translate(25, 22) rotate(12)'}>
              <rect x="0" y="0" width="9" height="2" fill="#92400E" stroke="#1E3124" strokeWidth="0.8" />
              <rect x="7" y="-2" width="4" height="6" fill="#CBD5E1" stroke="#1E3124" strokeWidth="0.8" />
              <rect x="10" y="-2" width="1" height="6" fill="#FFFFFF" />
            </g>
            {!swingUp && (
              <>
                <rect x="31" y="25" width="2" height="2" fill="#FDE68A" />
                <rect x="39" y="23" width="2" height="2" fill="#FDE68A" />
              </>
            )}
          </g>
        );
      }

      case 'dump_batteries': {
        const batY = 17 + f4 * 4;
        return (
          <g>
            <rect x="29" y="31" width="12" height="6" fill="#64748B" stroke="#1E3124" strokeWidth="1" />
            <g transform={`translate(33, ${batY})`}>
              <rect x="0" y="0" width="5" height="6" fill="#DC2626" stroke="#1E3124" strokeWidth="1" />
              <rect x="0" y="3" width="5" height="3" fill="#1E293B" />
              <rect x="1" y="-1" width="3" height="1" fill="#FDE047" />
            </g>
            {isOdd && (
              <>
                <rect x="39" y="28" width="2" height="3" fill="#FACC15" />
                <rect x="30" y="27" width="2" height="2" fill="#FACC15" />
              </>
            )}
          </g>
        );
      }

      case 'sort_bin': {
        const bottleY = f4 < 2 ? 17 : 21;
        return (
          <g>
            <rect x="30" y="23" width="10" height="14" fill="#F4D35E" stroke="#1E3124" strokeWidth="1" />
            <rect x="29" y="21" width="12" height="3" fill="#3A7D54" stroke="#1E3124" strokeWidth="1" />
            <rect x="33" y="27" width="4" height="4" fill="#FAFDF8" />
            <rect x="33" y={bottleY} width="3" height="5" fill="#7DD3FC" stroke="#1E3124" strokeWidth="0.9" />
            {isOdd && <rect x="34" y="13" width="3" height="3" fill="#4ADE80" />}
          </g>
        );
      }

      case 'cloth_tote': {
        return (
          <g>
            <rect x="24" y={22 + bobY} width="10" height="9" fill="#D4A359" stroke="#1E3124" strokeWidth="1" />
            <rect x="26" y={20 + bobY} width="6" height="2" fill="#8C5A2B" />
            <rect x="25" y={18 + bobY} width="4" height="4" fill="#4ADE80" stroke="#1E3124" strokeWidth="0.8" />
            <rect x="29" y={19 + bobY} width="4" height="3" fill="#22C55E" stroke="#1E3124" strokeWidth="0.8" />
          </g>
        );
      }

      case 'water_plant': {
        const dropY = isOdd ? 27 : 24;
        return (
          <g>
            <rect x="23" y="20" width="8" height="6" fill="#38BDF8" stroke="#1E3124" strokeWidth="1" />
            <rect x="31" y="21" width="3" height="2" fill="#0284C7" />
            <rect x="34" y={dropY} width="2" height="2" fill="#7DD3FC" />
            <rect x="37" y={dropY + 2} width="2" height="2" fill="#7DD3FC" />
            <rect x="35" y="31" width="2" height="6" fill="#22C55E" />
            <rect x="33" y="33" width="2" height="2" fill="#4ADE80" />
            <rect x="34" y="28" width="4" height="4" fill="#FACC15" stroke="#1E3124" strokeWidth="0.8" />
            <rect x="35" y="29" width="2" height="2" fill="#78350F" />
          </g>
        );
      }

      case 'pickup_litter': {
        const grabY = isOdd ? 29 : 25;
        return (
          <g>
            <rect x="23" y="25" width="7" height="10" fill="#3A7D54" stroke="#1E3124" strokeWidth="1" />
            <line x1="28" y1="22" x2="38" y2={grabY + 3} stroke="#1E3124" strokeWidth="2" />
            <rect x="36" y={grabY} width="4" height="4" fill="#7DD3FC" stroke="#1E3124" strokeWidth="0.8" />
            {isOdd && <rect x="37" y="18" width="3" height="3" fill="#4ADE80" />}
          </g>
        );
      }

      case 'refill_tumbler': {
        return (
          <g>
            <rect x="31" y="20" width="9" height="11" fill="#BAE6FD" stroke="#1E3124" strokeWidth="1" />
            <rect x="31" y="31" width="9" height="6" fill="#FAFDF8" stroke="#1E3124" strokeWidth="1" />
            <rect x="24" y={23 + bobY} width="5" height="7" fill="#34D399" stroke="#1E3124" strokeWidth="1" />
            <rect x="24" y={22 + bobY} width="5" height="2" fill="#1E3124" />
            {isOdd && <rect x="29" y="26" width="2" height="2" fill="#38BDF8" />}
          </g>
        );
      }

      case 'plant_sapling': {
        return (
          <g>
            <rect x="30" y="33" width="11" height="4" fill="#78350F" stroke="#1E3124" strokeWidth="1" />
            <rect x="35" y={isOdd ? 25 : 26} width="2" height="8" fill="#22C55E" />
            <rect x="31" y={isOdd ? 23 : 24} width="4" height="3" fill="#4ADE80" stroke="#1E3124" strokeWidth="0.8" />
            <rect x="37" y={isOdd ? 23 : 24} width="4" height="3" fill="#86EFAC" stroke="#1E3124" strokeWidth="0.8" />
            <rect x="24" y={25 + bobY} width="5" height="2" fill="#CBD5E1" stroke="#1E3124" strokeWidth="0.8" />
          </g>
        );
      }
    }
  };

  return (
    <svg
      viewBox="0 0 46 42"
      shapeRendering="crispEdges"
      className={`pixelated overflow-visible select-none ${className}`}
      aria-hidden="true"
    >
      <g transform={flipTransform} style={{ transformOrigin: '23px 21px' }}>
        {/* Ground contact shadow tightly under character */}
        <ellipse cx="18" cy="38" rx="9" ry="2.2" fill="rgba(20, 35, 24, 0.34)" />

        {/* Tight target-lock brackets hugging the actual character model (x=10..26, y=5..39) */}
        {isScoped && state === 'active' && (
          <g stroke="#F4D35E" strokeWidth="1.5" fill="none">
            <path d="M10 10 V5 H15" />
            <path d="M21 5 H26 V10" />
            <path d="M10 34 V39 H15" />
            <path d="M21 39 H26 V34" />
          </g>
        )}

        {/* Character Body (x=12..24, y=6..38) */}
        <g transform={`translate(0, ${bobY})`}>
          {/* Base Head / Face (hijab draws its own framed face inside renderHeadwear) */}
          {headStyle !== 'hijab' && (
            <rect x="13" y="11" width="10" height="8" fill={skinColors.face} stroke="#1E3124" strokeWidth="1" />
          )}

          {/* Diverse Hair / Headwear */}
          {renderHeadwear()}

          {/* Eyes (natural everyday look for all active NPCs!) */}
          <rect x="16" y="14" width="2" height="2" fill="#1E3124" />
          <rect x="20" y="14" width="2" height="2" fill="#1E3124" />

          {/* Eyeglasses for glasses_part style */}
          {headStyle === 'glasses_part' && (
            <g fill="none" stroke="#1E3124" strokeWidth="0.9">
              <rect x="15" y="13.5" width="3.5" height="3" />
              <rect x="19.5" y="13.5" width="3.5" height="3" />
              <line x1="18.5" y1="15" x2="19.5" y2="15" />
            </g>
          )}

          {/* Expression — neutral/natural while active; reacts after being tagged */}
          {isSurrendered ? (
            <>
              <rect x="14" y="16" width="2" height="1" fill="#F87171" />
              <rect x="18" y="17" width="3" height="1" fill="#1E3124" />
              <rect x="11" y="12" width="2" height="3" fill="#7DD3FC" />
            </>
          ) : isStartled ? (
            <rect x="18" y="16" width="2" height="2" fill="#1E3124" />
          ) : (
            <>
              <rect x="14" y="16" width="1.5" height="1" fill={skinColors.blush} />
              <rect x="17" y="17" width="3" height="1" fill="#1E3124" />
            </>
          )}

          {/* Torso / Everyday Shirt */}
          <rect x="12" y="19" width="12" height="11" fill={colors.main} stroke="#1E3124" strokeWidth="1" />
          <rect x="12" y="25" width="12" height="5" fill={colors.shadow} />
          {hasStripe && (
            <rect x="13" y="22" width="10" height="2" fill={colors.accent} />
          )}

          {/* Arms */}
          {isSurrendered ? (
            <>
              <rect x="9" y="11" width="3" height="9" fill={colors.main} stroke="#1E3124" strokeWidth="1" />
              <rect x="9" y="9" width="3" height="3" fill={skinColors.face} stroke="#1E3124" strokeWidth="1" />
              <rect x="24" y="11" width="3" height="9" fill={colors.main} stroke="#1E3124" strokeWidth="1" />
              <rect x="24" y="9" width="3" height="3" fill={skinColors.face} stroke="#1E3124" strokeWidth="1" />
            </>
          ) : (
            <>
              <rect x="9" y="20" width="3" height="7" fill={colors.shadow} stroke="#1E3124" strokeWidth="1" />
              <rect
                x="23"
                y={isOdd ? 19 : 21}
                width="4"
                height="4"
                fill={skinColors.face}
                stroke="#1E3124"
                strokeWidth="1"
              />
            </>
          )}

          {/* Legs & Boots */}
          <rect x="13" y="30" width="4" height="7" fill="#334155" stroke="#1E3124" strokeWidth="1" />
          <rect x="19" y="30" width="4" height="7" fill="#334155" stroke="#1E3124" strokeWidth="1" />
          <rect x="12" y="35" width="5" height="3" fill="#47362A" stroke="#1E3124" strokeWidth="1" />
          <rect x="19" y="35" width="5" height="3" fill="#47362A" stroke="#1E3124" strokeWidth="1" />
        </g>

        {/* Action Prop & Live Animation */}
        {renderActionProp()}
      </g>
    </svg>
  );
}
