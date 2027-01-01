// Free-response practice in the AP Environmental Science format (Question 1: design an
// investigation). Data are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(4, 1, {
    title: "What keeps soil on a hillside?",
    headline:
      "Interpret an experiment on erosion, improve its design, and relate it to a river.",
    kind: "Design an investigation",
    prompt:
      "Students want to know how ground cover affects erosion. They fill three identical trays with 5.0 kg of the same soil and set each at a slope of 15°. One tray is left bare, one is covered with dead leaves, and one has living grass. The students pour 2.0 L of water on each tray at the same speed, collect the water that runs off, and measure the mass of the soil in it.",
    blocks: [
      table(
        "Results of one trial (hypothetical data)",
        ["Cover", "Runoff (L)", "Soil lost (g)"],
        [
          ["Bare soil", "1.5", "240"],
          ["Dead leaves", "1.0", "60"],
          ["Living grass", "0.6", "12"],
        ],
      ),
    ],
    parts: [
      {
        id: "a1",
        ask: "Identify the independent variable in the experiment.",
        points: [
          ["Independent variable", "Earn the point for the type of ground cover."],
        ],
        answer: "The independent variable is the type of ground cover.",
        review: ["4.2", "erosion", "Erosion"],
      },
      {
        id: "a2",
        ask: "Identify one variable that the students kept constant.",
        points: [
          [
            "Constant",
            "Earn the point for the slope, the mass or type of soil, the volume of water, the speed of pouring, or the type of tray.",
          ],
        ],
        answer: "The students kept the slope constant at 15° for each tray.",
        review: ["4.2", "erosion", "Erosion"],
      },
      {
        id: "a3",
        ask: "Describe one change to the experiment that would make the results more reliable.",
        points: [
          [
            "Improvement",
            "Earn the point for repeating each setup several times, or for using more trays for each cover, and finding the mean.",
          ],
        ],
        answer:
          "The students could test five trays with each type of cover and find the mean, because a single trial could be affected by chance.",
        review: ["4.2", "erosion", "Erosion"],
      },
      {
        id: "a4",
        ask: "Identify the control group in the experiment.",
        points: [["Control group", "Earn the point for the tray of bare soil."]],
        answer: "The control group is the tray of bare soil, which has no cover.",
        review: ["4.2", "erosion", "Erosion"],
      },
      {
        id: "b1",
        ask: "Calculate the percent decrease in soil lost when bare soil is replaced by living grass. Show your work.",
        points: [
          ["Setup", "Earn the point for (240 − 12) ÷ 240 × 100%."],
          ["Answer", "Earn the point for 95%."],
        ],
        answer: "(240 − 12) ÷ 240 × 100% = 95%.",
        review: ["4.2", "erosion", "Erosion"],
      },
      {
        id: "b2",
        ask: "Describe the relationship between runoff and soil lost that is shown in the data.",
        points: [
          [
            "Relationship",
            "Earn the point for stating that the trays with more runoff lost more soil, with a reference to the data.",
          ],
        ],
        answer:
          "As runoff increased, so did the soil lost. The bare tray had the most of both, 1.5 L and 240 g, and the grass tray had the least of both, 0.6 L and 12 g.",
        review: ["4.6", "runoff-or-infiltration", "Runoff and infiltration"],
      },
      {
        id: "c",
        ask: "Explain how living grass reduces the amount of soil that is lost.",
        points: [
          [
            "Explanation",
            "Earn the point for a cause and its effect, such as roots that hold soil particles together or blades that slow the water so that more of it soaks in.",
          ],
        ],
        answer:
          "The roots of the grass hold the soil particles together. The blades also slow the water, so more of it soaks in and less is left to carry soil away.",
        review: ["4.2", "erosion", "Erosion"],
      },
      {
        id: "d1",
        ask: "The hillside is part of the watershed of a river. Describe one effect that heavy erosion on the hillside could have on organisms in the river.",
        points: [
          [
            "Effect",
            "Earn the point for a clear link, such as cloudy water that blocks sunlight for plants, sediment that covers eggs or clogs gills, or nutrients that cause algae to bloom.",
          ],
        ],
        answer:
          "Soil in the water makes it cloudy. Less sunlight reaches the plants in the river, so they carry out less photosynthesis and produce less food and oxygen for other organisms.",
        review: ["4.6", "what-it-is", "Watersheds"],
      },
      {
        id: "d2",
        ask: "Propose one practice that a farmer on this hillside could use to reduce erosion, other than planting grass on the entire field.",
        points: [
          [
            "Solution",
            "Earn the point for a realistic practice, such as cover crops, leaving stems after harvest, terraces, plowing along the contour, or a strip of trees beside the river.",
          ],
        ],
        answer:
          "The farmer could build terraces, which are flat steps cut into the slope. They slow the water and give it time to soak in.",
        review: ["4.2", "erosion", "Erosion"],
      },
    ],
    alternate:
      "In (b) (i), you can also find that 12 ÷ 240 = 5% of the soil loss remains, so the decrease is 95%.",
    errors: [
      "Naming the soil lost as the independent variable. It is what the students measured, so it is the dependent variable.",
      "Dividing by 12 in part (b) (i). A percent decrease uses the starting value.",
      "Writing only “the roots help” in part (c). Explain what the roots do.",
      "Answering part (d) (i) with an effect on the hillside and not on the river.",
    ],
  }),
];
