import { bank as build, question, stimulus, table } from "../../../kit.js";

const lake = stimulus(
  table(
    "Invented data for practice: energy at each trophic level in a lake (kcal/m²/yr)",
    ["Trophic level", "Energy"],
    [
      ["Producers (NPP)", "8,000"],
      ["Primary consumers", "960"],
      ["Secondary consumers", "72"],
    ],
  ),
);

export const bank = build("1.10", [
  question(
    "the-rule",
    6,
    "easy",
    "Producers in a field store 50,000 kcal. According to the 10% rule, about how much energy is available to secondary consumers?",
    [
      ["5,000 kcal", "This is the energy for primary consumers, one step up."],
      ["500 kcal", null],
      ["50 kcal", "This is three steps up, for tertiary consumers."],
      ["45,000 kcal", "This is the 90% that is not passed on."],
    ],
    "A",
    "50,000 × 0.10 × 0.10 = 500 kcal.",
    "Secondary consumers are two steps above producers.",
  ),
  question(
    "where-it-goes",
    1,
    "easy",
    "What happens to most of the energy that is not passed to the next trophic level?",
    [
      ["It is destroyed.", "Energy cannot be destroyed."],
      ["It returns to the sun.", "Nothing returns energy to the sun."],
      [
        "It is stored in the soil as nutrients for plants.",
        "Nutrients are matter rather than energy.",
      ],
      ["It is released as heat through respiration.", null],
    ],
    "A",
    "Organisms use most of their food energy to live, and it leaves their bodies as heat.",
    "Lost from the food chain does not mean gone from the universe.",
  ),
  question(
    "the-rule",
    6,
    "medium",
    "A hawk is a tertiary consumer and needs 60 kcal per day. According to the 10% rule, about how much producer energy per day supports it?",
    [
      ["60,000 kcal", null],
      ["6,000 kcal", "This goes down only two levels."],
      ["600 kcal", "This goes down only one level."],
      ["0.06 kcal", "This multiplies by 0.10 going down. You should multiply by 10."],
    ],
    "B",
    "From tertiary consumer to producer is three steps down: 60 × 10 × 10 × 10 = 60,000 kcal.",
    "Lower levels must have more energy, so the answer must be larger than 60.",
  ),
  question(
    "the-rule",
    6,
    "medium",
    "Based on the table, what percentage of the energy is transferred from producers to primary consumers in this lake?",
    [
      ["7.5%", "This is the transfer from primary to secondary consumers."],
      ["10%", "This is the rule of thumb, but the table gives actual data."],
      ["12%", null],
      ["88%", "This is the percentage that was not transferred."],
    ],
    "B",
    "960/8,000 = 0.12, or 12%.",
    "Use the data when you have them. The 10% rule is an average.",
    lake,
  ),
  question(
    "consequences",
    1,
    "medium",
    "Why are there usually fewer top predators than herbivores in an ecosystem?",
    [
      ["Top predators are hunted by herbivores.", "Herbivores eat plants."],
      ["Little energy is left after several transfers.", null],
      [
        "Herbivores live much longer than predators do.",
        "Length of life is not the primary reason, and it is not always true.",
      ],
      [
        "Predators do not need as much energy as herbivores.",
        "Active predators need a great deal of energy.",
      ],
    ],
    "D",
    "With about 90% lost at each step, only a small population of top predators can be supported.",
    "The limit is the supply of energy rather than the need for it.",
  ),
  question(
    "where-it-goes",
    1,
    "medium",
    "Which principle best explains why no energy transfer in a food chain is 100% efficient?",
    [
      [
        "The law of conservation of matter",
        "This concerns atoms rather than the efficiency of energy transfers.",
      ],
      [
        "The first law of thermodynamics",
        "This says that energy is conserved, but not that some becomes unusable.",
      ],
      ["The law of definite proportions", "This is a rule about chemical compounds."],
      ["The second law of thermodynamics", null],
    ],
    "B",
    "By the second law, each time energy changes form, some becomes heat that cannot do useful work.",
    "First law: the total remains the same. Second law: less of it is useful.",
  ),
  question(
    "consequences",
    7,
    "hard",
    "A field produces 1,000,000 kcal of corn. A person needs about 700,000 kcal per year. About how many people can the field feed for a year if they eat the corn, compared with feeding the corn to cattle and eating the beef?",
    [
      ["About 1.4 people with corn, and about 0.14 with beef", null],
      [
        "About 1.4 people with corn, and about 14 with beef",
        "This adds energy at a transfer instead of losing it.",
      ],
      [
        "About 0.14 people with corn, and about 1.4 with beef",
        "This switches the two cases.",
      ],
      [
        "About 1.4 people in both cases",
        "Cattle pass on only about 10% of the energy they eat.",
      ],
    ],
    "D",
    "Corn: 1,000,000/700,000 ≈ 1.4. Beef: about 100,000 kcal reaches people, and 100,000/700,000 ≈ 0.14.",
    "Each extra step in the food chain divides the number of people by about 10.",
  ),
  question(
    "the-rule",
    5,
    "hard",
    "Based on the table, which of the following statements about the lake is best supported?",
    [
      [
        "The 10% rule is wrong and should not be used.",
        "The rule is an average, and values such as 12% and 9% are expected.",
      ],
      [
        "Energy increases from primary to secondary consumers.",
        "It falls from 960 to 72.",
      ],
      [
        "The transfer to secondary consumers is less efficient than the transfer to primary consumers.",
        null,
      ],
      [
        "Exactly 10% of the energy is transferred at each step, as the rule predicts for every lake.",
        "The transfers are 12% and 7.5%.",
      ],
    ],
    "A",
    "960/8,000 = 12%, but 72/960 = 7.5%, so the second transfer is less efficient.",
    "Data that vary around 10% fit the rule. They do not disprove it.",
    lake,
  ),
]);
