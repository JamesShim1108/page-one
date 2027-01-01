import { bank as build, question, stimulus, table } from "../../../kit.js";

const plots = stimulus(
  table(
    "Plants of each species in two plots (data made up for practice)",
    ["Species", "Plot 1", "Plot 2"],
    [
      ["Clover", "25", "91"],
      ["Yarrow", "25", "3"],
      ["Aster", "25", "3"],
      ["Fescue", "25", "3"],
      ["Total", "100", "100"],
    ],
  ),
);
const barnacles = stimulus(
  table(
    "Percent of the lower rocks covered by barnacle A (data made up for practice)",
    ["Treatment", "Cover by barnacle A (%) ±2 SE"],
    [
      ["Barnacle B present", "4 ±2"],
      ["Barnacle B removed", "68 ±8"],
    ],
  ),
);

export const bank = build("8.5", [
  question(
    "pairs",
    1,
    "easy",
    "A tick feeds on the blood of a dog. What type of relationship is this?",
    [
      ["Mutualism", "The dog is harmed."],
      ["Parasitism", null],
      ["Commensalism", "The dog is affected."],
      ["Competition", "The two do not want the same resource."],
    ],
    "A",
    "The tick gains, and the dog loses. The tick lives on its host and does not usually kill it.",
    "Write + or − for each one.",
  ),
  question(
    "pairs",
    1,
    "easy",
    "Bees feed on the nectar of flowers and carry pollen between them. What type of relationship is this?",
    [
      ["Predation", "Bees do not kill the flowers."],
      ["Parasitism", "The flowers are helped."],
      ["Commensalism", "Both sides are affected."],
      ["Mutualism", null],
    ],
    "B",
    "Both gain. The bees receive food, and the plants are pollinated.",
    "+ for the bee, and what for the plant?",
  ),
  question(
    "index",
    1,
    "easy",
    "Which two factors affect the diversity of a community?",
    [
      ["The number of species and how evenly they are spread", null],
      [
        "The temperature and the amount of rain",
        "These may affect diversity, but they are not what it measures.",
      ],
      [
        "The number of predators and the number of prey that they eat",
        "Diversity covers all of the species.",
      ],
      ["The age and the size of the animals", "These are not part of species diversity."],
    ],
    "C",
    "Ten species with ten of each are more diverse than ten species of which one constitutes nearly all.",
    "Would you call a forest diverse if 99 of 100 trees were pines?",
  ),
  question(
    "cascade",
    1,
    "medium",
    "Five types of warblers feed in the same spruce trees, but each hunts in a different part of the tree. What is this called?",
    [
      ["A trophic cascade", "This is a chain of effects through feeding levels."],
      ["Mutualism", "The birds do not help each other."],
      ["Niche partitioning", null],
      ["Commensalism", "This is one that gains while the other is not affected."],
    ],
    "A",
    "By using different parts of the tree, the species compete less and can live together.",
    "They have divided up, or partitioned, something.",
  ),
  question(
    "index",
    5,
    "medium",
    "Calculate Simpson’s diversity index for plot 1.",
    [
      ["0.25", "This is the sum of the squares. Subtract it from 1."],
      ["1.00", "This would be possible only with endless species."],
      ["0.50", "Square each share first, and then add."],
      ["0.75", null],
    ],
    "B",
    "Each share is 25 ÷ 100 = 0.25. The sum of the squares is 4 × 0.0625 = 0.25. 1 − 0.25 = 0.75.",
    "Find each share, square it, add the squares, and subtract from 1.",
    plots,
  ),
  question(
    "index",
    5,
    "medium",
    "Which plot is more diverse, and why?",
    [
      [
        "Plot 2, because it has one very successful species",
        "This lowers the diversity.",
      ],
      ["Plot 1, because its species are more evenly spread", null],
      [
        "They are equal, because both have 100 plants",
        "The total does not decide the diversity.",
      ],
      [
        "They are equal, because both have the same four species",
        "The numbers in each species matter as well.",
      ],
    ],
    "C",
    "Plot 1 has an index of 0.75. In plot 2, the sum of the squares is about 0.83, so the index is about 0.17.",
    "Both have four species. In which one would two random plants more often be different?",
    plots,
  ),
  question(
    "cascade",
    6,
    "medium",
    "Sea otters eat sea urchins, and sea urchins eat kelp. What would most likely happen if the otters disappeared?",
    [
      [
        "Kelp would increase, because fewer animals disturb it.",
        "The otters do not harm kelp.",
      ],
      ["Urchins would decrease, because they need otters.", "Otters eat them."],
      ["Urchins would increase, and kelp would decrease.", null],
      [
        "Nothing would change, because otters do not eat kelp.",
        "Otters affect it through the urchins.",
      ],
    ],
    "A",
    "With no otters, urchins multiply and eat the kelp. This is a trophic cascade.",
    "Go one step at a time: otters, then urchins, then kelp.",
  ),
  question(
    "pairs",
    5,
    "hard",
    "What does the experiment show about barnacle A?",
    [
      ["Competition keeps it off the lower rocks.", null],
      ["It is helped by barnacle B.", "It did better without it."],
      [
        "It lives only where there is no water.",
        "The information provided does not support this.",
      ],
      [
        "It cannot live on the lower rocks at any time of year.",
        "It did so when barnacle B was removed.",
      ],
    ],
    "B",
    "When barnacle B was removed, barnacle A covered 68% of the lower rocks. It can live there but is usually pushed out.",
    "What changed for barnacle A when the other one was gone?",
    barnacles,
  ),
  question(
    "pairs",
    5,
    "hard",
    "How do the error bars support the claim that removing barnacle B affected barnacle A on the lower rocks?",
    [
      ["They show that the two means are equal.", "The means are 4 and 68."],
      ["The ranges, 2 to 6 and 60 to 76, do not overlap.", null],
      ["They prove that nothing else could be the cause.", "Error bars cannot do this."],
      ["They show that barnacle B is larger.", "Size was not measured."],
    ],
    "A",
    "When the ranges (±2 SE) do not overlap, the difference is probably not due to chance.",
    "Work out the lowest and highest value for each mean.",
    barnacles,
  ),
  question(
    "cascade",
    6,
    "hard",
    "A snowshoe hare population rises and falls about every ten years. The lynx, which eat them, rise and fall as well, but a little later. Why is there a delay?",
    [
      ["Lynx are born later in the day.", "This is unrelated to the cycle."],
      ["Hares eat lynx when lynx are few.", "Hares eat plants."],
      ["Lynx and hares have the same food.", "Lynx eat hares."],
      ["It takes time for more food to become more lynx.", null],
    ],
    "C",
    "When there are many hares, more lynx survive and have young. By then, the hares are already being eaten faster.",
    "What has to happen between “more hares” and “more lynx”?",
  ),
]);
