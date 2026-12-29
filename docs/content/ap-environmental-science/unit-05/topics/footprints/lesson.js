import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.11", {
  summary:
    "How much land and sea does it take to feed, warm, and clean up after you? The answer can be measured in hectares.",
  minutes: 5,
  learningGoals: ["EIN-2.N Explain the variables measured in an ecological footprint."],
  bigIdea:
    "An ecological footprint compares what people take and throw away with what the land and sea can supply.",
  context:
    "This is a short topic with one main skill: read a table of footprints, and say what makes one larger.",
  sections: [
    section(
      "measure",
      "What it measures",
      [
        "An ecological footprint is the area of land and water that a person or a society needs to supply its resources and take in its waste. It is measured in global hectares.",
        table(
          "What goes into it",
          ["Part", "What makes it larger"],
          [
            ["Cropland", "eating more, and wasting food"],
            ["Grazing land", "eating more beef and lamb"],
            ["Forest", "using more paper and wood"],
            ["Fishing grounds", "eating more fish"],
            ["Built-up land", "larger homes and more roads"],
            ["Land to absorb carbon", "burning more fossil fuel"],
          ],
        ),
        [
          "It is not the same as a carbon footprint",
          "A carbon footprint counts only greenhouse gases, in tons. An ecological footprint counts all of the parts above, in area. In rich countries, carbon is the largest part.",
        ],
      ],
      "Resources in, waste out, all measured as area.",
    ),
    section(
      "compare",
      "Compare supply and demand",
      [
        "Biocapacity is the area that is able to supply resources and absorb waste. To find how many Earths a way of life would need, divide the footprint by the biocapacity for each person on Earth. A footprint of 6 hectares with 1.5 available for each person gives 6 ÷ 1.5 = 4 Earths.",
        sort(
          "Larger or smaller?",
          "How would each change affect a person’s footprint?",
          ["Larger", "Smaller"],
          [
            ["Replacing beef with beans", 1, "Less land is needed for grazing and feed."],
            [
              "Moving to a larger house far from work",
              0,
              "It takes more energy to heat and more fuel to reach.",
            ],
            [
              "Flying across the ocean twice a year",
              0,
              "Jet fuel adds a great deal of carbon.",
            ],
            [
              "Repairing a phone and not buying a new one",
              1,
              "Fewer materials are mined, and less is thrown away.",
            ],
          ],
        ),
        "A country’s total depends on its population too. A poor country with many people may have a large total and a small footprint for each person.",
      ],
      "Footprint ÷ biocapacity = Earths needed.",
    ),
  ],
  terms: {
    "Ecological footprint":
      "The area of land and water needed to supply the resources and take in the waste of a person or a society.",
    Biocapacity: "The area that is able to supply resources and absorb waste.",
    "Carbon footprint":
      "The total greenhouse gas emissions caused by a person, a product, or a society.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Total or per person?",
      body: "Country A has 300 million people and a footprint of 8 ha for each. Country B has 1,400 million people and a footprint of 1.2 ha for each. (These figures are for practice.)",
      transferQuestion:
        "Which has the larger total footprint? Which would you ask to change its habits first, and why?",
      feedback:
        "A: 300 × 8 = 2,400 million ha. B: 1,400 × 1.2 = 1,680 million ha. A is larger in total and for each person. It is reasonable to ask A first, because each person there uses more than six times as much.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
