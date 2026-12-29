import { bank as build, question, stimulus, table } from "../../../kit.js";

const chain = stimulus(
  table(
    "Mercury in a lake food chain (made up for practice)",
    ["Organism", "Mercury (ppm)"],
    [
      ["Algae", "0.002"],
      ["Water fleas", "0.01"],
      ["Minnows", "0.08"],
      ["Pike", "0.60"],
      ["Eagles", "3.00"],
    ],
  ),
);

export const bank = build("8.8", [
  question(
    "two",
    1,
    "easy",
    "What is biomagnification?",
    [
      ["The growth of an animal as it gets older", "This is growth."],
      ["The rise in a substance from one trophic level to the next", null],
      ["The buildup of a substance in one animal over time", "This is bioaccumulation."],
      ["The spread of a species to new places", "This is migration or invasion."],
    ],
    "A",
    "Each predator eats many prey and keeps the substance from all of them.",
    "Think of a food chain.",
  ),
  question(
    "two",
    1,
    "easy",
    "What is bioaccumulation?",
    [
      ["The loss of a substance as an animal grows", "It is a gain."],
      ["The rise in a substance along a food chain", "This is biomagnification."],
      ["The number of species in an ecosystem", "Ecologists call this species richness."],
      ["The buildup of a substance in one organism", null],
    ],
    "C",
    "The organism takes in the substance faster than it can get rid of it.",
    "“Accumulate” means to collect.",
  ),
  question(
    "two",
    1,
    "medium",
    "A 12-year-old bass has more mercury than a 2-year-old bass from the same lake. What does this show?",
    [
      ["Bioaccumulation, because it built up over time", null],
      [
        "Biomagnification, because bass are predators",
        "Two fish of the same species do not form a food chain.",
      ],
      ["Eutrophication, because the lake has nutrients", "Mercury is not a nutrient."],
      [
        "Acidification, because the older fish is sour",
        "This has nothing to do with acid.",
      ],
    ],
    "B",
    "The older fish has eaten contaminated food for more years.",
    "Is this about one animal over time or about a chain?",
  ),
  question(
    "effects",
    1,
    "medium",
    "How did DDT harm the populations of eagles and ospreys?",
    [
      ["It killed the fish that they ate.", "The fish survived and carried the DDT."],
      ["It made the birds lose their sight.", "This was not the main effect."],
      ["It made their eggshells thin.", null],
      [
        "It destroyed the trees where they nested.",
        "DDT does not harm trees in this way.",
      ],
    ],
    "A",
    "The eggs broke before they could hatch, so few young birds were raised.",
    "What happened to the eggs?",
  ),
  question(
    "two",
    5,
    "medium",
    "Which prediction do the data support?",
    [
      [
        "A minnow that eats only algae will have more mercury than a pike.",
        "Minnows are lower in the chain than pike.",
      ],
      ["Algae are harmed most by the mercury.", "They have the least."],
      ["Mercury is highest in the water fleas.", "They have 0.01 ppm."],
      ["An animal that eats eagles would have more than 3 ppm.", null],
    ],
    "A",
    "Mercury rises at each level, so the next level would be higher still.",
    "What pattern do you see as you go up the chain?",
    chain,
  ),
  question(
    "two",
    6,
    "medium",
    "How many times as much mercury do the pike have as the algae?",
    [
      ["0.598 times", "This is the difference in ppm."],
      ["300 times", null],
      ["7.5 times", "This compares pike with minnows."],
      ["1,500 times", "This compares eagles with algae."],
    ],
    "A",
    "0.60 ÷ 0.002 = 300.",
    "Divide the value for pike by the value for algae.",
    chain,
  ),
  question(
    "effects",
    7,
    "medium",
    "Which advice would best protect a pregnant woman from mercury?",
    [
      [
        "Eat no seafood of any kind.",
        "Fish has important nutrients, and some kinds have little mercury.",
      ],
      ["Eat only the largest fish.", "These have the most."],
      ["Eat small fish and not large predators.", null],
      ["Cook the fish longer.", "Cooking does not remove mercury."],
    ],
    "B",
    "Fish low in the food chain, such as sardines, have far less mercury than swordfish or shark.",
    "Where in the food chain is mercury lowest?",
  ),
  question(
    "two",
    4,
    "hard",
    "A scientist thinks that a new chemical biomagnifies in a marsh. Which result would show that this is wrong?",
    [
      ["The level is the same in grass, mice, and hawks.", null],
      ["The level in hawks is ten times the level in mice.", "This supports the idea."],
      ["The level in mice is higher than in grass.", "This supports the idea too."],
      [
        "The chemical is found in every organism.",
        "This could be true if it biomagnifies.",
      ],
    ],
    "D",
    "If the chemical biomagnified, its level would rise from grass to mice to hawks.",
    "What pattern does biomagnification predict?",
  ),
]);
