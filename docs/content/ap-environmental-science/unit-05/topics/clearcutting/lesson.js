import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("5.2", {
  summary:
    "Cutting every tree at once is the cheapest way to harvest a forest. The stream below pays part of the bill.",
  minutes: 6,
  learningGoals: ["EIN-2.B Describe the effect of clearcutting on forests."],
  bigIdea:
    "Trees hold soil, shade water, slow rain, and store carbon. When they all go at once, all four services stop.",
  context:
    "In Unit 2, you listed the services that an ecosystem provides. Here is what happens when they are removed.",
  sections: [
    section(
      "what",
      "What it is, and why companies do it",
      [
        image(
          "rondonia",
          "A photograph from space of dark green forest cut by long pale strips and blocks of cleared land that branch from roads.",
          "Cleared land in Rondônia, Brazil, seen from the space shuttle in 1992. NASA, public domain.",
          [
            "What do you notice about where the forest has been cut?",
            "The cleared strips follow the roads. A road lets people bring machines in and carry wood and crops out, so clearing spreads from it.",
          ],
        ),
        "In clearcutting, all or nearly all of the trees in an area are cut at the same time. It needs fewer roads and less labor for each tree, so it is the cheapest way to harvest wood. It also lets full sun reach the ground, which helps some trees, such as Douglas fir, to grow back.",
      ],
      "Every tree at once: cheap, fast, and rough on the land.",
    ),
    section(
      "effects",
      "What happens next",
      [
        table(
          "What the trees were doing",
          ["The trees", "Without them"],
          [
            ["held soil with their roots", "soil erodes and fills streams with sediment"],
            ["shaded the soil and the stream", "soil and water become warmer"],
            [
              "slowed rain and drank from the soil",
              "more water runs off, and floods increase",
            ],
            [
              "stored carbon and absorbed pollutants",
              "carbon dioxide returns to the air when wood burns or rots",
            ],
            ["gave shelter and food", "habitats are lost or broken into pieces"],
          ],
        ),
        order(
          "From saw to fish",
          "Trout live in cold, clear water. Put the chain in order.",
          [
            "The trees beside a stream are cut.",
            "Sunlight reaches the water.",
            "The water becomes warmer.",
            "Warm water holds less dissolved oxygen.",
            "Trout have too little oxygen and die or leave.",
          ],
          "This chain uses a fact that you will need again in Unit 8: warm water holds less oxygen than cold water does.",
        ),
      ],
      "Hotter, muddier, and wetter, with more carbon in the air.",
    ),
    section(
      "floods",
      "A mistake that costs points",
      [
        [
          "More floods, not fewer",
          "Some students write that clearing the land “gives water more room to soak in.” It does the reverse. Without leaves and roots, rain hits bare soil and runs off. Clearcutting increases floods.",
        ],
        "Not all harvesting is alike. In selective cutting, workers take some of the trees and leave the rest to hold the soil. It costs more, and it does less harm. You will compare methods in Topic 5.17.",
      ],
      "Fewer trees, more runoff, bigger floods.",
    ),
  ],
  terms: {
    Clearcutting:
      "The cutting of all or nearly all of the trees in an area at the same time.",
    "Selective cutting": "The cutting of only some of the trees in a forest.",
    Deforestation:
      "The removal of a forest so that the land is used for something else or stays bare.",
  },
  connections: [
    {
      type: "Case study",
      title: "Two valleys in New Hampshire",
      body: "In 1965, scientists at Hubbard Brook cut all of the trees in one small valley, kept plants from growing back for three years, and left a similar valley alone. In the first year, about 40% more water flowed out of the cut valley than expected, and its stream carried far more nitrate.",
      transferQuestion: "Why did the scientists need the valley that they left alone?",
      feedback:
        "It was the control. Rainfall changes from year to year, so they needed a valley with the same weather and with its trees. The difference between the two valleys could then be linked to the cutting.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5", "princeton-7", "hubbard"],
});
