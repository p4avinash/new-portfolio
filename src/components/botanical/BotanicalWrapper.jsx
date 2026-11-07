/* eslint-disable react/prop-types */

// Color palettes for botanical flowers
const BLOSSOM_PALETTES = {
  rose: {
    petal: '#E8838B',
    petalLight: '#F7CCD0',
    center: '#F3D17A',
    stamen: '#D99839',
  },
  lavender: {
    petal: '#9B88B4',
    petalLight: '#D4C5E2',
    center: '#F7E7A6',
    stamen: '#C49747',
  },
  coral: {
    petal: '#E77459',
    petalLight: '#F8B5A5',
    center: '#FBE89B',
    stamen: '#D98938',
  },
  golden: {
    petal: '#E8B86D',
    petalLight: '#FBE1A6',
    center: '#E77459',
    stamen: '#8B4513',
  },
  jasmine: {
    petal: '#FEFCF8',
    petalLight: '#FFFFFF',
    center: '#E8B86D',
    stamen: '#C49747',
  },
};

const STEM_COLOR = '#3A6B4F';
const STEM_LIGHT = '#528567';
const LEAF_DARK = '#2D563E';
const LEAF_LIGHT = '#4E8362';

/**
 * Main Botanical Blossom Component for the rest-state design
 * Rooted to stem tip at (cx, cy) with receptacle sepals.
 */
const Blossom = ({ cx, cy, r = 10, color = 'rose' }) => {
  const p = BLOSSOM_PALETTES[color] || BLOSSOM_PALETTES.rose;

  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {/* Botanical Receptacle / Sepal Base */}
      <path
        d='M -3 3 C -2 6, 2 6, 3 3 C 2 0, -2 0, -3 3 Z'
        fill='#2D563E'
        stroke='#3A6B4F'
        strokeWidth='0.6'
      />

      {/* Flower Head */}
      <g>
        {/* Layer 1: Outer Petals */}
        <g>
          {[0, 72, 144, 216, 288].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const px = Math.cos(rad) * (r * 0.58);
            const py = Math.sin(rad) * (r * 0.58);
            return (
              <circle
                key={`outer-${i}`}
                cx={px}
                cy={py}
                r={r * 0.46}
                fill={p.petalLight}
                stroke={p.petal}
                strokeWidth='0.6'
              />
            );
          })}
        </g>

        {/* Layer 2: Inner Petals */}
        <g>
          {[36, 108, 180, 252, 324].map((angle, i) => {
            const rad = (angle * Math.PI) / 180;
            const px = Math.cos(rad) * (r * 0.36);
            const py = Math.sin(rad) * (r * 0.36);
            return (
              <circle
                key={`inner-${i}`}
                cx={px}
                cy={py}
                r={r * 0.34}
                fill={p.petal}
                stroke={p.petalLight}
                strokeWidth='0.4'
                opacity='0.9'
              />
            );
          })}
        </g>

        {/* Center Golden Core */}
        <circle cx='0' cy='0' r={r * 0.28} fill={p.center} />
        <circle cx='0' cy='0' r={r * 0.12} fill={p.stamen} />
        <circle cx={-r * 0.08} cy={-r * 0.08} r={r * 0.05} fill='#FFF' opacity='0.85' />
      </g>
    </g>
  );
};

/**
 * Border Wildflower Component
 * Blooms along the tangled border vines when hovered or selected!
 */
const BorderFlower = ({ color = 'rose', r = 6.5, leafAngle = 0, delay = 0 }) => {
  const p = BLOSSOM_PALETTES[color] || BLOSSOM_PALETTES.rose;

  return (
    <div
      style={{ transitionDelay: `${delay}ms` }}
      className='opacity-0 scale-0 group-hover/botanical:opacity-100 group-hover/botanical:scale-100 group-focus-within/botanical:opacity-100 group-focus-within/botanical:scale-100 transition-all duration-400 ease-out origin-center pointer-events-none select-none'
    >
      <svg width='28' height='28' viewBox='-14 -14 28 28' className='overflow-visible'>
        {/* Leaf behind flower */}
        <path
          d={`M 0 0 C 4 -8, 12 -8, 14 0 C 12 8, 4 8, 0 0 Z`}
          fill={LEAF_DARK}
          stroke={LEAF_LIGHT}
          strokeWidth='0.5'
          transform={`rotate(${leafAngle})`}
        />
        {/* 5 Petals */}
        {[0, 72, 144, 216, 288].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const px = Math.cos(rad) * (r * 0.58);
          const py = Math.sin(rad) * (r * 0.58);
          return (
            <circle
              key={i}
              cx={px}
              cy={py}
              r={r * 0.44}
              fill={p.petalLight}
              stroke={p.petal}
              strokeWidth='0.5'
            />
          );
        })}
        {/* Center Golden Core */}
        <circle cx='0' cy='0' r={r * 0.28} fill={p.center} />
        <circle cx='0' cy='0' r={r * 0.12} fill={p.stamen} />
      </svg>
    </div>
  );
};

/**
 * Border Leaf Component
 * Sprouts along the tangled border vines when hovered or selected!
 */
const BorderLeaf = ({ angle = 0, scale = 1, delay = 0 }) => (
  <div
    style={{ transitionDelay: `${delay}ms` }}
    className='opacity-0 scale-0 group-hover/botanical:opacity-100 group-hover/botanical:scale-100 group-focus-within/botanical:opacity-100 group-focus-within/botanical:scale-100 transition-all duration-400 ease-out pointer-events-none select-none'
  >
    <svg
      width='18'
      height='12'
      viewBox='-9 -6 18 12'
      className='overflow-visible'
      style={{ transform: `rotate(${angle}deg) scale(${scale})` }}
    >
      <path
        d='M -8 0 C -4 -5, 4 -5, 8 0 C 4 5, -4 5, -8 0 Z'
        fill={LEAF_DARK}
        stroke={LEAF_LIGHT}
        strokeWidth='0.6'
      />
      <line x1='-7' y1='0' x2='6' y2='0' stroke='#7AA88B' strokeWidth='0.4' />
    </svg>
  </div>
);

// Leaf for corner rest-state decorations
const Leaf = ({ x, y, angle = 0, scale = 1 }) => (
  <g transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}>
    <path
      d='M 0 0 C 6 -8, 16 -10, 24 0 C 16 8, 6 6, 0 0 Z'
      fill={LEAF_DARK}
      stroke={LEAF_LIGHT}
      strokeWidth='0.6'
    />
  </g>
);

const BotanicalWrapper = ({
  children,
  variant = 'card-embrace', // 'card-embrace' | 'vine-climb' | 'header-sprout' | 'corner-bloom' | 'subtle-ivy'
  density = 'medium',       // 'low' | 'medium' | 'lush'
  blossomColor = 'rose',    // 'rose' | 'lavender' | 'coral' | 'golden' | 'jasmine'
  wrapBorder = true,        // Tangled animated vine border with leaves & flowers on hover
  className = '',
}) => {
  const showBorder = wrapBorder && variant !== 'header-sprout';

  return (
    <div className={`relative group/botanical ${className}`}>
      {/* =========================================================================
          THE CARD BODY (z-20)
          Fills full height to ensure all cards in a grid row align perfectly.
         ========================================================================= */}
      <div className='relative z-20 h-full flex flex-col'>{children}</div>

      {/* =========================================================================
          STATE 1: REST STATE DESIGN (Visible when NOT hovered/selected)
          Smoothly fades out and disappears when hovered or focused, preventing clutter!
         ========================================================================= */}
      <div className='absolute inset-0 pointer-events-none select-none z-30 overflow-visible transition-all duration-300 ease-out opacity-100 scale-100 group-hover/botanical:opacity-0 group-hover/botanical:scale-95 group-hover/botanical:pointer-events-none group-focus-within/botanical:opacity-0 group-focus-within/botanical:scale-95'>
        {/* VARIANT 1: CARD EMBRACE (Subtle corner floral touch) */}
        {variant === 'card-embrace' && (
          <>
            {/* Bottom-Left Corner Vine & Anchor Blossom */}
            <div className='absolute -bottom-2 -left-2 pointer-events-none select-none overflow-visible'>
              <svg width='100' height='130' viewBox='0 0 100 130' fill='none' className='overflow-visible'>
                <path
                  d='M 4 126 C 0 95, 8 65, 18 35 S 14 10, 10 0'
                  stroke={STEM_COLOR}
                  strokeWidth='2'
                  strokeLinecap='round'
                />
                <path
                  d='M 4 126 C 0 95, 8 65, 18 35 S 14 10, 10 0'
                  stroke={STEM_LIGHT}
                  strokeWidth='0.8'
                  strokeLinecap='round'
                />
                <Leaf x={2} y={98} angle={-35} scale={0.7} />
                <Leaf x={12} y={60} angle={30} scale={0.75} />
                <Leaf x={16} y={28} angle={-25} scale={0.65} />
                <Blossom cx={4} cy={126} r={11} color={blossomColor} />
                <circle cx='10' cy='0' r='3.2' fill={LEAF_LIGHT} stroke={STEM_COLOR} strokeWidth='0.5' />
              </svg>
            </div>

            {/* Top-Right Corner Sprig & Blossom */}
            <div className='absolute -top-2 -right-2 pointer-events-none select-none overflow-visible'>
              <svg width='120' height='100' viewBox='0 0 120 100' fill='none' className='overflow-visible'>
                <path
                  d='M 116 4 C 88 10, 60 26, 38 52 S 10 70, 0 76'
                  stroke={STEM_COLOR}
                  strokeWidth='1.8'
                  strokeLinecap='round'
                />
                <path
                  d='M 116 4 C 88 10, 60 26, 38 52 S 10 70, 0 76'
                  stroke={STEM_LIGHT}
                  strokeWidth='0.8'
                  strokeLinecap='round'
                />
                <Leaf x={92} y={12} angle={45} scale={0.75} />
                <Leaf x={55} y={36} angle={-135} scale={0.8} />
                <Leaf x={22} y={64} angle={-150} scale={0.65} />
                {density === 'lush' && (
                  <Leaf x={38} y={54} angle={-140} scale={0.6} />
                )}
                <Blossom cx={116} cy={4} r={11.5} color={blossomColor} />
                <Blossom cx={38} cy={52} r={7.5} color='jasmine' />
              </svg>
            </div>
          </>
        )}

        {/* VARIANT 2: VINE CLIMB (Fixed cluster, zero distortion) */}
        {variant === 'vine-climb' && (
          <>
            <div className='absolute -top-2 -left-2 pointer-events-none select-none overflow-visible'>
              <svg width='60' height='120' viewBox='0 0 60 120' fill='none' className='overflow-visible'>
                <path d='M 6 120 C 14 85, 4 45, 16 5' stroke={STEM_COLOR} strokeWidth='2' strokeLinecap='round' />
                <Leaf x={10} y={85} angle={35} scale={0.7} />
                <Leaf x={14} y={35} angle={-35} scale={0.65} />
                <Blossom cx={16} cy={5} r={8.5} color={blossomColor} />
              </svg>
            </div>
            <div className='absolute -bottom-2 -left-2 pointer-events-none select-none overflow-visible'>
              <svg width='60' height='120' viewBox='0 0 60 120' fill='none' className='overflow-visible'>
                <path d='M 12 0 C 4 35, 16 75, 8 115' stroke={STEM_COLOR} strokeWidth='2' strokeLinecap='round' />
                <Leaf x={10} y={40} angle={-30} scale={0.7} />
                <Leaf x={12} y={85} angle={35} scale={0.7} />
                <Blossom cx={8} cy={115} r={9} color={blossomColor} />
              </svg>
            </div>
          </>
        )}

        {/* VARIANT 3: HEADER SPROUT */}
        {variant === 'header-sprout' && (
          <div className='absolute -top-3 left-6 pointer-events-none select-none overflow-visible'>
            <svg width='90' height='30' viewBox='0 0 90 30' fill='none' className='overflow-visible'>
              <path
                d='M 0 20 C 25 8, 55 6, 85 18'
                stroke={STEM_COLOR}
                strokeWidth='1.6'
                strokeLinecap='round'
              />
              <Leaf x={25} y={12} angle={-35} scale={0.65} />
              <Leaf x={55} y={10} angle={25} scale={0.65} />
              <Blossom cx={0} cy={20} r={8.5} color={blossomColor} />
              <Blossom cx={85} cy={18} r={7.5} color='jasmine' />
            </svg>
          </div>
        )}

        {/* VARIANT 4: CORNER BLOOM (Top-Right Subtle Corner) */}
        {variant === 'corner-bloom' && (
          <div className='absolute -top-2 -right-2 pointer-events-none select-none overflow-visible'>
            <svg width='75' height='75' viewBox='0 0 75 75' fill='none' className='overflow-visible'>
              <path
                d='M 70 6 C 50 10, 32 24, 20 46'
                stroke={STEM_COLOR}
                strokeWidth='1.8'
                strokeLinecap='round'
              />
              <Leaf x={52} y={12} angle={45} scale={0.7} />
              <Leaf x={28} y={35} angle={-130} scale={0.7} />
              <Blossom cx={70} cy={6} r={10} color={blossomColor} />
            </svg>
          </div>
        )}

        {/* VARIANT 5: SUBTLE IVY (Understated Left Sprig) */}
        {variant === 'subtle-ivy' && (
          <div className='absolute top-3 -left-2 pointer-events-none select-none overflow-visible'>
            <svg width='45' height='100' viewBox='0 0 45 100' fill='none' className='overflow-visible'>
              <path
                d='M 4 90 C 12 65, 2 35, 8 5'
                stroke={STEM_COLOR}
                strokeWidth='1.8'
                strokeLinecap='round'
              />
              <Leaf x={6} y={68} angle={-35} scale={0.65} />
              <Leaf x={4} y={40} angle={30} scale={0.65} />
              <Blossom cx={8} cy={5} r={8.5} color={blossomColor} />
            </svg>
          </div>
        )}
      </div>

      {/* =========================================================================
          STATE 2: HOVER & SELECTION STATE (Visible ONLY when hovered or focused!)
          Replaces the rest-state design completely with:
          - Tangled wavy organic vines wrapping around the perimeter
          - Border leaves sprouting along the vines
          - Wildflowers blooming along the vines
          When unhovered, this smoothly fades out and the previous design returns!
         ========================================================================= */}
      {showBorder && (
        <div className='absolute inset-0 pointer-events-none select-none z-30 overflow-visible transition-opacity duration-300 ease-out opacity-0 group-hover/botanical:opacity-100 group-focus-within/botanical:opacity-100'>
          {/* Tangled Winding Vine SVG Paths (Curvy, organic perimeter wrap) */}
          <svg
            className='absolute inset-0 w-full h-full overflow-visible'
            viewBox='0 0 100 100'
            preserveAspectRatio='none'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
          >
            {/* Primary Tangled Vine: undulating organic curve around perimeter */}
            <path
              d='
                M 4 0.8
                C 16 -0.8, 30 1.6, 46 -0.6 S 72 1.4, 86 -0.6 S 95 0.3, 99.2 4
                C 100.8 16, 98.4 30, 100.6 46 S 98.6 72, 100.5 86 S 99.7 95, 96 99.2
                C 84 100.8, 70 98.4, 54 100.6 S 28 98.6, 14 100.5 S 5 99.7, 0.8 96
                C -0.8 84, 1.6 70, -0.6 54 S 1.4 28, -0.5 14 S 0.3 5, 4 0.8 Z
              '
              pathLength='100'
              stroke={STEM_COLOR}
              strokeWidth='1.8'
              vectorEffect='non-scaling-stroke'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='tangled-vine-primary'
            />

            {/* Secondary Tangled Vine: weaves in opposite phase, crisscrossing the primary vine */}
            <path
              d='
                M 0.8 5
                C 1.6 18, -0.6 34, 1.4 50 S -0.5 76, 1.2 90 S 0.3 96, 5 99.2
                C 18 98.4, 34 100.8, 50 98.6 S 76 100.5, 90 98.8 S 96 99.7, 99.2 95
                C 98.4 82, 100.8 66, 98.6 50 S 100.5 24, 98.8 10 S 99.7 4, 95 0.8
                C 82 1.6, 66 -0.6, 50 1.4 S 24 -0.5, 10 1.2 S 4 0.3, 0.8 5 Z
              '
              pathLength='100'
              stroke={STEM_LIGHT}
              strokeWidth='1.1'
              vectorEffect='non-scaling-stroke'
              strokeLinecap='round'
              strokeLinejoin='round'
              className='tangled-vine-secondary'
            />
          </svg>

          {/* Leaves Sprouting Along the Tangled Border Vines */}
          {/* Top Border Leaves */}
          <div className='absolute -top-1.5 left-[22%] -translate-x-1/2'>
            <BorderLeaf angle={-30} scale={0.9} delay={100} />
          </div>
          <div className='absolute -top-1 left-[48%] -translate-x-1/2'>
            <BorderLeaf angle={25} scale={0.85} delay={160} />
          </div>

          {/* Right Border Leaves */}
          <div className='absolute top-[32%] -right-1.5 -translate-y-1/2'>
            <BorderLeaf angle={55} scale={0.85} delay={200} />
          </div>
          <div className='absolute top-[72%] -right-1 -translate-y-1/2'>
            <BorderLeaf angle={-40} scale={0.9} delay={260} />
          </div>

          {/* Bottom Border Leaves */}
          <div className='absolute -bottom-1 left-[38%] -translate-x-1/2'>
            <BorderLeaf angle={-140} scale={0.85} delay={220} />
          </div>
          <div className='absolute -bottom-1.5 left-[78%] -translate-x-1/2'>
            <BorderLeaf angle={135} scale={0.9} delay={300} />
          </div>

          {/* Left Border Leaves */}
          <div className='absolute top-[28%] -left-1 -translate-y-1/2'>
            <BorderLeaf angle={-65} scale={0.85} delay={140} />
          </div>
          <div className='absolute top-[68%] -left-1.5 -translate-y-1/2'>
            <BorderLeaf angle={45} scale={0.9} delay={240} />
          </div>

          {/* Wildflowers Blooming Along the Tangled Border Vines */}
          {/* Top Border Wildflower (~35% across top edge) */}
          <div className='absolute -top-2 left-[35%] -translate-x-1/2'>
            <BorderFlower color={blossomColor} r={6.5} leafAngle={-20} delay={80} />
          </div>

          {/* Right Border Wildflower (~52% down right edge) */}
          <div className='absolute top-[52%] -right-2 -translate-y-1/2'>
            <BorderFlower color='jasmine' r={6} leafAngle={65} delay={180} />
          </div>

          {/* Bottom Border Wildflower (~60% across bottom edge) */}
          <div className='absolute -bottom-2 left-[60%] -translate-x-1/2'>
            <BorderFlower color={blossomColor} r={6.5} leafAngle={145} delay={280} />
          </div>

          {/* Left Border Wildflower (~46% down left edge) */}
          <div className='absolute top-[46%] -left-2 -translate-y-1/2'>
            <BorderFlower color='jasmine' r={6} leafAngle={-110} delay={140} />
          </div>
        </div>
      )}
    </div>
  );
};

export default BotanicalWrapper;
