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
 * Botanical Blossom Component
 * Smoothly blooms and unfurls layered petals even more when the user hovers over the card!
 */
const Blossom = ({ cx, cy, r = 10, color = 'rose' }) => {
  const p = BLOSSOM_PALETTES[color] || BLOSSOM_PALETTES.rose;

  return (
    <g
      transform={`translate(${cx}, ${cy})`}
      style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
      className='transition-transform duration-500 ease-out origin-center group-hover/botanical:scale-135 group-hover/botanical:rotate-12'
    >
      {/* Soft warm pollen glow that blooms open on hover */}
      <circle
        cx='0'
        cy='0'
        r={r * 1.2}
        fill={p.center}
        style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
        className='opacity-0 transition-all duration-500 ease-out group-hover/botanical:opacity-30 group-hover/botanical:scale-125'
      />

      {/* Layer 1: Outer 5 Petals (Expand & spread outward on hover) */}
      <g
        style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
        className='transition-transform duration-500 ease-out origin-center group-hover/botanical:scale-115'
      >
        {[0, 72, 144, 216, 288].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const px = Math.cos(rad) * (r * 0.6);
          const py = Math.sin(rad) * (r * 0.6);
          return (
            <circle
              key={`outer-${i}`}
              cx={px}
              cy={py}
              r={r * 0.48}
              fill={p.petalLight}
              stroke={p.petal}
              strokeWidth='0.6'
            />
          );
        })}
      </g>

      {/* Layer 2: Inner Petals (Unfurl with rotation on bloom) */}
      <g
        style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
        className='transition-transform duration-500 ease-out origin-center group-hover/botanical:scale-120 group-hover/botanical:rotate-15'
      >
        {[36, 108, 180, 252, 324].map((angle, i) => {
          const rad = (angle * Math.PI) / 180;
          const px = Math.cos(rad) * (r * 0.38);
          const py = Math.sin(rad) * (r * 0.38);
          return (
            <circle
              key={`inner-${i}`}
              cx={px}
              cy={py}
              r={r * 0.35}
              fill={p.petal}
              stroke={p.petalLight}
              strokeWidth='0.4'
              opacity='0.9'
            />
          );
        })}
      </g>

      {/* Center Golden Stamen & Seed Core */}
      <circle
        cx='0'
        cy='0'
        r={r * 0.28}
        fill={p.center}
        style={{ transformOrigin: 'center', transformBox: 'fill-box' }}
        className='transition-transform duration-500 ease-out group-hover/botanical:scale-115'
      />
      <circle cx='0' cy='0' r={r * 0.12} fill={p.stamen} />
      <circle cx={-r * 0.08} cy={-r * 0.08} r={r * 0.05} fill='#FFF' opacity='0.85' />
    </g>
  );
};

// High-performance static Leaf (with subtle organic unfurl on hover)
const Leaf = ({ x, y, angle = 0, scale = 1, swayDir = 1 }) => (
  <g
    transform={`translate(${x}, ${y}) rotate(${angle}) scale(${scale})`}
    style={{ transformOrigin: '0 0', transformBox: 'fill-box' }}
    className='transition-transform duration-500 ease-out'
  >
    <path
      d='M 0 0 C 6 -8, 16 -10, 24 0 C 16 8, 6 6, 0 0 Z'
      fill={LEAF_DARK}
      stroke={LEAF_LIGHT}
      strokeWidth='0.6'
      style={{ transformOrigin: '0 0', transformBox: 'fill-box' }}
      className={`transition-transform duration-500 ease-out group-hover/botanical:scale-110 ${
        swayDir > 0 ? 'group-hover/botanical:rotate-3' : 'group-hover/botanical:-rotate-3'
      }`}
    />
  </g>
);

const BotanicalWrapper = ({
  children,
  variant = 'card-embrace', // 'card-embrace' | 'vine-climb' | 'header-sprout' | 'corner-bloom' | 'subtle-ivy'
  density = 'medium',       // 'low' | 'medium' | 'lush'
  blossomColor = 'rose',    // 'rose' | 'lavender' | 'coral' | 'golden' | 'jasmine'
  className = '',
}) => {
  return (
    <div className={`relative group/botanical ${className}`}>
      {/* Main Wrapped UI Content */}
      <div className='relative z-20'>{children}</div>

      {/* VARIANT 1: CARD EMBRACE (Climbing Corner Vines on Bottom-Left & Top-Right) */}
      {variant === 'card-embrace' && (
        <>
          {/* Bottom-Left Vine & Blossom */}
          <div className='absolute -bottom-2 -left-2 pointer-events-none select-none z-30 overflow-visible'>
            <svg width='90' height='120' viewBox='0 0 90 120' fill='none' className='overflow-visible'>
              <path
                d='M 4 116 C 0 85, 8 55, 18 30 S 14 10, 10 0'
                stroke={STEM_COLOR}
                strokeWidth='2'
                strokeLinecap='round'
              />
              <path
                d='M 4 116 C 0 85, 8 55, 18 30 S 14 10, 10 0'
                stroke={STEM_LIGHT}
                strokeWidth='0.8'
                strokeLinecap='round'
              />
              <Leaf x={2} y={90} angle={-35} scale={0.7} swayDir={-1} />
              <Leaf x={12} y={55} angle={30} scale={0.75} swayDir={1} />
              <Leaf x={16} y={25} angle={-25} scale={0.65} swayDir={-1} />
              <Blossom cx={6} cy={112} r={11} color={blossomColor} />
              {/* Little Bud at apex */}
              <circle
                cx={10}
                cy={2}
                r={3}
                fill={LEAF_LIGHT}
                style={{ transformOrigin: '10px 2px', transformBox: 'fill-box' }}
                className='transition-transform duration-500 ease-out group-hover/botanical:scale-125'
              />
            </svg>
          </div>

          {/* Top-Right Blossoming Sprig */}
          <div className='absolute -top-2 -right-2 pointer-events-none select-none z-30 overflow-visible'>
            <svg width='110' height='90' viewBox='0 0 110 90' fill='none' className='overflow-visible'>
              <path
                d='M 106 4 C 80 10, 55 24, 35 48 S 10 65, 0 70'
                stroke={STEM_COLOR}
                strokeWidth='1.8'
                strokeLinecap='round'
              />
              <path
                d='M 106 4 C 80 10, 55 24, 35 48 S 10 65, 0 70'
                stroke={STEM_LIGHT}
                strokeWidth='0.8'
                strokeLinecap='round'
              />
              <Leaf x={85} y={10} angle={45} scale={0.75} swayDir={1} />
              <Leaf x={50} y={32} angle={-135} scale={0.8} swayDir={-1} />
              <Leaf x={20} y={58} angle={-150} scale={0.65} swayDir={1} />
              {density === 'lush' && (
                <Leaf x={35} y={48} angle={-140} scale={0.6} swayDir={-1} />
              )}
              <Blossom cx={104} cy={6} r={12} color={blossomColor} />
              <Blossom cx={40} cy={42} r={7.5} color='jasmine' />
            </svg>
          </div>
        </>
      )}

      {/* VARIANT 2: VINE CLIMB (Climbing Vertical Left Vine) */}
      {variant === 'vine-climb' && (
        <div className='absolute top-2 -left-2 bottom-2 pointer-events-none select-none z-30 overflow-visible'>
          <svg width='40' height='100%' viewBox='0 0 40 200' preserveAspectRatio='none' fill='none' className='overflow-visible'>
            <path
              d='M 6 195 Q 16 145, 8 95 T 14 5'
              stroke={STEM_COLOR}
              strokeWidth='1.8'
              strokeLinecap='round'
            />
            <Leaf x={10} y={160} angle={-30} scale={0.7} swayDir={-1} />
            <Leaf x={8} y={110} angle={35} scale={0.75} swayDir={1} />
            <Leaf x={12} y={50} angle={-35} scale={0.65} swayDir={-1} />
            <Blossom cx={8} cy={140} r={9} color={blossomColor} />
            <Blossom cx={10} cy={45} r={8.5} color={blossomColor} />
          </svg>
        </div>
      )}

      {/* VARIANT 3: HEADER SPROUT (Horizontal Arching Sprig) */}
      {variant === 'header-sprout' && (
        <div className='absolute -top-3 left-6 pointer-events-none select-none z-30 overflow-visible'>
          <svg width='90' height='30' viewBox='0 0 90 30' fill='none' className='overflow-visible'>
            <path
              d='M 0 20 C 25 8, 55 6, 85 18'
              stroke={STEM_COLOR}
              strokeWidth='1.6'
              strokeLinecap='round'
            />
            <Leaf x={25} y={12} angle={-35} scale={0.65} swayDir={-1} />
            <Leaf x={55} y={10} angle={25} scale={0.65} swayDir={1} />
            <Blossom cx={10} cy={18} r={8.5} color={blossomColor} />
            <Blossom cx={75} cy={16} r={7.5} color='jasmine' />
          </svg>
        </div>
      )}

      {/* VARIANT 4: CORNER BLOOM (Top-Right Subtle Corner) */}
      {variant === 'corner-bloom' && (
        <div className='absolute -top-2 -right-2 pointer-events-none select-none z-30 overflow-visible'>
          <svg width='60' height='60' viewBox='0 0 60 60' fill='none' className='overflow-visible'>
            <path
              d='M 56 6 C 40 10, 25 22, 16 42'
              stroke={STEM_COLOR}
              strokeWidth='1.6'
              strokeLinecap='round'
            />
            <Leaf x={42} y={12} angle={45} scale={0.65} swayDir={1} />
            <Leaf x={22} y={32} angle={-130} scale={0.65} swayDir={-1} />
            <Blossom cx={54} cy={6} r={10} color={blossomColor} />
          </svg>
        </div>
      )}

      {/* VARIANT 5: SUBTLE IVY (Understated Left Sprig) */}
      {variant === 'subtle-ivy' && (
        <div className='absolute top-3 -left-2 pointer-events-none select-none z-30 overflow-visible'>
          <svg width='36' height='90' viewBox='0 0 36 90' fill='none' className='overflow-visible'>
            <path
              d='M 4 85 C 10 60, 2 35, 8 5'
              stroke={STEM_COLOR}
              strokeWidth='1.5'
              strokeLinecap='round'
            />
            <Leaf x={6} y={65} angle={-35} scale={0.6} swayDir={-1} />
            <Leaf x={4} y={38} angle={30} scale={0.6} swayDir={1} />
            <Blossom cx={6} cy={16} r={8.5} color={blossomColor} />
          </svg>
        </div>
      )}
    </div>
  );
};

export default BotanicalWrapper;
