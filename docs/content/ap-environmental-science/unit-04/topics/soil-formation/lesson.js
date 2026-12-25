import { image, lesson as build, order, section, table } from "../../../kit.js";

export const lesson = build("4.2", {
  summary: "How rock becomes soil, what its layers are, and how it is lost.",
  minutes: 9,
  learningGoals: ["ERT-4.B Describe the characteristics and formation of soil."],
  bigIdea:
    "Soil takes centuries to form and can wash away in one storm. Nearly all our food depends on the top few centimeters.",
  context:
    "The rock that rises at plate boundaries does not stay rock. Weather and living things slowly turn it into soil.",
  sections: [
    section(
      "from-rock-to-soil",
      "Break, move, settle, and mix.",
      [
        "Soil starts as parent material, such as bedrock. Weathering breaks it into small pieces. Physical weathering cracks it, as when water freezes in a gap. Chemical weathering changes its minerals, as when acid in rain dissolves limestone. Biological weathering is the work of living things, such as roots.",
        order(
          "From bare rock to deep soil",
          "Put the stages in order.",
          [
            "Bedrock is exposed at the surface",
            "Weathering breaks the rock into small pieces",
            "Lichens and small plants begin to grow",
            "Dead plants decay and add organic matter",
            "Water carries minerals down, and layers form",
          ],
          "A few centimeters of topsoil can take hundreds of years to form.",
        ),
        "Five things control how soil forms: parent material, climate, living things, the slope of the land, and time. Soil forms fastest where it is warm and wet, and it is thin on steep slopes, because it washes off.",
      ],
      "Weathering + organic matter + time = soil.",
    ),
    section(
      "horizons",
      "Read the layers.",
      [
        image(
          "soil-horizons",
          "A cut through soil with six layers. From the top: O, leaves and organic matter; A, topsoil with humus; E, a pale layer where minerals were washed down; B, subsoil where minerals collect; C, broken parent rock; R, solid rock. Plant roots are mostly in O and A.",
          "Soil horizons from the surface down to rock, drawn by Page One.",
          [
            "Why are most of the roots in the O and A horizons?",
            "Decaying plants and animals release nutrients there. The lower layers have less organic matter and less air.",
          ],
        ),
        table(
          "The horizons",
          ["Horizon", "What it is", "Clue"],
          [
            [
              "O",
              "Organic matter: leaves, needles, and decaying things",
              "O is for organic",
            ],
            ["A", "Topsoil: minerals mixed with humus", "Dark, and the best for crops"],
            ["E", "Minerals have been leached out", "Pale. Not all soils have it"],
            ["B", "Minerals from above collect here", "B is below"],
            ["C", "Pieces of parent material", "C is for chunks"],
          ],
        ),
      ],
      "From the top: O, A, E, B, C, and then rock.",
    ),
    section(
      "erosion",
      "Easy to lose, slow to replace.",
      [
        "Erosion is the movement of soil by wind and water. It is natural, but bare ground speeds it up. Plowing, overgrazing, and cutting down forests all remove the plants whose roots hold the soil.",
        "Soil that washes into a stream makes the water cloudy and carries nutrients with it. Healthy soil does the opposite. Water that soaks through it is filtered. So protecting soil also protects water.",
        [
          "Keep it covered",
          "Most ways to prevent erosion follow one idea: do not leave soil bare. Farmers plant cover crops, leave stems in the field, and plant rows of trees to slow the wind.",
        ],
      ],
      "Plants hold soil. Soil cleans water.",
    ),
  ],
  terms: {
    "Parent material": "The rock or deposit from which soil forms.",
    Weathering:
      "The breaking down of rock by physical, chemical, or biological processes.",
    "Soil horizon": "A layer of soil with its own composition and look.",
    Humus: "Dark, decayed organic matter in soil.",
    Leaching: "The washing of minerals downward by water.",
    Erosion: "The movement of soil or rock by wind or water.",
    Topsoil: "The A horizon, a mix of minerals and humus in which most roots grow.",
  },
  connections: [
    {
      type: "Common mistake",
      title: "Weathering and erosion",
      body: "Weathering breaks rock where it is. Erosion carries the pieces away. A cracked boulder is weathered. A muddy river is erosion.",
      transferQuestion:
        "A farmer loses 2 cm of topsoil in 10 years. If 2 cm takes 400 years to form, how many times faster is it being lost than made?",
      feedback: "400 ÷ 10 = 40 times faster.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
