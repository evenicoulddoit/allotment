import styles from './PlotLayout.module.css'

/**
 * The plot drawn to scale: 8 m wide (east-west) by 15.6 m long (north-south),
 * north at the top.
 *
 * Geometry, in decimetres:
 * - the 2026 plan's drawing (bible page 21) for the plot boundary and the
 *   bed columns, so the proportions match the PDF;
 * - the 2026 north block redrawn from the "Sweet Pea 50cm x 410cm" diagram
 *   (the genistas, hydrangea, sweet-pea planter, peony and geums already in
 *   the ground, with the daffodil rows round the sweet pea and the peony);
 * - the south end as planted: planter T (tulips) west, planter R
 *   (ranunculus) east, the ten new alliums in the gap between them, and the
 *   cold frame where it already sits.
 *
 * The viewBox is -9 -7 101 185: the plot occupies x 0-80, y 0-156.
 */

const PLOT = { x: 0, y: 0, w: 80, h: 156 }

/**
 * The new planting's own little compass, drawn in the top-right corner so
 * that the peony's ring reads as a ring and the sweet-pea planter can run
 * across the top while its 410 cm is its long dimension. Everything else on
 * the page is north-up.
 */
const COMPASS = { x: 52, y: 7, r: 2.4 }

const C = {
  ground: '#dce8d2',
  path: '#e2d5bb',
  wedding: '#f5cfdd',
  brassica: '#c9e3e1',
  strawberry: '#f3c6c0',
  roots: '#f0d0b5',
  perennials: '#dcd2f0',
  shrubs: '#cfe0c2',
  tomatoes: '#f3c6c0',
  summer: '#f6e2b0',
  herbs: '#cbe7c5',
  grey: '#e6e6de',
  planter: '#9a6e3f',
  ring: '#d9a400',
  mesh: '#2d6cc0',
  frame: '#6b7f8c',
  ink: '#16231c',
}

interface Bed {
  n: number
  x: number
  y: number
  w: number
  h: number
  fill: string
  label: string
  /** Rotate the label to run down a tall, narrow bed. */
  vertical?: boolean
  /** Override the label size where the bed is tight. */
  fontSize?: number
  /** Short second line under the label. */
  sub?: string
}

// Beds 1-4 are the north strip, which is now permanent planting. Bed 1 is the
// peony's bed and is drawn as the diagram's icon at the east end of it; the
// sweet-pea planter (bed 2) lies across the top of the strip; bed 3 is the
// shrubs; bed 4 the rest of the perennials. Beds 5-11 are the 2026 plan's
// beds, unchanged.
const BEDS: Bed[] = [
  { n: 1, x: 49.6, y: 20, w: 11.5, h: 16, fill: C.perennials, label: '' },
  { n: 2, x: 2.0, y: 4.7, w: 42.2, h: 7.2, fill: C.perennials, label: '' },
  { n: 3, x: 0.4, y: 12.2, w: 45.0, h: 4.2, fill: C.shrubs, label: '' },
  { n: 4, x: 0.4, y: 16.6, w: 18.6, h: 3.4, fill: C.perennials, label: '' },
  { n: 5, x: 22, y: 25, w: 13, h: 35, fill: C.roots, label: 'Onions and chives', vertical: true },
  { n: 6, x: 45, y: 60, w: 13, h: 61, fill: C.roots, label: 'Carrots and beetroot', vertical: true },
  { n: 7, x: 64, y: 25, w: 13, h: 60, fill: C.summer, label: 'Summer cutting and drying', vertical: true },
  { n: 8, x: 64, y: 89, w: 13, h: 32, fill: C.tomatoes, label: 'Tomatoes and peppers', vertical: true, fontSize: 2.1 },
  { n: 9, x: 46, y: 145, w: 31, h: 10, fill: C.herbs, label: 'Herb bed' },
  { n: 10, x: 66, y: 20, w: 11, h: 11, fill: C.grey, label: 'Compost', fontSize: 1.9 },
  { n: 11, x: 3, y: 145, w: 32, h: 10, fill: C.grey, label: 'Work area' },
]

/** Blue dashed outlines: insect mesh or net on hoops. */
const MESH: { x: number; y: number; w: number; h: number }[] = [
  { x: 21.2, y: 24.2, w: 14.7, h: 36.7 },
  { x: 44.2, y: 59.2, w: 14.7, h: 62.8 },
]

/** Mown strip between the brassicas and the onions. */
const GUARD_STRIP = { x: 22, y: 60, w: 13, h: 5 }

/** The 2026 planters, now at the south end and the north. */
const PLANTERS = [
  { id: 'T', x: 15, y: 130, label: 'Tulips' },
  { id: 'R', x: 47, y: 130, label: 'Ranunculus' },
]

/**
 * The sweet-pea planter (50 x 410 cm), dropped into the north block in the
 * diagram's own orientation (its 50 cm sides north and south). The compass
 * mark in the top-right corner turns the page's north a quarter to match.
 */
const SWEET_PEA = { x: 3, y: 5.5, w: 41, h: 5 }

/**
 * Daffodil rows: the bulbs the diagram already shows round the sweet-pea
 * planter, the peony, and the two south planters. All the daffodils have
 * been used, so these are the whole planting.
 */
const DAFFODIL_ROWS: { x: number; y: number; w: number; h: number }[] = [
  // Round the sweet-pea planter, 10 cm out from its edge on the long sides.
  { x: 2.0, y: 4.7, w: 42.2, h: 0.6 },
  { x: 2.0, y: 11.3, w: 42.2, h: 0.6 },
  { x: 1.4, y: 5.3, w: 0.6, h: 6.0 },
  { x: 44.2, y: 5.3, w: 0.6, h: 6.0 },
  // Round planters T and R.
  { x: 12.5, y: 127.5, w: 23, h: 14 },
  { x: 45.5, y: 127.5, w: 23, h: 14 },
]

/** Daffodil bulbs on each row, every 15 cm. */
const RING_DOTS: { x: number; y: number }[] = [
  // Round the sweet-pea planter: the two 410 cm sides and the two short ends.
  ...Array.from({ length: 27 }, (_, i) => ({ x: 2.5 + i * 1.5, y: 3.5 })),
  ...Array.from({ length: 27 }, (_, i) => ({ x: 2.5 + i * 1.5, y: 9.5 })),
  ...[4.6, 5.7, 6.8, 7.9, 9.0].map((y) => ({ x: 2.5, y })),
  ...[4.6, 5.7, 6.8, 7.9, 9.0].map((y) => ({ x: 44.5, y })),
  // Round the peony: bulbs every 15 cm on a 1 m ring.
  ...Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180
    return { x: 6.9 + 5 * Math.cos(a), y: 1.0 + 5 * Math.sin(a) }
  }),
  // Round planter T.
  ...Array.from({ length: 8 }, (_, i) => ({ x: 12.5 + i * 3, y: 127.5 })),
  ...Array.from({ length: 8 }, (_, i) => ({ x: 12.5 + i * 3, y: 141.5 })),
  ...[129.5, 131.5, 133.5, 135.5, 137.5, 139.5].map((y) => ({ x: 12.5, y })),
  ...[129.5, 131.5, 133.5, 135.5, 137.5, 139.5].map((y) => ({ x: 35.5, y })),
  // Round planter R.
  ...Array.from({ length: 8 }, (_, i) => ({ x: 45.5 + i * 3, y: 127.5 })),
  ...Array.from({ length: 8 }, (_, i) => ({ x: 45.5 + i * 3, y: 141.5 })),
  ...[129.5, 131.5, 133.5, 135.5, 137.5, 139.5].map((y) => ({ x: 45.5, y })),
  ...[129.5, 131.5, 133.5, 135.5, 137.5, 139.5].map((y) => ({ x: 68.5, y })),
]

/** The alliums: five round the peony, five in the strip between the south planters. */
const ALLIUMS: { x: number; y: number }[] = [
  // Five round the peony: four on the ring, one below it.
  ...Array.from({ length: 4 }, (_, i) => {
    const a = (45 + i * 90) * (Math.PI / 180)
    return { x: 55.5 + 2.8 * Math.cos(a), y: 27.5 + 2.8 * Math.sin(a) }
  }),
  { x: 55.5, y: 31.4 },
  // The strip between planters T and R (x 33-39, y 130-139): five each side.
  ...[132, 135, 138].map((y) => ({ x: 34.4, y })),
  ...[132, 135, 138].map((y) => ({ x: 37.6, y })),
]

/** Guard-plant markers, measured from the drawing. */
const GUARD_COLOURS: Record<string, string> = {
  marigold: '#e8730c',
  chives: '#2e9e4f',
  thyme: '#12857b',
  allium: '#8e44c9',
  mint: '#3563c9',
}

/** Guard-plant markers, at the positions the bible's drawing uses. */
const GUARDS: { x: number; y: number; k: string }[] = [
  { x: 5.0, y: 120.1, k: 'marigold' },
  { x: 9.5, y: 120.1, k: 'chives' },
  { x: 14.0, y: 120.1, k: 'marigold' },
  { x: 5.0, y: 27.0, k: 'marigold' },
  { x: 9.5, y: 27.0, k: 'chives' },
  { x: 15.0, y: 52.0, k: 'marigold' },
  { x: 15.0, y: 86.1, k: 'chives' },
  { x: 15.0, y: 105.1, k: 'thyme' },
  { x: 34.0, y: 30.0, k: 'thyme' },
  { x: 34.0, y: 42.0, k: 'marigold' },
  { x: 34.0, y: 54.0, k: 'thyme' },
  { x: 34.0, y: 66.0, k: 'mint' },
  { x: 23.0, y: 73.1, k: 'marigold' },
  { x: 26.0, y: 77.6, k: 'chives' },
  { x: 31.0, y: 77.6, k: 'thyme' },
  { x: 23.0, y: 84.1, k: 'thyme' },
  { x: 23.0, y: 100.1, k: 'chives' },
  { x: 34.0, y: 92.1, k: 'marigold' },
  { x: 34.0, y: 112.1, k: 'thyme' },
  { x: 47.0, y: 59.0, k: 'chives' },
  { x: 53.0, y: 59.0, k: 'chives' },
  { x: 57.0, y: 76.1, k: 'thyme' },
  { x: 57.0, y: 96.1, k: 'chives' },
  { x: 57.0, y: 116.1, k: 'thyme' },
  { x: 65.0, y: 30.0, k: 'marigold' },
  { x: 65.0, y: 50.0, k: 'marigold' },
  { x: 65.0, y: 70.0, k: 'thyme' },
  { x: 76.0, y: 83.1, k: 'marigold' },
  { x: 66.0, y: 92.1, k: 'thyme' },
  { x: 70.0, y: 92.1, k: 'marigold' },
  { x: 74.0, y: 92.1, k: 'thyme' },
  { x: 65.0, y: 120.1, k: 'chives' },
  { x: 20.5, y: 12.5, k: 'thyme' },
  { x: 59.5, y: 12.5, k: 'marigold' },
  { x: 48.5, y: 134.6, k: 'chives' },
  { x: 63.5, y: 134.6, k: 'chives' },
  { x: 49.0, y: 152.6, k: 'thyme' },
  { x: 54.0, y: 152.6, k: 'thyme' },
  { x: 59.0, y: 152.6, k: 'thyme' },
  { x: 65.0, y: 152.6, k: 'mint' },
  { x: 70.0, y: 152.6, k: 'mint' },
  { x: 74.5, y: 152.6, k: 'chives' },
]

export function PlotLayout() {
  return (
    <div className={styles.wrap}>
      <svg
        viewBox="-9 -7 101 185"
        role="img"
        aria-labelledby="plotTitle plotDesc"
        className={styles.svg}
      >
        <title id="plotTitle">Plot layout drawn to scale</title>
        <desc id="plotDesc">
          An 8 by 15.6 metre plot with north at the top. The north block is
          planted: two genistas and a hydrangea on the west, the sweet-pea
          planter 50 by 410 centimetres in the middle of it with a daffodil
          row round it, and the peony to its east with alliums and a daffodil
          ring round it. Four geums sit on the west below the genistas. The
          beds run down the plot, the herb bed and work area at the south end
          by the entrance, with the tulip and ranunculus planters between
          them, the alliums in the gap, the cold frame, and the compost in
          the north-east corner.
        </desc>

        {/* The plot itself, with a dashed boundary for the perimeter. */}
        <rect
          x={PLOT.x}
          y={PLOT.y}
          width={PLOT.w}
          height={PLOT.h}
          fill={C.ground}
          stroke={C.ink}
          strokeWidth="0.7"
          strokeDasharray="3 2"
        />

        {/* Paths: a spine down the middle and two cross paths. */}
        <rect x="35" y="19" width="10" height="137.1" fill={C.path} />
        <rect x="3" y="19" width="74" height="6" fill={C.path} />
        <rect x="3" y="121.1" width="74" height="6" fill={C.path} />
        <rect x="16" y="25" width="6" height="96.1" fill={C.path} />
        <rect x="58" y="25" width="6" height="96.1" fill={C.path} />

        {/* Mesh outlines, drawn under the bed fills so they read as edges. */}
        {MESH.map((m) => (
          <rect
            key={`${m.x}-${m.y}`}
            x={m.x}
            y={m.y}
            width={m.w}
            height={m.h}
            fill="none"
            stroke={C.mesh}
            strokeWidth="0.65"
            strokeDasharray="2 1.6"
            rx="1"
          />
        ))}

        {/* Mown guard strip between the brassicas and the onions. */}
        <rect
          x={GUARD_STRIP.x}
          y={GUARD_STRIP.y}
          width={GUARD_STRIP.w}
          height={GUARD_STRIP.h}
          fill={C.herbs}
          stroke={C.ink}
          strokeWidth="0.4"
        />

        {BEDS.map((b) => (
          <BedShape key={b.n} bed={b} />
        ))}

        {/* The new planting, drawn in the orientation of your diagram: the
            sweet-pea planter lies across the top with its 50 cm sides north
            and south; the peony is in the top-left of bed 1. The compass at
            the top right turns the page's north a quarter to match. */}
        <rect
          x={SWEET_PEA.x}
          y={SWEET_PEA.y}
          width={SWEET_PEA.w}
          height={SWEET_PEA.h}
          fill={C.planter}
          stroke="#6d4a29"
          strokeWidth="1"
        />
        <text
          x={SWEET_PEA.x + SWEET_PEA.w / 2}
          y={SWEET_PEA.y + 3.0}
          fill="#fff"
          fontSize="1.9"
          textAnchor="middle"
        >
          Sweet pea 50 × 410 cm
        </text>

        {/* Genista ×2 and hydrangea (1 l pots), west of the planter. */}
        <circle cx="5" cy="1.7" r="2.2" fill={C.perennials} stroke={C.ink} strokeWidth="0.4" />
        <circle cx="9.5" cy="1.7" r="2.2" fill={C.perennials} stroke={C.ink} strokeWidth="0.4" />
        <text x="12.4" y="2.4" fill={C.ink} fontSize="1.5" textAnchor="start">
          2× Genista (1 l)
        </text>
        <circle cx="11" cy="14.0" r="2.0" fill={C.perennials} stroke={C.ink} strokeWidth="0.4" />
        <text x="13.6" y="14.6" fill={C.ink} fontSize="1.5" textAnchor="start">
          Hydrangea (1 l)
        </text>

        {/* Four geums (9 cm pots), below the genistas. */}
        {[19.0, 20.4, 21.8, 23.2].map((x) => (
          <circle key={x} cx={x} cy="18.2" r="0.9" fill={C.perennials} stroke={C.ink} strokeWidth="0.3" />
        ))}
        <text x="24.4" y="18.7" fill={C.ink} fontSize="1.6" textAnchor="start">
          Geum ×4 (9 cm)
        </text>

        {/* The peony, in its bed: a daffodil ring outside an allium ring. */}
        <circle cx="55.5" cy="27.5" r="4.6" fill="none" stroke={C.ring} strokeWidth="0.5" strokeDasharray="1.1 0.9" />
        <circle cx="55.5" cy="27.5" r="3.2" fill={C.wedding} stroke={C.ink} strokeWidth="0.5" />

        {/* The compass for the new block: north points left on this corner
            of the page, as it does on your diagram. */}
        <g>
          <circle cx={COMPASS.x} cy={COMPASS.y} r={COMPASS.r} fill="#fff" stroke={C.ink} strokeWidth="0.45" />
          <path
            d={`M${COMPASS.x - COMPASS.r} ${COMPASS.y} l${COMPASS.r * 0.8} -${COMPASS.r * 0.45} v${COMPASS.r * 0.9} z`}
            fill={C.ink}
          />
          <text x={COMPASS.x - 0.2} y={COMPASS.y + COMPASS.r + 1.8} fill={C.ink} fontSize="1.6" textAnchor="middle">
            N of new block
          </text>
        </g>

        {/* Daffodil rows: the outlines, then the bulbs. */}
        {DAFFODIL_ROWS.map((d) => (
          <rect
            key={`${d.x}-${d.y}`}
            x={d.x}
            y={d.y}
            width={d.w}
            height={d.h}
            fill="none"
            stroke={C.ring}
            strokeWidth="0.5"
          />
        ))}
        {RING_DOTS.map((r) => (
          <circle key={`ring-${r.x}-${r.y}`} cx={r.x} cy={r.y} r="0.6" fill={C.ring} />
        ))}

        {/* The ten new alliums: 5 at the peony, 5 between T and R. */}
        {ALLIUMS.map((a) => (
          <circle key={`allium-${a.x}-${a.y}`} cx={a.x} cy={a.y} r="0.8" fill={GUARD_COLOURS.allium} />
        ))}

        {/* Guard-plant markers. */}
        {GUARDS.map((g) => (
          <circle
            key={`${g.k}-${g.x}-${g.y}`}
            cx={g.x}
            cy={g.y}
            r="0.85"
            fill={GUARD_COLOURS[g.k]}
          />
        ))}

        {PLANTERS.map((p) => (
          <g key={p.id}>
            <rect
              x={p.x}
              y={p.y}
              width="18"
              height="9"
              fill={C.planter}
              stroke="#6d4a29"
              strokeWidth="1"
            />
            <Badge x={p.x + 2} y={p.y + 2} label={p.id} tone="marker" />
            <text
              x={p.x + 10}
              y={p.y + 6}
              fill={C.ink}
              fontSize="2.1"
              textAnchor="middle"
            >
              {p.label}
            </text>
          </g>
        ))}

        {/* Cold frame, west of planter T. */}
        <rect
          x="3"
          y="128"
          width="8"
          height="13"
          fill={C.grey}
          stroke={C.frame}
          strokeWidth="0.8"
        />
        <text
          x="7"
          y="135"
          fill={C.ink}
          fontSize="1.8"
          textAnchor="middle"
          transform="rotate(-90 7 135)"
        >
          Frame
        </text>

        {/* Entrance at the south end. */}
        <path
          d="M36 163 L40 158 L44 163"
          fill="none"
          stroke={C.ink}
          strokeWidth="0.6"
        />
        <text x="40" y="169" fill={C.ink} fontSize="2.4" textAnchor="middle">
          Entrance (south end)
        </text>

        {/* North arrow. */}
        <path d="M86 38 V22" stroke={C.ink} strokeWidth="0.8" />
        <path d="M86 20 L83.4 25 h5.2 z" fill={C.ink} />
        <text x="86" y="44" fill={C.ink} fontSize="2.6" fontWeight="700" textAnchor="middle">
          N
        </text>

        {/* 2 m scale bar. */}
        <path d="M3 174 h20" stroke={C.ink} strokeWidth="0.9" />
        <path d="M3 171.5 v5 M23 171.5 v5" stroke={C.ink} strokeWidth="0.9" />
        <text x="13" y="170.6" fill={C.ink} fontSize="2.1" textAnchor="middle">
          2 m
        </text>

        {/* Dimensions: the width sits above the plot, as on the drawing. */}
        <text x="40" y="-2.5" fill={C.ink} fontSize="2.4" textAnchor="middle">
          8 m
        </text>
        <text
          x="0"
          y="0"
          fill={C.ink}
          fontSize="2.2"
          textAnchor="middle"
          transform="translate(-4 78) rotate(-90)"
        >
          15.6 m
        </text>
      </svg>

      <ul className={styles.key}>
        <KeySwatch colour={C.wedding} label="Wedding flowers" />
        <KeySwatch colour={C.summer} label="Summer cutting and drying" />
        <KeySwatch colour={C.brassica} label="Brassica block" />
        <KeySwatch colour={C.roots} label="Roots and onions" />
        <KeySwatch colour={C.perennials} label="Perennials" />
        <KeySwatch colour={C.shrubs} label="Shrubs" />
        <KeySwatch colour={C.tomatoes} label="Fruit, tomatoes, peppers" />
        <KeySwatch colour={C.herbs} label="Herbs and guard strips" />
        <KeySwatch colour={C.planter} label="Raised planter" ring />
        <KeySwatch colour={C.path} label="Paths and edge strip" />
        <KeySwatch colour={C.mesh} label="Insect mesh or net on hoops" dash />
        <DotSwatch colour={C.ring} label="Daffodil row (every 15 cm)" />
        <DotSwatch colour={GUARD_COLOURS.marigold} label="Marigold" />
        <DotSwatch colour={GUARD_COLOURS.chives} label="Chives" />
        <DotSwatch colour={GUARD_COLOURS.thyme} label="Thyme, rosemary, sage" />
        <DotSwatch colour={GUARD_COLOURS.allium} label="Alliums" />
        <DotSwatch colour={GUARD_COLOURS.mint} label="Mint in a sunk pot" />
      </ul>
    </div>
  )
}

function BedShape({ bed }: { bed: Bed }) {
  const cx = bed.x + bed.w / 2
  const cy = bed.y + bed.h / 2
  return (
    <g>
      <rect
        x={bed.x}
        y={bed.y}
        width={bed.w}
        height={bed.h}
        fill={bed.fill}
        stroke={C.ink}
        strokeWidth="0.45"
      />
      <Badge x={bed.x + 2} y={bed.y + 2.4} label={String(bed.n)} tone="ink" />
      <text
        x={bed.vertical ? cx : bed.w <= 12 ? cx : bed.x + 4.6}
        /* Short beds sit their label left of the guard dots. */
        y={bed.vertical ? cy : bed.h <= 12 ? bed.y + 6 : bed.y + 8.2}
        fill={C.ink}
        fontSize={bed.fontSize ?? (bed.vertical ? 2.5 : 2.2)}
        textAnchor={bed.vertical || bed.w <= 12 ? 'middle' : 'start'}
        transform={bed.vertical ? `rotate(-90 ${cx} ${cy})` : undefined}
      >
        {bed.label}
      </text>
      {bed.sub && (
        <text
          x={bed.x + 4.6}
          y={bed.y + (bed.h <= 12 ? 8.4 : 10.4)}
          fill={C.ink}
          fontSize="1.7"
          textAnchor="start"
        >
          {bed.sub}
        </text>
      )}
    </g>
  )
}

/** A small dark disc carrying a number or letter. */
function Badge({
  x,
  y,
  label,
  tone,
}: {
  x: number
  y: number
  label: string
  tone: 'ink' | 'marker'
}) {
  return (
    <>
      <circle cx={x} cy={y} r="1.7" fill={tone === 'ink' ? C.ink : '#b03466'} />
      <text
        x={x}
        y={y + 0.8}
        fill="#fff"
        fontSize="2"
        fontWeight="700"
        textAnchor="middle"
      >
        {label}
      </text>
    </>
  )
}

function KeySwatch({
  colour,
  label,
  ring,
  dash,
}: {
  colour: string
  label: string
  ring?: boolean
  dash?: boolean
}) {
  return (
    <li className={styles.keyItem}>
      <span
        className={styles.swatch}
        style={{
          background: ring ? 'transparent' : dash ? 'transparent' : colour,
          borderColor: colour,
          borderStyle: dash || ring ? 'dashed' : 'solid',
        }}
      />
      {label}
    </li>
  )
}

/** A round marker in the key, matching the guard-plant dots on the plan. */
function DotSwatch({ colour, label }: { colour: string; label: string }) {
  return (
    <li className={styles.keyItem}>
      <span className={styles.dot} style={{ background: colour }} />
      {label}
    </li>
  )
}
