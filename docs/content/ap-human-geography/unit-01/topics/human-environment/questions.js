import { bank as build, question } from "../../../kit.js";

export const bank = build("1.5", [
  question(
    "two-theories",
    1,
    "easy",
    "Which theory says that the environment sets limits but that people can choose how to live within them?",
    [
      ["Environmental determinism", "This says that the environment controls people."],
      ["Distance decay", "This concerns interaction and distance."],
      ["Possibilism", null],
      ["Placelessness", "This is the loss of what makes a place different."],
    ],
    "A",
    "Possibilism stresses human choice and technology.",
    "The name is a clue: many ways of life are possible.",
  ),
  question(
    "sustainability",
    1,
    "easy",
    "Which practice is the best example of sustainability?",
    [
      ["Catching as many fish as the boats can hold", "The fish may not recover."],
      ["Planting a tree for every tree that is cut", null],
      [
        "Pumping water from underground until it is gone",
        "Nothing would be left for later.",
      ],
      ["Building homes on the best farmland", "This makes it harder to grow food later."],
    ],
    "A",
    "The forest is replaced as it is used, so it can last.",
    "Determine what will be left in fifty years.",
  ),
  question(
    "resources",
    1,
    "easy",
    "Which is a nonrenewable resource?",
    [
      ["Oil", null],
      ["Wind", "It is always being replaced."],
      ["Timber", "Trees can grow back in a human lifetime."],
      ["Sunlight", "It does not run out on a human scale."],
    ],
    "C",
    "Oil takes millions of years to form.",
    "Determine how long it would take to replace.",
  ),
  question(
    "two-theories",
    1,
    "medium",
    "A writer in 1910 claims, “People in warm countries are poor because heat makes them lazy.” How would a geographer today respond?",
    [
      [
        "The claim is correct, because climate controls behavior.",
        "This is the rejected theory.",
      ],
      [
        "The claim is possibilism, because it mentions climate.",
        "Possibilism stresses choice rather than control.",
      ],
      [
        "The claim is a problem of scale, because it compares whole countries and not towns.",
        "Its main error concerns causes.",
      ],
      [
        "The claim is environmental determinism, and it ignores history and human choice.",
        null,
      ],
    ],
    "A",
    "Wealth depends on many things, such as colonial history, trade, and policy. The theory also supported racism.",
    "Identify the word “because” followed by climate or land.",
  ),
  question(
    "two-theories",
    1,
    "medium",
    "Farmers in a dry valley build canals and grow oranges for export. Which idea does this support?",
    [
      [
        "Environmental determinism, because the valley is dry",
        "The dry climate did not control what they grew.",
      ],
      ["Possibilism, because technology changed what the land could do", null],
      [
        "Distance decay, because the oranges are sold far away",
        "If anything, selling far away works against distance decay.",
      ],
      [
        "Sustainability, because oranges can be grown each year",
        "You would need to know if the water will last.",
      ],
    ],
    "D",
    "People used technology to go past a limit of the environment.",
    "Growing a crop each year is not proof that the water will last.",
  ),
  question(
    "sustainability",
    1,
    "medium",
    "What was the primary cause of the shrinking of the Aral Sea?",
    [
      ["Rivers that fed it were turned away to water cotton fields.", null],
      ["An earthquake drained the water into the ground.", "People caused the change."],
      [
        "The sea was filled in with soil and rock to build new cities.",
        "The towns were left far from the water.",
      ],
      ["Too many fish were caught by large boats.", "Overfishing does not remove water."],
    ],
    "C",
    "Without river water, the sea dried up faster than it was filled.",
    "Trace the water: where did it go?",
  ),
  question(
    "resources",
    1,
    "hard",
    "Why can a renewable resource still run out?",
    [
      [
        "Renewable resources take millions of years to form.",
        "This describes nonrenewable ones.",
      ],
      [
        "Governments do not allow people to use them.",
        "The trouble comes from using them too much.",
      ],
      ["People can use it faster than it is replaced.", null],
      [
        "Renewable resources are found in only one place.",
        "Many are found in most places.",
      ],
    ],
    "A",
    "Fish, forests, and groundwater all recover at a limited speed.",
    "Compare two speeds: use and replacement.",
  ),
  question(
    "sustainability",
    2,
    "hard",
    "A coastal town cuts down its mangrove trees to make room for hotels. Which chain best explains a later effect?",
    [
      [
        "Fewer trees, so fewer tourists come by plane",
        "Flights do not depend on the trees.",
      ],
      ["Fewer trees, so storm waves reach farther inland and damage homes", null],
      [
        "Fewer trees, so the town’s absolute location changes",
        "The location does not change.",
      ],
      [
        "Fewer trees, so the hotels become renewable",
        "Hotels are not a natural resource.",
      ],
    ],
    "A",
    "Mangrove roots slow the waves. Without them, the coast has less protection.",
    "Determine what function the trees were performing before they were cut.",
  ),
]);
