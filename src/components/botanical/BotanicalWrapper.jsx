/* eslint-disable react/prop-types */
import {
  ZenSakura,
  ZenDaisy,
  ZenBud,
  ZenLeaf,
  ZenTendril,
} from './ZenflowBotanical';
import { ZEN_GREENS } from './zenflowTheme';

/**
 * Zenflow-Style Border Wildflower Component
 * Blooms along the tangled border vines when hovered or selected!
 */
const BorderFlower = ({ color = 'rose', type = 'sakura', scale = 0.52, leafAngle = 0, delay = 0 }) => (
  <div
    style={{ transitionDelay: `${delay}ms` }}
    className='opacity-0 scale-0 group-hover/botanical:opacity-100 group-hover/botanical:scale-100 group-focus-within/botanical:opacity-100 group-focus-within/botanical:scale-100 transition-all duration-300 ease-out origin-center pointer-events-none select-none'
  >
    <svg width='32' height='32' viewBox='-16 -16 32 32' className='overflow-visible'>
      <ZenLeaf cx={0} cy={0} scale={0.7} rotate={leafAngle} />
      {type === 'daisy' ? (
        <ZenDaisy cx={0} cy={0} scale={scale} color={color} />
      ) : (
        <ZenSakura cx={0} cy={0} scale={scale} color={color} />
      )}
    </svg>
  </div>
);

/**
 * Zenflow-Style Border Leaf Component
 * Sprouts along the tangled border vines when hovered or selected!
 */
const BorderLeaf = ({ angle = 0, scale = 0.75, delay = 0 }) => (
  <div
    style={{ transitionDelay: `${delay}ms` }}
    className='opacity-0 scale-0 group-hover/botanical:opacity-100 group-hover/botanical:scale-100 group-focus-within/botanical:opacity-100 group-focus-within/botanical:scale-100 transition-all duration-300 ease-out pointer-events-none select-none'
  >
    <svg width='22' height='14' viewBox='-11 -7 22 14' className='overflow-visible'>
      <ZenLeaf cx={0} cy={0} scale={scale} rotate={angle} />
    </svg>
  </div>
);

/**
 * Zenflow-Style Coiled Vine Tendril Component
 */
const BorderTendril = ({ angle = 0, scale = 0.75, delay = 0 }) => (
  <div
    style={{ transitionDelay: `${delay}ms` }}
    className='opacity-0 scale-0 group-hover/botanical:opacity-100 group-hover/botanical:scale-100 group-focus-within/botanical:opacity-100 group-focus-within/botanical:scale-100 transition-all duration-300 ease-out pointer-events-none select-none'
  >
    <svg width='18' height='18' viewBox='-9 -9 18 18' className='overflow-visible'>
      <ZenTendril cx={0} cy={0} scale={scale} rotate={angle} />
    </svg>
  </div>
);

const BotanicalWrapper = ({
  children,
  variant = 'card-embrace', // 'card-embrace' | 'vine-climb' | 'header-sprout' | 'corner-bloom' | 'subtle-ivy'
  density = 'medium',       // 'low' | 'medium' | 'lush'
  blossomColor = 'rose',    // 'rose' | 'sakura' | 'lavender' | 'coral' | 'golden' | 'jasmine'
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
          Smoothly fades out and disappears when hovered or focused if showBorder is active.
         ========================================================================= */}
      {variant !== 'none' && (
        <div
          className={`absolute inset-0 pointer-events-none select-none z-30 overflow-visible transition-all duration-300 ease-out ${
            showBorder
              ? 'opacity-100 scale-100 group-hover/botanical:opacity-0 group-hover/botanical:scale-95 group-hover/botanical:pointer-events-none group-focus-within/botanical:opacity-0 group-focus-within/botanical:scale-95'
              : 'opacity-100'
          }`}
        >
        {/* VARIANT 1: CARD EMBRACE (Zenflow Botanical Sprig) */}
        {variant === 'card-embrace' && (
          <>
            {/* Bottom-Left Corner Climbing Branch & Blossom */}
            <div className='absolute -bottom-2.5 -left-2.5 pointer-events-none select-none overflow-visible'>
              <svg width='100' height='130' viewBox='0 0 100 130' fill='none' className='overflow-visible'>
                {/* Flowing stem */}
                <path
                  d='M 4 126 C 0 95, 8 65, 18 35 S 14 10, 10 0'
                  stroke={ZEN_GREENS.stemDark}
                  strokeWidth='2'
                  strokeLinecap='round'
                />
                <path
                  d='M 4 126 C 0 95, 8 65, 18 35 S 14 10, 10 0'
                  stroke={ZEN_GREENS.stemLight}
                  strokeWidth='0.8'
                  strokeLinecap='round'
                />
                {/* Coiled climbing tendril */}
                <ZenTendril cx={10} cy={10} scale={0.8} rotate={-30} />
                {/* Sculpted leaves */}
                <ZenLeaf cx={2} cy={96} rotate={-35} scale={0.65} />
                <ZenLeaf cx={12} cy={60} rotate={30} scale={0.7} />
                <ZenLeaf cx={16} cy={28} rotate={-25} scale={0.6} />
                {/* Anchored ZenSakura Blossom */}
                <ZenSakura cx={4} cy={126} scale={0.68} color={blossomColor} />
                {/* Tender budding tip */}
                <ZenBud cx={10} cy={0} scale={0.7} color={blossomColor} rotate={-15} />
              </svg>
            </div>

            {/* Top-Right Corner Branch, Blossom & Tendril */}
            <div className='absolute -top-2.5 -right-2.5 pointer-events-none select-none overflow-visible'>
              <svg width='120' height='100' viewBox='0 0 120 100' fill='none' className='overflow-visible'>
                <path
                  d='M 116 4 C 88 10, 60 26, 38 52 S 10 70, 0 76'
                  stroke={ZEN_GREENS.stemDark}
                  strokeWidth='1.8'
                  strokeLinecap='round'
                />
                <path
                  d='M 116 4 C 88 10, 60 26, 38 52 S 10 70, 0 76'
                  stroke={ZEN_GREENS.stemLight}
                  strokeWidth='0.8'
                  strokeLinecap='round'
                />
                {/* Tendril curl */}
                <ZenTendril cx={2} cy={76} scale={0.85} rotate={130} />
                {/* Sculpted leaves */}
                <ZenLeaf cx={92} cy={12} rotate={45} scale={0.7} />
                <ZenLeaf cx={55} cy={36} rotate={-135} scale={0.75} />
                <ZenLeaf cx={22} cy={64} rotate={-150} scale={0.6} />
                {density === 'lush' && (
                  <ZenLeaf cx={38} cy={54} rotate={-140} scale={0.55} />
                )}
                {/* Primary ZenSakura Blossom */}
                <ZenSakura cx={116} cy={4} scale={0.72} color={blossomColor} />
                {/* Secondary ZenDaisy Blossom */}
                <ZenDaisy cx={38} cy={52} scale={0.52} color='jasmine' />
              </svg>
            </div>
          </>
        )}

        {/* VARIANT 2: VINE CLIMB */}
        {variant === 'vine-climb' && (
          <>
            <div className='absolute -top-2 -left-2 pointer-events-none select-none overflow-visible'>
              <svg width='60' height='120' viewBox='0 0 60 120' fill='none' className='overflow-visible'>
                <path d='M 6 120 C 14 85, 4 45, 16 5' stroke={ZEN_GREENS.stemDark} strokeWidth='2' strokeLinecap='round' />
                <ZenLeaf cx={10} cy={85} rotate={35} scale={0.65} />
                <ZenLeaf cx={14} cy={35} rotate={-35} scale={0.6} />
                <ZenTendril cx={16} cy={8} scale={0.8} rotate={-45} />
                <ZenSakura cx={16} cy={5} scale={0.6} color={blossomColor} />
              </svg>
            </div>
            <div className='absolute -bottom-2 -left-2 pointer-events-none select-none overflow-visible'>
              <svg width='60' height='120' viewBox='0 0 60 120' fill='none' className='overflow-visible'>
                <path d='M 12 0 C 4 35, 16 75, 8 115' stroke={ZEN_GREENS.stemDark} strokeWidth='2' strokeLinecap='round' />
                <ZenLeaf cx={10} cy={40} rotate={-30} scale={0.65} />
                <ZenLeaf cx={12} cy={85} rotate={35} scale={0.65} />
                <ZenSakura cx={8} cy={115} scale={0.65} color={blossomColor} />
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
                stroke={ZEN_GREENS.stemDark}
                strokeWidth='1.6'
                strokeLinecap='round'
              />
              <ZenLeaf cx={25} cy={12} rotate={-35} scale={0.6} />
              <ZenLeaf cx={55} cy={10} rotate={25} scale={0.6} />
              <ZenSakura cx={0} cy={20} scale={0.58} color={blossomColor} />
              <ZenDaisy cx={85} cy={18} scale={0.48} color='jasmine' />
            </svg>
          </div>
        )}

        {/* VARIANT 4: CORNER BLOOM (Zenflow Corner Flourish with Interactive Hover Bloom) */}
        {variant === 'corner-bloom' && (
          <div className='absolute -top-3 -right-3 pointer-events-none select-none overflow-visible z-30'>
            <svg width='80' height='80' viewBox='0 0 80 80' fill='none' className='overflow-visible'>
              {/* Sinuous branching stem */}
              <path
                d='M 74 6 C 54 10, 36 24, 22 48 S 10 65, 2 72'
                stroke={ZEN_GREENS.stemDark}
                strokeWidth='1.8'
                strokeLinecap='round'
              />
              <path
                d='M 74 6 C 54 10, 36 24, 22 48 S 10 65, 2 72'
                stroke={ZEN_GREENS.stemLight}
                strokeWidth='0.8'
                strokeLinecap='round'
              />

              {/* Coiled Tendril Curlicue */}
              <ZenTendril cx={2} cy={72} scale={0.8} rotate={120} />

              {/* Sculpted veined leaves */}
              <g className='transition-transform duration-300 group-hover/botanical:scale-110 origin-[56px_12px]'>
                <ZenLeaf cx={56} cy={12} rotate={45} scale={0.7} />
              </g>
              <g className='transition-transform duration-300 group-hover/botanical:scale-110 origin-[32px_36px]'>
                <ZenLeaf cx={32} cy={36} rotate={-130} scale={0.65} />
              </g>

              {/* Secondary Tender Blossom */}
              <g className='transition-transform duration-400 group-hover/botanical:scale-125 origin-[24px_46px]'>
                <ZenDaisy cx={24} cy={46} scale={0.42} color='jasmine' />
              </g>

              {/* Primary ZenSakura Blossom that blooms bigger on hover! */}
              <g className='transition-transform duration-400 ease-out group-hover/botanical:scale-135 group-hover/botanical:rotate-12 origin-[74px_6px]'>
                <ZenSakura cx={74} cy={6} scale={0.72} color={blossomColor} />
              </g>
            </svg>
          </div>
        )}

        {/* VARIANT 5: SUBTLE IVY */}
        {variant === 'subtle-ivy' && (
          <div className='absolute top-3 -left-2 pointer-events-none select-none overflow-visible'>
            <svg width='45' height='100' viewBox='0 0 45 100' fill='none' className='overflow-visible'>
              <path
                d='M 4 90 C 12 65, 2 35, 8 5'
                stroke={ZEN_GREENS.stemDark}
                strokeWidth='1.8'
                strokeLinecap='round'
              />
              <ZenLeaf cx={6} cy={68} rotate={-35} scale={0.6} />
              <ZenLeaf cx={4} cy={40} rotate={30} scale={0.6} />
              <ZenSakura cx={8} cy={5} scale={0.62} color={blossomColor} />
            </svg>
          </div>
        )}
      </div>
      )}

      {/* =========================================================================
          STATE 2: HOVER & SELECTION STATE (Zenflow Living Border Bloom)
          Replaces the rest-state design completely when hovered:
          - Sinuous tangled organic vines wrapping around the perimeter
          - Zenflow sculpted leaves sprouting along the vines
          - Zenflow blossoms (ZenSakura & ZenDaisy) fanning open along the vines
          - Coiled climber tendrils branching at corners
         ========================================================================= */}
      {showBorder && (
        <div className='absolute inset-0 pointer-events-none select-none z-30 overflow-visible transition-opacity duration-300 ease-out opacity-0 group-hover/botanical:opacity-100 group-focus-within/botanical:opacity-100'>
          {/* Tangled Winding Vine SVG Paths */}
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
              stroke={ZEN_GREENS.stemDark}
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
              stroke={ZEN_GREENS.stemLight}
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
            <BorderLeaf angle={-30} scale={0.75} delay={100} />
          </div>
          <div className='absolute -top-1 left-[48%] -translate-x-1/2'>
            <BorderLeaf angle={25} scale={0.7} delay={160} />
          </div>

          {/* Right Border Leaves */}
          <div className='absolute top-[32%] -right-1.5 -translate-y-1/2'>
            <BorderLeaf angle={55} scale={0.7} delay={200} />
          </div>
          <div className='absolute top-[72%] -right-1 -translate-y-1/2'>
            <BorderLeaf angle={-40} scale={0.75} delay={260} />
          </div>

          {/* Bottom Border Leaves */}
          <div className='absolute -bottom-1 left-[38%] -translate-x-1/2'>
            <BorderLeaf angle={-140} scale={0.7} delay={220} />
          </div>
          <div className='absolute -bottom-1.5 left-[78%] -translate-x-1/2'>
            <BorderLeaf angle={135} scale={0.75} delay={300} />
          </div>

          {/* Left Border Leaves */}
          <div className='absolute top-[28%] -left-1 -translate-y-1/2'>
            <BorderLeaf angle={-65} scale={0.7} delay={140} />
          </div>
          <div className='absolute top-[68%] -left-1.5 -translate-y-1/2'>
            <BorderLeaf angle={45} scale={0.75} delay={240} />
          </div>

          {/* Climber Tendril Curlicues at Corners */}
          <div className='absolute -top-2 -right-2'>
            <BorderTendril angle={45} scale={0.8} delay={180} />
          </div>
          <div className='absolute -bottom-2 -left-2'>
            <BorderTendril angle={-135} scale={0.8} delay={260} />
          </div>

          {/* Zenflow Blossoms Blooming Along the Border Vines */}
          {/* Top Border Wildflower (~35% across top edge) */}
          <div className='absolute -top-2.5 left-[35%] -translate-x-1/2'>
            <BorderFlower color={blossomColor} type='sakura' scale={0.52} leafAngle={-20} delay={80} />
          </div>

          {/* Right Border Wildflower (~52% down right edge) */}
          <div className='absolute top-[52%] -right-2.5 -translate-y-1/2'>
            <BorderFlower color='jasmine' type='daisy' scale={0.48} leafAngle={65} delay={180} />
          </div>

          {/* Bottom Border Wildflower (~60% across bottom edge) */}
          <div className='absolute -bottom-2.5 left-[60%] -translate-x-1/2'>
            <BorderFlower color={blossomColor} type='sakura' scale={0.52} leafAngle={145} delay={280} />
          </div>

          {/* Left Border Wildflower (~46% down left edge) */}
          <div className='absolute top-[46%] -left-2.5 -translate-y-1/2'>
            <BorderFlower color='jasmine' type='daisy' scale={0.48} leafAngle={-110} delay={140} />
          </div>
        </div>
      )}
    </div>
  );
};

export default BotanicalWrapper;
