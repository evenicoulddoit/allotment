import type { ChartPlant } from './types'

/**
 * Other rows, transcribed from the bible's Part 3
 * "Calendar tables by job" (pp. 15-20). Dates omit the year: MM-DD only.
 * They are resolved against the domain in meta.ts.
 */
export const OTHER: ChartPlant[] = [
  {
    id: 'daffodils',
    name: "Daffodils",
    note: "rows round sweet peas, peony, T and R",
    spans: [
      { job: 'plantout', from: '10-29', to: '11-15', note: "all planted — four rows at 15 cm" },
      { job: 'harvest', from: '03-01', to: '04-30', note: "stand alone in water first" },
    ],
  },
  {
    id: 'peony',
    name: "Peony 'Peach-a-Licious'",
    note: "bed 1, ring of alliums and daffodils",
    spans: [
      { job: 'plantout', from: '10-29', to: '11-15', note: "already planted — do not move" },
      { job: 'harvest', from: '05-01', to: '06-15', note: "earliest cut 20 May, after the ants" },
    ],
  },
  {
    id: 'genista',
    name: "Genista ×2 (1 l)",
    note: "bed 3, west edge",
    spans: [
      { job: 'plantout', from: '10-29', to: '11-15', note: "already in the ground" },
      { job: 'harvest', from: '04-15', to: '05-31', note: "sprays for cutting (species dependent)" },
    ],
  },
  {
    id: 'hydrangea',
    name: "Hydrangea (1 l)",
    note: "bed 3, west edge",
    spans: [
      { job: 'plantout', from: '10-29', to: '11-15', note: "already in the ground" },
      { job: 'harvest', from: '07-01', to: '09-30', note: "for drying, from 2027" },
    ],
  },
  {
    id: 'skimmia',
    name: "Skimmia ×3",
    note: "bed 3, east of the shrubs",
    spans: [
      { job: 'plantout', from: '03-15', to: '05-15', note: "planted out from the frame after hardening off" },
    ],
  },
  {
    id: 'hebe',
    name: "Hebe pimeleoides ×3",
    note: "bed 3, east of the shrubs",
    spans: [
      { job: 'plantout', from: '04-15', to: '05-31', note: "once the frost has gone" },
      { job: 'harvest', from: '06-01', to: '09-30', note: "foliage" },
    ],
  },
  {
    id: 'tellima',
    name: "Tellima grandiflora ×2",
    note: "bed 3, east of the shrubs",
    spans: [
      { job: 'plantout', from: '03-15', to: '05-15', note: "planted out from the frame after hardening off" },
      { job: 'harvest', from: '05-15', to: '07-31', note: "spires for cutting" },
    ],
  },
  {
    id: 'stock-mammoth',
    name: "Stock 'Mammoth Excelsior' ×2",
    note: "plants in the cold frame, for bed 5",
    spans: [
      { job: 'plantout', from: '03-15', to: '05-15', note: "harden off, plant out after the frost" },
      { job: 'harvest', from: '05-20', to: '07-31', note: "scented column spikes" },
    ],
  },
  {
    id: 'gladiolus',
    name: "Gladiolus byzantinus 'White' ×6",
    note: "corms, bed 7 south end",
    spans: [
      { job: 'plantout', from: '11-01', to: '12-15', note: "corms 10 cm deep, coming — plant on arrival" },
      { job: 'harvest', from: '06-01', to: '07-15' },
    ],
  },
  {
    id: 'iris-dreaming-green',
    name: "Iris sibirica 'Dreaming Green' ×6",
    note: "rhizomes, bed 7 south end",
    spans: [
      { job: 'plantout', from: '03-01', to: '04-30', note: "2.5 cm deep in moist soil (or on arrival)" },
      { job: 'harvest', from: '06-01', to: '07-31', note: "midsummer" },
    ],
  },
  {
    id: 'salvia-viridis',
    name: "Clary sage 'White Swan'",
    note: "new seed",
    spans: [
      { job: 'sow', from: '03-01', to: '04-15' },
      { job: 'plantout', from: '05-01', to: '05-20' },
      { job: 'harvest', from: '06-15', to: '08-31' },
    ],
  },
  {
    id: 'sweet-pea-spring-sunshine',
    name: "Sweet peas, Spring Sunshine (3)",
    note: "new seed — Lt Blue, Champagne, Nancy; early-flowering series",
    spans: [
      { job: 'sow', from: '10-29', to: '11-10', note: "sow with the other sweet peas" },
      { job: 'harden', from: '03-15', to: '03-24' },
      { job: 'plantout', from: '03-25', to: '04-05' },
      { job: 'harvest', from: '05-10', to: '07-15', note: "may start earlier" },
    ],
  },
  {
    id: 'snapdragon',
    name: "Snapdragon Snapstar (white, pink)",
    note: "new seed",
    spans: [
      { job: 'sow', from: '02-01', to: '03-15' },
      { job: 'potup', from: '04-01', to: '04-20' },
      { job: 'harden', from: '05-01', to: '05-14' },
      { job: 'plantout', from: '05-15', to: '05-31' },
      { job: 'harvest', from: '06-01', to: '09-30' },
    ],
  },
  {
    id: 'stocks-stox',
    name: "Stocks 'Stox' (Champagne, Rose Pink)",
    note: "new seed, two colours",
    spans: [
      { job: 'sow', from: '03-01', to: '03-15', note: "batch 1 in the frame; autumn-sow as back-up" },
      { job: 'potup', from: '04-01', to: '04-20' },
      { job: 'harden', from: '05-01', to: '05-14' },
      { job: 'plantout', from: '05-15', to: '05-31' },
      { job: 'harvest', from: '06-01', to: '08-31' },
    ],
  },
  {
    id: 'statice-suwo',
    name: "Statice 'Suworowii' Lilac",
    note: "new seed, for drying",
    spans: [
      { job: 'sow', from: '02-15', to: '03-31' },
      { job: 'potup', from: '04-15', to: '05-05' },
      { job: 'harden', from: '05-10', to: '05-24' },
      { job: 'plantout', from: '05-25', to: '06-05' },
      { job: 'harvest', from: '07-15', to: '09-30' },
    ],
  },
  {
    id: 'dahlias',
    name: "Dahlias",
    note: "7 tubers",
    spans: [
      { job: 'potup', from: '03-25', to: '04-10', note: "tubers into 3 L pots" },
      { job: 'harden', from: '05-01', to: '05-14' },
      { job: 'plantout', from: '05-15', to: '05-25' },
      { job: 'harvest', from: '08-01', to: '10-31' },
    ],
  },
  {
    id: 'marigold',
    name: "Marigold Fireball",
    note: "guard plant",
    spans: [
      { job: 'sow', from: '03-15', to: '04-15' },
      { job: 'harden', from: '05-10', to: '05-20' },
      { job: 'plantout', from: '05-20', to: '05-31' },
      { job: 'harvest', from: '07-01', to: '10-31' },
    ],
  },
  {
    id: 'candytuft',
    name: "Candytuft Spangles",
    note: "brassica block",
    spans: [
      { job: 'sow', from: '03-15', to: '05-15', note: "direct, thin to 15 cm" },
      { job: 'harvest', from: '06-15', to: '08-31' },
    ],
  },
  {
    id: 'rudbeckia',
    name: "Rudbeckia",
    spans: [
      { job: 'sow', from: '02-15', to: '03-15' },
      { job: 'harden', from: '05-01', to: '05-09' },
      { job: 'plantout', from: '05-10', to: '05-20' },
      { job: 'harvest', from: '07-01', to: '10-31' },
    ],
  },
  {
    id: 'statice',
    name: "Statice",
    note: "for drying",
    spans: [
      { job: 'sow', from: '02-15', to: '03-15' },
      { job: 'harden', from: '05-10', to: '05-19' },
      { job: 'plantout', from: '05-20', to: '05-31' },
      { job: 'harvest', from: '07-01', to: '09-30' },
    ],
  },
  {
    id: 'helichrysum',
    name: "Helichrysum (both)",
    note: "for drying",
    spans: [
      { job: 'sow', from: '03-15', to: '04-15' },
      { job: 'harden', from: '05-10', to: '05-19' },
      { job: 'plantout', from: '05-20', to: '05-31' },
      { job: 'harvest', from: '07-01', to: '09-30' },
    ],
  },
  {
    id: 'lunaria',
    name: "Lunaria (for 2028)",
    note: "flowers spring 2028",
    spans: [
      { job: 'sow', from: '06-01', to: '07-15' },
      { job: 'plantout', from: '09-15', to: '10-31' },
    ],
  },
]
