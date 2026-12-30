import { bank as build, question } from "../../../kit.js";

export const bank = build("1.5", [
  question(
    "why-fixation-matters",
    1,
    "easy",
    "Which reservoir holds the most nitrogen?",
    [
      ["Living organisms", "Organisms contain a very small share of Earth’s nitrogen."],
      [
        "Soil",
        "Soil nitrogen is important to plants, but the amount is small in comparison.",
      ],
      ["The atmosphere", null],
      ["Freshwater lakes", "Lakes hold only a little nitrogen."],
    ],
    "B",
    "About 78% of the air is N₂.",
    "The largest reservoir is not the one that plants draw from directly.",
  ),
  question(
    "five-steps",
    1,
    "easy",
    "In which step do bacteria change N₂ gas into ammonia?",
    [
      ["Nitrogen fixation", null],
      ["Nitrification", "Nitrification changes ammonium into nitrate."],
      ["Denitrification", "Denitrification is the reverse: it returns N₂ to the air."],
      ["Assimilation", "Assimilation is the uptake of nitrogen by plants."],
    ],
    "B",
    "To “fix” nitrogen is to take it from the air and put it in a usable form.",
    "Fixation starts with nitrogen gas. Nitrification starts with ammonium.",
  ),
  question(
    "why-fixation-matters",
    1,
    "medium",
    "Why can a plant be short of nitrogen even though air is mostly nitrogen?",
    [
      [
        "Leaves have no openings that let in air.",
        "Leaves have openings that absorb CO₂ from the air.",
      ],
      ["Nitrogen gas is poisonous to plants.", "N₂ is harmless to plants."],
      [
        "Plants need nitrogen only when they flower.",
        "Plants need nitrogen for proteins and DNA all their lives.",
      ],
      ["Plants cannot break the strong bond in N₂.", null],
    ],
    "A",
    "Plants need nitrogen as ammonium or nitrate, and few organisms can convert N₂.",
    "The gas gets into the leaf, but the plant cannot use it.",
  ),
  question(
    "five-steps",
    2,
    "medium",
    "If all the decomposers in a soil died, which step would stop first?",
    [
      ["Fixation of N₂", "Fixing bacteria use N₂ from the air rather than dead matter."],
      ["Ammonification", null],
      [
        "Assimilation",
        "Plants could go on taking up the nitrogen that is still in the soil for a while.",
      ],
      ["Denitrification", "Denitrifying bacteria could go on until the nitrate ran out."],
    ],
    "C",
    "Ammonification is the release of ammonium from wastes and dead matter, which is the work of decomposers.",
    "Other steps would slow later, as their supplies ran out.",
  ),
  question(
    "five-steps",
    1,
    "medium",
    "Farmland that remains flooded for weeks often loses nitrate. Which explanation is most accurate?",
    [
      ["Low oxygen favors denitrifying bacteria, which turn nitrate into N₂.", null],
      [
        "Low oxygen favors nitrifying bacteria, which make more nitrate from ammonium.",
        "Nitrifying bacteria need oxygen, and this would add nitrate.",
      ],
      [
        "Water turns nitrate into ammonia without any bacteria.",
        "The changes in this cycle depend on microbes.",
      ],
      [
        "Flooding makes legumes fix more nitrogen.",
        "Extra fixation would add usable nitrogen to the soil.",
      ],
    ],
    "B",
    "Waterlogged soil has little oxygen. In those conditions denitrifying bacteria use nitrate and release N₂ to the air.",
    "Nitrifying makes nitrate and needs oxygen. Denitrifying removes nitrate where oxygen is low.",
  ),
  question(
    "human-changes",
    7,
    "medium",
    "Which practice would best reduce the amount of nitrate that washes from a cornfield into a stream?",
    [
      [
        "Adding twice as much fertilizer once a year",
        "More unused fertilizer means more nitrate to wash away.",
      ],
      [
        "Watering the field more heavily soon after adding the fertilizer",
        "Extra water carries nitrate off the field.",
      ],
      ["Planting a strip of vegetation between the field and the stream", null],
      [
        "Removing all plants after the harvest",
        "Bare soil has nothing to take up the nitrate that is left.",
      ],
    ],
    "D",
    "Plants in the strip slow the runoff and assimilate some of the nitrate.",
    "Identify the option in which something takes up the nitrate before it reaches the water.",
  ),
  question(
    "why-fixation-matters",
    4,
    "hard",
    "A student grows bean plants in two pots of soil. One soil was heated to kill all bacteria. After six weeks, the plants in the heated soil are smaller and pale. Which hypothesis was most likely being tested?",
    [
      [
        "Beans grow better in warm soil than in cool soil.",
        "The heating was done to kill bacteria before planting.",
      ],
      [
        "Beans need more water when bacteria are present.",
        "Nothing suggests that the amount of water differed.",
      ],
      [
        "Bean plants can use N₂ from the air without help.",
        "The result argues against this, and the setup removes the bacteria to see their effect.",
      ],
      ["Soil bacteria provide bean plants with nitrogen that they need to grow.", null],
    ],
    "C",
    "The only planned difference was the presence of bacteria, and poor growth without them fits a lack of fixed nitrogen.",
    "The hypothesis matches the variable that was changed.",
  ),
  question(
    "human-changes",
    1,
    "hard",
    "Which sequence best explains how making fertilizer can affect a coastal bay?",
    [
      [
        "Factories remove N₂ from the air → fish have less oxygen to breathe",
        "Removing a little N₂ from the air has no effect on fish.",
      ],
      [
        "Fertilizer is added to fields → extra nitrate runs off → algae in the bay grow rapidly",
        null,
      ],
      [
        "Fertilizer is added to fields → plants release N₂ → the bay becomes saltier",
        "Plants do not turn fertilizer into salt.",
      ],
      [
        "Fertilizer is added to fields → denitrification stops → nitrate disappears",
        "Extra nitrate would give denitrifying bacteria more to work with.",
      ],
    ],
    "D",
    "Nitrogen often limits algae in salt water, so extra nitrate leads to rapid growth.",
    "Follow the nitrate: from the field, to the river, to the bay.",
  ),
]);
