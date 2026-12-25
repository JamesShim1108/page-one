import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("4.6", {
  summary: "How to find an unknown amount by adding just enough of something you know.",
  minutes: 10,
  learningGoals: [
    "4.6.A Identify the equivalence point in a titration based on the amounts of the titrant and analyte.",
  ],
  bigIdea:
    "Add a solution of known concentration until it has reacted with all of the unknown. The volume you used tells you how much there was.",
  context:
    "A titration is stoichiometry with a buret. In Unit 8 you will follow the pH during one. Here you only need to know when it is finished.",
  sections: [
    section(
      "the-idea",
      "Known meets unknown.",
      [
        "The titrant is the solution of known concentration, in the buret. The analyte is the substance that you are measuring, in the flask. You add titrant slowly until the analyte is used up.",
        "At the equivalence point, the titrant that you have added is exactly enough to react with all of the analyte, in the ratio of the balanced equation.",
        graph(
          "Particles in the flask as 0.100 M NaOH is added to 25.0 mL of 0.120 M HCl",
          "Two straight lines. The amount of H⁺ falls from 3.0 millimoles to 0 at 30 mL and stays there. The amount of OH⁻ left over is 0 until 30 mL and then rises.",
          [0, 50],
          [0, 3.5],
          {
            axisLabels: { x: "NaOH added (mL)", y: "millimoles" },
            ticks: { x: 10, y: 0.5 },
            functions: [
              {
                expr: "3 - 0.1x",
                domain: [0, 30],
                label: "H⁺",
                labelAt: 12,
                labelPosition: "ne",
              },
              {
                expr: "0.1x - 3",
                domain: [30, 50],
                label: "OH⁻ left over",
                labelAt: 43,
                labelPosition: "nw",
                color: 2,
                dashed: true,
              },
            ],
            points: [{ at: [30, 0], label: "equivalence point", position: "nw" }],
          },
        ),
        "Up to 30.0 mL, every OH⁻ is used as soon as it is added. After that there is no H⁺ left to react with, and OH⁻ builds up.",
        [
          "Equivalence point and endpoint",
          "The equivalence point is about moles. The endpoint is what you see, usually a color change of an indicator. A good indicator changes color very close to the equivalence point.",
        ],
      ],
      "Equivalence point: the moles match. Endpoint: the color changes.",
    ),
    section(
      "the-calculation",
      "From volume to concentration.",
      [
        order(
          "25.0 mL of HCl needs 30.0 mL of 0.100 M NaOH",
          "HCl + NaOH → NaCl + H₂O. Put the steps in order.",
          [
            "Moles of titrant: 0.0300 L × 0.100 M = 0.00300 mol NaOH",
            "Use the ratio: 1 HCl to 1 NaOH, so 0.00300 mol HCl",
            "Divide by the volume of the sample: 0.00300 mol ÷ 0.0250 L",
            "Concentration of HCl: 0.120 M",
          ],
          "Divide by the volume of the analyte and not by the volume of the titrant.",
        ),
        "If the ratio is not 1 to 1, the middle step matters. For H₂SO₄ + 2NaOH → Na₂SO₄ + 2H₂O, 0.00400 mol of NaOH reacts with only 0.00200 mol of H₂SO₄.",
        sort(
          "Too high, too low, or no effect?",
          "How does each mistake change the calculated concentration of the acid in the flask?",
          ["Too high", "Too low", "No effect"],
          [
            [
              "You add base well past the endpoint.",
              0,
              "The volume of titrant is too large, so the acid seems more concentrated.",
            ],
            [
              "You rinse the flask with water before you add the acid.",
              2,
              "The moles of acid in the flask do not change.",
            ],
            [
              "You spill some of the acid from the flask before you begin.",
              1,
              "Less acid is left, so less base is needed.",
            ],
            [
              "You rinse the buret with water, and some water stays in it.",
              0,
              "The base is diluted, so you need more of it.",
            ],
          ],
        ),
      ],
      "M × L of the titrant → mole ratio → divide by liters of the analyte.",
    ),
  ],
  terms: {
    Titration:
      "A way to find an unknown amount by reacting it with a solution of known concentration.",
    Titrant: "The solution of known concentration that is added.",
    Analyte: "The substance whose amount is being measured.",
    "Equivalence point":
      "The point at which the titrant has reacted with all of the analyte.",
    Endpoint: "The point at which a visible change, such as a color change, happens.",
    Indicator: "A substance that changes color near the equivalence point.",
  },
  connections: [
    {
      type: "Lab",
      title: "Slow down near the end",
      body: "Close to the endpoint, add one drop at a time and swirl. A drop is about 0.05 mL. Repeat the titration until two volumes agree closely, and leave out the first rough trial.",
      transferQuestion:
        "20.0 mL of H₂SO₄ needs 40.0 mL of 0.100 M NaOH. What is the concentration of the acid?",
      feedback:
        "0.0400 L × 0.100 M = 0.00400 mol NaOH. Half as much acid reacts, 0.00200 mol. 0.00200 ÷ 0.0200 L = 0.100 M.",
    },
  ],
  sourceIds: ["fiveable-4", "albert-4"],
});
