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
 * - the south end as planted: planter T (tulips) west with ten alliums in
 *   it, planter R (ranunculus) east, five alliums in the gap between them,
 *   and the cold frame (70 x 100 cm) where it already sits.
 *
 * The viewBox is -9 -7 101 185: the plot occupies x 0-80, y 0-156.
 */

const PLOT = { x: 0, y: 0, w: 80, h: 156 }

/**
 * A pale halo behind in-diagram text so labels stay legible over the bed
 * fills, the daffodil dots and the dashed mesh outlines.
 */
const HALO = {
  paintOrder: 'stroke' as const,
  stroke: '#fff',
  strokeWidth: 0.85,
  strokeLinejoin: 'round' as const,
}

/**
 * One type scale for the drawing, in viewBox units. Every label uses one of
 * these three sizes so nothing reads twice as loud as its neighbours:
 * - label: bed and planter names
 * - small: tight boxes (Brassica, Compost, Onions & chives, Tomatoes)
 * - annotation: pot sizes, plant counts and the frame
 */
const FS = { label: 3.0, small: 2.6, annotation: 2.4 }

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
  marker: '#b03466',
  ink: '#16231c',
  bees: '#f2d879',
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
  /** Override the label's vertical centre (e.g. when a block sits above it). */
  labelY?: number
  /** Override the number badge's position (clear of an overlapping shape). */
  badgeX?: number
  badgeY?: number
  /** Short second line under the label. */
  sub?: string
}

// Beds 1-4 are the north strip, which is now permanent planting. Bed 1 is the
// peony's bed and is drawn as the diagram's icon at the east end of it; the
// sweet-pea planter (bed 2) lies across the top of the strip; bed 3 is the
// shrubs; bed 4 the rest of the perennials. Beds 5-11 are the 2026 plan's
// beds, unchanged.
const BEDS: Bed[] = [
  // North block, redrawn around what is planted: the sweet-pea planter is bed
  // 2; the shrub bed (3) runs along its south side and holds genistas,
  // hydrangea, geums and the planned skimmia/hebe/tellima; the peony bed (1)
  // is east of the planter and clear of the paths; the perennials (4) get the
  // free north-east strip, still on the north edge.
  { n: 1, x: 55.2, y: 1.0, w: 11.8, h: 15.4, fill: C.perennials, label: '' },
  { n: 2, x: 13, y: 1.4, w: 41, h: 5, fill: C.perennials, label: '' },
  { n: 3, x: 0.4, y: 8.2, w: 50.0, h: 10.8, fill: C.shrubs, label: '', badgeX: 48.2, badgeY: 10.4 },
  { n: 4, x: 67.6, y: 0.4, w: 9.4, h: 18.6, fill: C.perennials, label: 'Perennials', vertical: true, fontSize: FS.small },
  { n: 5, x: 22, y: 25, w: 13, h: 35, fill: C.roots, label: 'Onions & chives', vertical: true, fontSize: FS.small, labelY: 49.5 },
  { n: 6, x: 45, y: 60, w: 13, h: 61, fill: C.roots, label: 'Carrots and beetroot', vertical: true },
  { n: 7, x: 64, y: 31, w: 13, h: 58, fill: C.summer, label: 'Summer cutting and drying', vertical: true, badgeY: 35.5 },
  { n: 8, x: 64, y: 89, w: 13, h: 32, fill: C.tomatoes, label: 'Tomatoes and peppers', vertical: true, fontSize: FS.small },
  { n: 9, x: 46, y: 145, w: 31, h: 10, fill: C.herbs, label: 'Herb bed' },
  { n: 10, x: 66, y: 20, w: 11, h: 11, fill: C.grey, label: 'Compost', fontSize: FS.annotation },
  { n: 11, x: 3, y: 145, w: 32, h: 10, fill: C.grey, label: 'Work area' },
]

/**
 * The brassica block in the north end of bed 5. The table puts it in bed 5's
 * ground, so it is drawn as a teal block there rather than as a legend colour
 * that never appears on the plan.
 */
const BRASSICA = { x: 22, y: 25, w: 13, h: 12.5 }

/** Blue dashed outlines: insect mesh or net on hoops. */
const MESH: { x: number; y: number; w: number; h: number }[] = [
  { x: 21.2, y: 24.2, w: 14.7, h: 36.7 },
  { x: 44.2, y: 59.2, w: 14.7, h: 62.8 },
]

/** Mown strip between the brassicas and the onions. */
const GUARD_STRIP = { x: 22, y: 60, w: 13, h: 5 }

/** The 2026 planters, now at the south end and the north: 180 x 50 cm. */
const PLANTER = { w: 18, h: 5 }
const PLANTERS = [
  { id: 'T', x: 12, y: 130, label: 'Tulips' },
  { id: 'R', x: 50, y: 130, label: 'Ranunculus' },
]

/**
 * The sweet-pea planter (50 x 410 cm), dropped into the north block in the
 * diagram's own orientation (its 50 cm sides north and south), with the gap
 * at its west end for the genistas.
 */
const SWEET_PEA = { x: 13, y: 1.4, w: 41, h: 5 }

/** The peony, east of the sweet-pea planter in the north band. */
const PEONY = { x: 61, y: 8 }

/** The west arm of the shrub bed (3), where the genistas sit beside the planter. */
const SHRUB_ARM = { x: 0.4, y: 1.0, w: 11.4, h: 7.2 }

/**
 * Daffodil rows: the bulbs the diagram already shows round the sweet-pea
 * planter, the peony, and the two south planters. All the daffodils have
 * been used, so these are the whole planting.
 */
const DAFFODIL_ROWS: { x: number; y: number; w: number; h: number }[] = [
  // Round the sweet-pea planter, 10 cm out from its edge on the long sides.
  { x: 12.0, y: 0.4, w: 43.0, h: 0.6 },
  { x: 12.0, y: 7.2, w: 43.0, h: 0.6 },
  { x: 12.0, y: 1.2, w: 0.6, h: 6.0 },
  { x: 54.4, y: 1.2, w: 0.6, h: 6.0 },
  // Round planter T (180 x 50 cm).
  { x: 11.0, y: 129.0, w: 20.0, h: 0.6 },
  { x: 11.0, y: 135.4, w: 20.0, h: 0.6 },
  { x: 11.0, y: 129.6, w: 0.6, h: 5.8 },
  { x: 30.4, y: 129.6, w: 0.6, h: 5.8 },
  // Round planter R (180 x 50 cm).
  { x: 49.0, y: 129.0, w: 20.0, h: 0.6 },
  { x: 49.0, y: 135.4, w: 20.0, h: 0.6 },
  { x: 49.0, y: 129.6, w: 0.6, h: 5.8 },
  { x: 68.4, y: 129.6, w: 0.6, h: 5.8 },
]

/** Daffodil bulbs on each row, every 15 cm. */
const RING_DOTS: { x: number; y: number }[] = [
  // Round the sweet-pea planter: the two 410 cm sides and the two short ends.
  ...Array.from({ length: 28 }, (_, i) => ({ x: 12.6 + i * 1.5, y: 0.7 })),
  ...Array.from({ length: 28 }, (_, i) => ({ x: 12.6 + i * 1.5, y: 7.5 })),
  ...[2.2, 3.4, 4.6, 5.8].map((y) => ({ x: 12.3, y })),
  ...[2.2, 3.4, 4.6, 5.8].map((y) => ({ x: 54.7, y })),
  // Round the peony: bulbs every 15 cm on a 1 m ring.
  ...Array.from({ length: 12 }, (_, i) => {
    const a = (i * 30 * Math.PI) / 180
    return { x: PEONY.x + 5 * Math.cos(a), y: PEONY.y + 5 * Math.sin(a) }
  }),
  // Round planter T.
  ...Array.from({ length: 7 }, (_, i) => ({ x: 11.5 + i * 3.0, y: 129.3 })),
  ...Array.from({ length: 7 }, (_, i) => ({ x: 11.5 + i * 3.0, y: 135.7 })),
  ...[130.6, 132.0, 133.4, 134.8].map((y) => ({ x: 11.3, y })),
  ...[130.6, 132.0, 133.4, 134.8].map((y) => ({ x: 30.7, y })),
  // Round planter R.
  ...Array.from({ length: 7 }, (_, i) => ({ x: 49.5 + i * 3.0, y: 129.3 })),
  ...Array.from({ length: 7 }, (_, i) => ({ x: 49.5 + i * 3.0, y: 135.7 })),
  ...[130.6, 132.0, 133.4, 134.8].map((y) => ({ x: 49.3, y })),
  ...[130.6, 132.0, 133.4, 134.8].map((y) => ({ x: 68.7, y })),
]

/** The twenty alliums: ten in planter T, five round the peony, five in the gap. */
const ALLIUMS: { x: number; y: number }[] = [
  // Ten in planter T between the tulips (two rows, each side of the label).
  ...[17.2, 19.6, 22.0, 24.4, 26.8].map((x) => ({ x, y: 131.0 })),
  ...[17.2, 19.6, 22.0, 24.4, 26.8].map((x) => ({ x, y: 134.2 })),
  // Five round the peony: four on a ring between the disc and the daffodils,
  // one below it.
  ...Array.from({ length: 4 }, (_, i) => {
    const a = (45 + i * 90) * (Math.PI / 180)
    return { x: PEONY.x + 3.7 * Math.cos(a), y: PEONY.y + 3.7 * Math.sin(a) }
  }),
  { x: PEONY.x, y: PEONY.y + 3.7 },
  // Five in the soil strip between the main path (ends x45) and planter R's
  // daffodil row (starts x49), i.e. the strip against R.
  ...[127.4, 130.2, 133.0, 135.8, 138.6].map((y) => ({ x: 46.2, y })),
]

/** Guard-plant markers, measured from the drawing. */
const GUARD_COLOURS: Record<string, string> = {
  marigold: '#e8730c',
  chives: '#2e9e4f',
  thyme: '#12857b',
  allium: '#8e44c9',
  mint: '#3563c9',
}

/** One-letter codes so the guard species are never told apart by colour alone. */
const GUARD_LETTERS: Record<string, string> = {
  marigold: 'M',
  chives: 'C',
  thyme: 'T',
  allium: 'A',
  mint: 'P',
}

/** Chives at both ends of planter R (drawn over the planter fill). */
const PLANTER_GUARDS: { x: number; y: number; k: string }[] = [
  { x: 51.0, y: 134.5, k: 'chives' },
  { x: 67.0, y: 134.5, k: 'chives' },
]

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
  { x: 47.0, y: 62.5, k: 'chives' },
  { x: 53.0, y: 62.5, k: 'chives' },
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
          planted: the sweet-pea planter 50 by 410 centimetres with a daffodil
          row round it, the peony to its east with alliums and a daffodil
          ring round it, and the shrub bed along its south side with two
          genistas, a hydrangea and four geums. The beds run down the plot,
          the herb bed and work area at the south end by the entrance, with
          the tulip and ranunculus planters between them, alliums in planter
          T and in the gap, the cold frame, and the compost in the
          north-east corner.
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

        {/* Paths: a spine down the middle, a cross path from the west up to
            it, one across the south, and the two side paths. The east side
            path starts south of the peony bed so it does not cut through it. */}
        <rect x="35" y="19" width="10" height="137.1" fill={C.path} />
        <rect x="3" y="19" width="32" height="6" fill={C.path} />
        <rect x="3" y="121.1" width="74" height="6" fill={C.path} />
        <rect x="16" y="25" width="6" height="96.1" fill={C.path} />
        <rect x="58" y="37" width="6" height="84.1" fill={C.path} />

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

        {/* Bed 3's west arm: the shrub bed reaches up beside the planter so
            the genistas sit in it, in the gap west of the planter. */}
        <rect
          x={SHRUB_ARM.x}
          y={SHRUB_ARM.y}
          width={SHRUB_ARM.w}
          height={SHRUB_ARM.h}
          fill={C.shrubs}
          stroke={C.ink}
          strokeWidth="0.45"
        />

        {/* Bed rectangles first; their numbers and labels go on a top layer
            at the end so planters, compost and guard dots never bury them. */}
        {BEDS.map((b) => (
          <BedRect key={b.n} bed={b} />
        ))}

        {/* The brassica block in the north end of bed 5. */}
        <rect
          x={BRASSICA.x}
          y={BRASSICA.y}
          width={BRASSICA.w}
          height={BRASSICA.h}
          fill={C.brassica}
          stroke={C.ink}
          strokeWidth="0.45"
        />

        {/* Guard-plant markers, under the labels so text stays readable. */}
        {GUARDS.map((g) => (
          <GuardDot key={`${g.k}-${g.x}-${g.y}`} x={g.x} y={g.y} k={g.k} />
        ))}

        {/* The new planting, drawn in the orientation of your diagram: the
            sweet-pea planter lies across the top with its 50 cm sides north
            and south and the genistas in the gap to its west; the peony is
            level with it to the east. */}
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
          y={SWEET_PEA.y + 3.4}
          fill="#fff"
          fontSize={FS.small}
          fontWeight="600"
          textAnchor="middle"
        >
          Sweet pea 50 × 410 cm
        </text>

        {/* Shrub bed (3), as planted and planned: the two genistas beside the
            planter's west end, the hydrangea directly below them, the geums
            below the planter, then tellima ×2, skimmia ×3 and hebe ×3 dotted
            east (the last three are still in the cold frame, but this is
            their bed). */}
        <circle cx="4.2" cy="4.6" r="1.4" fill={C.perennials} stroke={C.ink} strokeWidth="0.4" />
        <circle cx="7.6" cy="4.6" r="1.4" fill={C.perennials} stroke={C.ink} strokeWidth="0.4" />
        <text x="1.4" y="2.5" fill={C.ink} fontSize={FS.annotation} textAnchor="start" {...HALO}>
          Genista
        </text>
        <circle cx="5.9" cy="11.4" r="1.3" fill={C.perennials} stroke={C.ink} strokeWidth="0.4" />
        <text x="7.7" y="12.1" fill={C.ink} fontSize={FS.annotation} textAnchor="start" {...HALO}>
          Hydrangea
        </text>
        {[23.0, 24.6, 26.2, 27.8].map((x) => (
          <circle key={x} cx={x} cy="11.8" r="0.8" fill={C.perennials} stroke={C.ink} strokeWidth="0.3" />
        ))}
        <text x="29.4" y="12.4" fill={C.ink} fontSize={FS.annotation} textAnchor="start" {...HALO}>
          Geum ×4
        </text>
        {[22.4, 23.4].map((x) => (
          <circle key={x} cx={x} cy="16.7" r="0.7" fill={C.perennials} stroke={C.ink} strokeWidth="0.3" />
        ))}
        {[26.2, 29.0, 31.8].map((x) => (
          <circle key={x} cx={x} cy="16.5" r="1.1" fill={C.perennials} stroke={C.ink} strokeWidth="0.3" />
        ))}
        {[34.8, 37.4, 40.0].map((x) => (
          <circle key={x} cx={x} cy="16.5" r="1.1" fill={C.perennials} stroke={C.ink} strokeWidth="0.3" />
        ))}

        {/* The peony, in its bed: a daffodil ring outside an allium ring. */}
        <circle cx={PEONY.x} cy={PEONY.y} r="4.6" fill="none" stroke={C.ring} strokeWidth="0.5" strokeDasharray="1.1 0.9" />
        <circle cx={PEONY.x} cy={PEONY.y} r="3.2" fill={C.wedding} stroke={C.ink} strokeWidth="0.5" />
        <text x={PEONY.x} y={PEONY.y + 7.7} fill={C.ink} fontSize={FS.annotation} textAnchor="middle" {...HALO}>
          Peony
        </text>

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
          <circle key={`ring-${r.x}-${r.y}`} cx={r.x} cy={r.y} r="0.7" fill={C.ring} />
        ))}

        {PLANTERS.map((p) => (
          <g key={p.id}>
            <rect
              x={p.x}
              y={p.y}
              width={PLANTER.w}
              height={PLANTER.h}
              fill={C.planter}
              stroke="#6d4a29"
              strokeWidth="1"
            />
            <Badge x={p.x + 2} y={p.y + 2} label={p.id} tone="marker" />
          </g>
        ))}

        {/* Guard plants that sit inside a planter, drawn on top of its fill. */}
        {PLANTER_GUARDS.map((g) => (
          <GuardDot key={`${g.k}-${g.x}-${g.y}`} x={g.x} y={g.y} k={g.k} />
        ))}

        {/* The twenty alliums: ten in planter T (so after the planter fill),
            five at the peony, five in the gap between T and R. */}
        {ALLIUMS.map((a) => (
          <GuardDot key={`allium-${a.x}-${a.y}`} x={a.x} y={a.y} k="allium" />
        ))}

        {/* Cold frame, 70 × 100 cm, west of planter T. */}
        <rect
          x="3"
          y="130"
          width="7"
          height="10"
          fill={C.grey}
          stroke={C.frame}
          strokeWidth="0.8"
        />
        <text
          x="6.5"
          y="135"
          fill={C.ink}
          fontSize={FS.annotation}
          textAnchor="middle"
          transform="rotate(-90 6.5 135)"
          {...HALO}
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
        <text x="40" y="169" fill={C.ink} fontSize="2.9" textAnchor="middle">
          Entrance (south end)
        </text>

        {/* Kept as found on the diagram: the cordoned-off bee's nest on the
            west edge and the unknown bush on the east edge. */}
        <rect
          x="0.4"
          y="40.4"
          width="11.6"
          height="6.6"
          fill={C.bees}
          stroke={C.ink}
          strokeWidth="0.45"
        />
        <text x="6.2" y="43.5" fill={C.ink} fontSize="2.0" textAnchor="middle">
          Cordoned off
        </text>
        <text x="6.2" y="45.9" fill={C.ink} fontSize="2.0" textAnchor="middle">
          bee's nest
        </text>
        <circle cx="76.4" cy="64" r="2.0" fill={C.shrubs} stroke={C.ink} strokeWidth="0.4" />
        <text x="76.4" y="68.6" fill={C.ink} fontSize="2.0" textAnchor="middle" {...HALO}>
          Unknown
        </text>
        <text x="76.4" y="70.8" fill={C.ink} fontSize="2.0" textAnchor="middle" {...HALO}>
          bush
        </text>

        {/* North arrow. */}
        <path d="M86 38 V22" stroke={C.ink} strokeWidth="0.8" />
        <path d="M86 20 L83.4 25 h5.2 z" fill={C.ink} />
        <text x="86" y="44" fill={C.ink} fontSize="3.2" fontWeight="700" textAnchor="middle">
          N
        </text>

        {/* 2 m scale bar. */}
        <path d="M3 174 h20" stroke={C.ink} strokeWidth="0.9" />
        <path d="M3 171.5 v5 M23 171.5 v5" stroke={C.ink} strokeWidth="0.9" />
        <text x="13" y="170.6" fill={C.ink} fontSize="2.7" textAnchor="middle">
          2 m
        </text>

        {/* Dimensions: the width sits above the plot, as on the drawing. */}
        <text x="40" y="-2.5" fill={C.ink} fontSize="3" textAnchor="middle">
          8 m
        </text>
        <text
          x="0"
          y="0"
          fill={C.ink}
          fontSize="2.8"
          textAnchor="middle"
          transform="translate(-4 78) rotate(-90)"
        >
          15.6 m
        </text>

        {/* Top layer: bed numbers and labels, over planters, compost and dots. */}
        {BEDS.map((b) => (
          <BedLabel key={b.n} bed={b} />
        ))}
        {/* Planter names last, so their halos clear the allium and chive dots. */}
        {PLANTERS.map((p) => (
          <text
            key={`label-${p.id}`}
            x={p.x + PLANTER.w / 2}
            y={p.y + 3.55}
            fill={C.ink}
            fontSize={FS.small}
            fontWeight="600"
            textAnchor="middle"
            {...HALO}
          >
            {p.label}
          </text>
        ))}
        <text
          x={BRASSICA.x + BRASSICA.w / 2}
          y={BRASSICA.y + 7.1}
          fill={C.ink}
          fontSize={FS.small}
          fontWeight="600"
          textAnchor="middle"
          {...HALO}
        >
          Brassica
        </text>
      </svg>

      <ul className={styles.key}>
        <KeySwatch colour={C.wedding} label="Peony (wedding flower)" />
        <KeySwatch colour={C.summer} label="Summer cutting and drying" />
        <KeySwatch colour={C.brassica} label="Brassica block" />
        <KeySwatch colour={C.roots} label="Roots and onions" />
        <KeySwatch colour={C.perennials} label="Perennials" />
        <KeySwatch colour={C.shrubs} label="Shrubs" />
        <KeySwatch colour={C.tomatoes} label="Fruit, tomatoes, peppers" />
        <KeySwatch colour={C.herbs} label="Herbs and guard strips" />
        <KeySwatch colour={C.planter} label="Raised planter" />
        <DotSwatch colour={C.marker} letter="T" label="Planter T / R (names used in the text)" />
        <KeySwatch colour={C.path} label="Paths (wood chip)" />
        <KeySwatch colour={C.mesh} label="Insect mesh or net on hoops" dash />
        <DotSwatch colour={C.ring} label="Daffodil row (spacing schematic)" />
        <DotSwatch colour={GUARD_COLOURS.marigold} letter="M" label="Marigold" />
        <DotSwatch colour={GUARD_COLOURS.chives} letter="C" label="Chives" />
        <DotSwatch colour={GUARD_COLOURS.thyme} letter="T" label="Thyme, rosemary, sage" />
        <DotSwatch colour={GUARD_COLOURS.allium} letter="A" label="Alliums" />
        <DotSwatch colour={GUARD_COLOURS.mint} letter="P" label="Mint in a sunk pot" />
      </ul>
    </div>
  )
}

/** A guard-plant dot with its one-letter code. */
function GuardDot({ x, y, k }: { x: number; y: number; k: string }) {
  return (
    <g>
      <circle cx={x} cy={y} r="0.95" fill={GUARD_COLOURS[k]} stroke="#fff" strokeWidth="0.25" />
      <text
        x={x}
        y={y + 0.42}
        fill="#fff"
        fontSize="1.25"
        fontWeight="700"
        textAnchor="middle"
      >
        {GUARD_LETTERS[k]}
      </text>
    </g>
  )
}

/** The bed rectangle only; numbers and labels render on a layer above. */
function BedRect({ bed }: { bed: Bed }) {
  return (
    <rect
      x={bed.x}
      y={bed.y}
      width={bed.w}
      height={bed.h}
      fill={bed.fill}
      stroke={C.ink}
      strokeWidth="0.45"
    />
  )
}

function BedLabel({ bed }: { bed: Bed }) {
  const cx = bed.x + bed.w / 2
  const cy = bed.labelY ?? bed.y + bed.h / 2
  return (
    <g>
      <Badge
        x={bed.badgeX ?? (bed.h < 5 && bed.label ? bed.x + bed.w - 2.4 : bed.x + 2.2)}
        y={bed.badgeY ?? bed.y + 2.7}
        label={String(bed.n)}
        tone="ink"
      />
      <text
        x={bed.vertical ? cx : bed.w <= 12 ? cx : bed.x + 4.6}
        /* Short beds sit their label left of the guard dots. */
        y={bed.vertical ? cy : bed.h <= 12 ? bed.y + 7.2 : bed.y + 8.2}
        fill={C.ink}
        fontSize={bed.fontSize ?? FS.label}
        fontWeight="600"
        textAnchor={bed.vertical || bed.w <= 12 ? 'middle' : 'start'}
        transform={bed.vertical ? `rotate(-90 ${cx} ${cy})` : undefined}
        {...HALO}
      >
        {bed.label}
      </text>
      {bed.sub && (
        <text
          x={bed.x + 4.6}
          y={bed.y + (bed.h <= 12 ? 8.4 : 10.4)}
          fill={C.ink}
          fontSize="2.2"
          textAnchor="start"
          {...HALO}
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
      <circle cx={x} cy={y} r="2.0" fill={tone === 'ink' ? C.ink : C.marker} />
      <text
        x={x}
        y={y + 0.9}
        fill="#fff"
        fontSize="2.4"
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
  dash,
}: {
  colour: string
  label: string
  dash?: boolean
}) {
  return (
    <li className={styles.keyItem}>
      <span
        className={styles.swatch}
        style={{
          background: dash ? 'transparent' : colour,
          borderColor: colour,
          borderStyle: dash ? 'dashed' : 'solid',
        }}
      />
      {label}
    </li>
  )
}

/** A round marker in the key, matching the guard-plant dots on the plan. */
function DotSwatch({
  colour,
  label,
  letter,
}: {
  colour: string
  label: string
  letter?: string
}) {
  return (
    <li className={styles.keyItem}>
      <span className={styles.dot} style={{ background: colour }}>
        {letter}
      </span>
      {label}
    </li>
  )
}
