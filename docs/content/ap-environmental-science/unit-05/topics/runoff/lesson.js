import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("5.13", {
  summary: "A city can be built to work more like a sponge and less like a slide.",
  minutes: 5,
  learningGoals: [
    "STB-1.B Describe methods for mitigating problems related to urban runoff.",
  ],
  bigIdea:
    "To reduce urban runoff, give the rain more places to soak in and pave less of the land.",
  context:
    "This topic answers the problems in 5.10. The suggested skill is about research methods, so expect an experiment.",
  sections: [
    section(
      "methods",
      "Four methods",
      [
        table(
          "How each one helps",
          ["Method", "How it reduces runoff"],
          [
            ["Permeable pavement", "has gaps that let water through to the soil"],
            ["Planting trees", "leaves catch rain, and roots open the soil"],
            ["Public transport", "fewer cars need fewer roads and parking lots"],
            [
              "Building up, not out",
              "the same homes have a smaller roof area and less pavement",
            ],
          ],
        ),
        "The last two surprise people. A train does not soak up rain. But if 500 people take it, a city can turn a parking lot into a park.",
        sort(
          "Direct or indirect?",
          "Does each method let water in, or does it reduce the need for pavement?",
          ["Lets water in", "Less pavement needed"],
          [
            [
              "A rain garden beside a street",
              0,
              "Plants and loose soil take in water from the road.",
            ],
            ["A new bus line", 1, "Fewer cars need fewer lanes and parking spaces."],
            ["Bricks set in sand", 0, "Water passes between the bricks."],
            [
              "A tower in place of 40 separate houses",
              1,
              "One roof and one driveway replace 40 of each.",
            ],
          ],
        ),
      ],
      "Let it in, or pave less.",
    ),
    section(
      "test",
      "Test it like a scientist",
      [
        "Suppose that a city wants to know whether permeable pavement works. It paves one lot with each material, side by side. After each storm, it measures the water that runs off.",
        table(
          "Parts of the experiment",
          ["Part", "In this study"],
          [
            ["Independent variable", "kind of pavement"],
            ["Dependent variable", "volume of runoff"],
            [
              "Held constant",
              "size, slope, and soil of the lots, and the rain that falls on them",
            ],
            ["Control", "the lot with traditional pavement"],
          ],
        ),
        [
          "Side by side matters",
          "If the city measured one lot in spring and the other in fall, different storms could explain the results. Two lots in the same place get the same rain.",
        ],
      ],
      "Change one thing, and keep the storm the same.",
    ),
  ],
  terms: {
    "Permeable pavement": "Pavement with gaps that let water pass through to the soil.",
    "Rain garden": "A low, planted area that collects runoff and lets it soak in.",
    Mitigation: "Action that makes a problem smaller.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Calculate the change",
      body: "Before a project, a street sent 240 m³ of runoff into a creek during a storm. After trees and rain gardens were added, a storm of the same size sent 150 m³.",
      transferQuestion: "What is the percent change? What else might explain it?",
      feedback:
        "(150 − 240) ÷ 240 × 100 = −37.5%, a decrease of 37.5%. If the soil was drier before the second storm, more water would have soaked in without any trees. A similar street with no project would show how much of the change came from the project.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
