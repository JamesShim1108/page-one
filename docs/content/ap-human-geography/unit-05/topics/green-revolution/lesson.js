import { lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("5.5", {
  summary: "New seeds saved many people from famine. They also came with a bill.",
  minutes: 7,
  learningGoals: [
    "SPS-5.D Explain the consequences of the Green Revolution on food supply and the environment in the developing world.",
  ],
  bigIdea:
    "The Green Revolution grew far more food on the same land, at a cost to the soil, the water, and some of the farmers.",
  context:
    "In the 1960s, many experts expected famine in India. This is the story of why most of it did not happen.",
  sections: [
    section(
      "package",
      "A package and not only a seed",
      [
        "In Mexico, a scientist named Norman Borlaug bred a short, strong kind of wheat that could carry a heavy head of grain. Others did the same for rice in the Philippines. From the mid-1960s, the seeds spread to India, Pakistan, and beyond.",
        "The new seeds did not work alone. They needed fertilizer, pesticides, and a steady supply of water, and machines helped. This whole package is what made the Green Revolution.",
        [
          "Green does not mean organic",
          "The name has nothing to do with caring for the environment. It means green fields of grain.",
        ],
      ],
      "High-yield seeds, chemicals, and machines.",
    ),
    section(
      "gains",
      "What was gained",
      [
        "Harvests of wheat and rice doubled and more in much of Asia. India, which had imported grain, grew enough to feed itself. Food prices fell, and this helped poor people in cities. Less wild land had to be plowed than would have been needed with the old seeds.",
      ],
      "More food from the same land.",
    ),
    section(
      "costs",
      "What it cost",
      [
        sort(
          "Gain or cost?",
          "Sort each result of the Green Revolution.",
          ["Gain", "Cost to the environment", "Cost to people"],
          [
            [
              "Wells are pumped until the water table falls.",
              1,
              "This is happening in the Punjab.",
            ],
            ["Food costs less in the cities.", 0, "Poor families can buy more."],
            [
              "Small farmers borrow money for seeds and fall into debt.",
              2,
              "The package has to be bought every year.",
            ],
            ["Fertilizer runs off into rivers.", 1, "Algae grow, and fish may die."],
            ["A few kinds of wheat replace many local ones.", 1, "Biodiversity falls."],
            [
              "A country no longer needs to import grain.",
              0,
              "India is the usual example.",
            ],
          ],
        ),
        "Africa south of the Sahara gained the least. The new seeds were for wheat and rice, and many Africans grew millet, sorghum, and cassava. There was less irrigation, and there were fewer roads to bring in fertilizer.",
        [
          "It did not end hunger",
          "There is enough food in the world to feed everyone. People go hungry mostly because they are poor or because war or bad roads keep the food away.",
        ],
      ],
      "Water, soil, variety, and debt.",
    ),
  ],
  terms: {
    "Green Revolution":
      "The spread, from the 1960s, of high-yield seeds, chemicals, and machines to farms in the developing world.",
    "High-yield variety":
      "A kind of seed that was bred to produce much more grain per acre.",
    Pesticide: "A chemical that kills insects or other pests.",
    Biodiversity: "The variety of living things in an area.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Both sides, one place",
      body: "A question asks you to explain ONE positive and ONE negative consequence of the Green Revolution.",
      transferQuestion: "Write two sentences about India that would earn both points.",
      feedback:
        "“High-yield wheat greatly raised harvests, so India no longer had to import most of its grain. However, farmers in the Punjab pumped so much water for the new crops that the water table fell, which threatens farming there.” Each sentence has a cause, an effect, and a place.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
