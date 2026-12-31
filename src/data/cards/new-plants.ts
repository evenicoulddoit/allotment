import type { PlantCard } from './types'

/**
 * Plants added after the first plan: the new list of October 2026 — the
 * shrubs and perennials already in the ground, the pot plants in the cold
 * frame, the corms and rhizomes still to come, and the new seed.
 */
export const NEW_PLANT_CARDS: PlantCard[] = [
  {
    id: 'peony',
    group: 'other',
    name: "Peony 'Peach-a-Licious'",
    title: "Peony 'Peach-a-Licious' (Itoh peony, already planted, bed 1)",
    verdict: 'warn',
    verdictNote: 'year one',
    rows: {
      glance:
        'Itoh (intersectional) peony: a hardy perennial with creamy-orange doubles, flowering late May–June. Already planted and settled, so it stays put.',
      sow: 'Not applicable — already in the ground.',
      potup: 'Not applicable.',
      pinch:
        'Deadhead spent blooms once they fade (after 30 May); do not cut the plant back in its first year.',
      plantout:
        'Leave where it is. Itoh peonies resent being moved; keep the crown at the depth it was in the pot.',
      support: 'A ring or cane-and-twine round the clump: double flowers bend in rain.',
      protect: 'Slugs on the new shoots in March; birds on the buds. Do not let the daffodils be dug up round it.',
      pair: 'Alliums and daffodils (the ring round it), tellima, geum.',
      avoid: 'Moving it; a wet, shaded spot; mulch over the crown.',
      backup: 'If the single bloom fails, the other flowers still read pink — the peony is not the only line.',
      harvestWhen: 'From 20 May: cut at coloured-bud stage, one bud showing colour.',
      harvestHow:
        'Cut in the cool part of the day, strip lower leaves, condition 12–24 hours. Pale doubles bruise: handle by the stem, not the flower.',
      stems: '1 to 3 stems from this first-year plant; the ring of alliums adds 5 more.',
      yield: 'A young plant: expect one or two flowers a year to start with.',
    },
  },
  {
    id: 'genista',
    group: 'other',
    name: 'Genista',
    title: 'Genista ×2 (1 l pots, already planted, bed 3)',
    verdict: 'ok',
    rows: {
      glance:
        'Shrub. Yellow pea flowers in April–May for most hardy genistas (check the label: some flower into June). Already in the ground in bed 3.',
      sow: 'Not applicable — already in the ground.',
      potup: 'Not applicable.',
      pinch: 'Clip lightly after flowering to keep it full.',
      plantout: 'Leave where it is. Full sun; it resents damp feet.',
      support: 'None.',
      protect: 'None serious; a late frost can brown the flowers.',
      pair: 'Skimmia, hebe, tellima (the shrub bed).',
      avoid: 'Cutting back into old wood.',
      backup: 'None needed; the foliage is a filler.',
      harvestWhen: 'Not a wedding flower: the yellow blooms are usually over by late May.',
      harvestHow: 'Cut a few sprays for the house if wanted.',
      stems: '0 on 30 May.',
      yield: 'Foliage and early colour only.',
    },
  },
  {
    id: 'hydrangea',
    group: 'other',
    name: 'Hydrangea',
    title: 'Hydrangea (1 l pot, already planted, bed 3)',
    verdict: 'ok',
    rows: {
      glance:
        'Shrub. Flowers July–September; takes a year or two to settle. Check the label: mophead and lacecap (H. macrophylla) flower on last year’s wood; panicle hydrangeas flower on new wood.',
      sow: 'Not applicable — already in the ground.',
      potup: 'Not applicable.',
      pinch:
        'None in year one. A mophead flowers on last year’s wood, so prune only after flowering; a panicle hydrangea can be pruned in spring.',
      plantout: 'Leave where it is. Moist soil; it wilts in dry spells.',
      support: 'None for a small plant.',
      protect: 'Water deeply in the first summer; mulch to keep the roots cool.',
      pair: 'Genista, tellima.',
      avoid: 'Hard pruning in year one; spring pruning of a mophead, which removes the flower buds.',
      backup: 'Not for 30 May; cut the dried heads for winter arrangements.',
      harvestWhen: 'Late summer, for drying.',
      harvestHow: 'Cut when the heads are firm and hang upside down.',
      stems: '0 on 30 May.',
      yield: 'One dried head, doubling in a year or two.',
    },
  },
  {
    id: 'skimmia',
    group: 'other',
    name: 'Skimmia',
    title: 'Skimmia japonica collection ×3 (in bud, in the cold frame)',
    verdict: 'ok',
    rows: {
      glance:
        'Evergreen shrubs, male and female plants sold together for winter berries. Slow-growing and happiest in partial to deeper shade.',
      sow: 'Not applicable — three potted plants, in bud.',
      potup: 'Pot on in March if they outgrow their pots, in moisture-retentive compost.',
      pinch: 'None.',
      plantout:
        'Plant out after hardening off, March–May, 60–80 cm apart (they reach 1–1.5 m), in moist but well-drained soil. Acid or neutral is ideal, but they are not fussy; full sun yellows the leaves.',
      support: 'None.',
      protect: 'Water in dry spells; shelter from cold drying wind. Mulch with leaf mould.',
      pair: 'Genista, hebe, tellima.',
      avoid: 'Waterlogging, baking sun and crowded spacing (40 cm is too close for shrubs of this size).',
      backup: 'They can stay in pots for a year if the bed is not ready.',
      harvestWhen: 'Not a wedding flower. Fragrant in April–May, berries autumn and winter 2027–28.',
      harvestHow: 'Evergreen sprigs for foliage if wanted.',
      stems: '0 on 30 May.',
      yield: 'Evergreen foliage and winter berries.',
    },
  },
  {
    id: 'hebe',
    group: 'other',
    name: 'Hebe',
    title: 'Hebe pimeleoides ×3 (in the cold frame)',
    verdict: 'ok',
    rows: {
      glance:
        'Evergreen shrub, low and spreading. Short spikes of blue-purple flowers in summer, from about June–July.',
      sow: 'Not applicable — three potted plants in the cold frame.',
      potup: 'Pot on in March if they outgrow their pots.',
      pinch: 'Clip lightly after flowering to keep it neat.',
      plantout:
        'Plant out after the last frost, April–May, 60 cm apart; full sun and a sheltered spot — it needs protection from cold drying wind.',
      support: 'None.',
      protect: 'Harden off slowly; new growth risks late frosts. Winter shelter and sharp drainage: it is only H4 hardy.',
      pair: 'Skimmia, genista, tellima.',
      avoid: 'Heavy wet clay; exposed, wind-blasted positions.',
      backup: 'Foliage stands in for any small-leaved filler.',
      harvestWhen: 'Spikes from June, after the wedding.',
      harvestHow: 'Cut sprays into water.',
      stems: '0 on 30 May.',
      yield: 'Summer spikes; a foliage plant in May.',
    },
  },
  {
    id: 'tellima',
    group: 'other',
    name: 'Tellima',
    title: 'Tellima grandiflora (Fringe Cup) ×2 (in the cold frame)',
    verdict: 'ok',
    rows: {
      glance:
        'Herbaceous perennial (dies back in winter). Spires of greenish-cream flowers in May–June.',
      sow: 'Not applicable — two potted plants in the cold frame.',
      potup: 'Pot on in March if they outgrow their pots.',
      pinch: 'None.',
      plantout:
        'Plant out after hardening off, March–May, 30 cm apart; partial shade is ideal, but it tolerates full shade and full sun in moist soil.',
      support: 'None.',
      protect: 'Slugs on new growth; it prefers cool, moist soil.',
      pair: 'The shrub bed, pulmonaria, ferns.',
      avoid: 'Dry, baking summer sun.',
      backup: 'Divide the clumps in spring.',
      harvestWhen: 'Mid-May onward: cut the spire when half the florets are open.',
      harvestHow: 'Cut, strip lower leaves, condition overnight.',
      stems: 'About 2 stems a plant in the first year.',
      yield: 'A few spires a plant; doubles as ground cover.',
    },
  },
  {
    id: 'stock-mammoth',
    group: 'other',
    name: "Stock 'Mammoth Excelsior'",
    title: "Matthiola incana 'Mammoth Excelsior' (Fragrant Column Stock) ×2 (in the cold frame)",
    verdict: 'warn',
    verdictNote: 'May–June',
    rows: {
      glance:
        'Half-hardy annual/biennial grown as a tall, strongly scented column stock; spires to about 1 m. In the cold frame awaiting planting.',
      sow: 'Not applicable — two pot plants in the cold frame.',
      potup: 'Pot on in March if the roots fill the pot.',
      pinch: 'None — a single column spike.',
      plantout:
        'Harden off and plant out April–May (once the frost has gone), 25 cm apart, in full sun; fleece if a late frost threatens.',
      support: 'A short cane each — the flower spikes are tall and top-heavy.',
      protect: 'Flea beetle and cabbage root fly: fine mesh at planting. Frost on the young growth.',
      pair: "Stocks 'Stox', snapdragons, candytuft.",
      avoid: 'Hot, humid spots (botrytis); rich, loose soil that makes them flop.',
      backup: "The 'Stox' seed sown in March gives the same kind of spike from June.",
      harvestWhen: 'Late May–June: cut the spike when a third to a half is open.',
      harvestHow: 'Strip lower leaves, change the water daily; they are strongly scented.',
      stems: '0–2 on 30 May; 2–3 a plant in June.',
      yield: '2–3 spikes a plant, June–July.',
    },
  },
]
