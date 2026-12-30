// Free-response practice in the AP Biology format: one long question (9 points) and one
// short one (4 points). Keys are checked in tests/frq.test.mjs.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(2, 1, {
    title: "Potatoes in sugar water",
    headline:
      "Interpret an osmosis experiment, calculate a water potential, and justify a prediction.",
    kind: "Long question",
    prompt:
      "Students cut pieces of potato, weighed them, and placed groups of six in sucrose solutions in open beakers at 27 °C. After 24 hours, they weighed the pieces again. (The data are hypothetical.)",
    blocks: [
      table(
        "Change in mass of potato pieces",
        ["Sucrose (M)", "Mean change in mass (%)", "±2 SE"],
        [
          ["0.0", "+20", "3"],
          ["0.2", "+8", "2"],
          ["0.4", "0", "2"],
          ["0.6", "−9", "3"],
          ["0.8", "−16", "2"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe how water moves by osmosis, in terms of water potential.",
        points: [
          [
            "Osmosis",
            "Earn the point for stating that water moves across a selectively permeable membrane from higher to lower water potential.",
          ],
        ],
        answer:
          "Water moves across a selectively permeable membrane from an area of higher water potential to an area of lower water potential.",
        review: ["2.7", "water-potential", "Water potential"],
      },
      {
        id: "b1",
        ask: "Identify the independent variable and the dependent variable.",
        points: [
          ["Independent variable", "Earn the point for the concentration of sucrose."],
          ["Dependent variable", "Earn the point for the percent change in mass."],
        ],
        answer:
          "The independent variable is the concentration of sucrose. The dependent variable is the percent change in the mass of the potato pieces.",
        review: ["2.7", "solute-potential", "Find the solute potential"],
      },
      {
        id: "b2",
        ask: "Explain why the students used the percent change in mass and not the change in grams.",
        points: [
          [
            "Percent change",
            "Earn the point for stating that the pieces had different starting masses, so a percent allows a fair comparison.",
          ],
        ],
        answer:
          "The pieces did not all start with the same mass. A large piece could gain more grams than a small one only because it is large. A percent lets the students compare them fairly.",
        review: ["2.7", "solute-potential", "Find the solute potential"],
      },
      {
        id: "c1",
        ask: "Identify the concentration of sucrose that is isotonic to the potato cells.",
        points: [["Isotonic point", "Earn the point for 0.4 M."]],
        answer: "0.4 M, because the mean change in mass was 0.",
        review: ["2.7", "solute-potential", "Find the solute potential"],
      },
      {
        id: "c2",
        ask: "Calculate the water potential of the potato cells. Use Ψs = −iCRT and R = 0.0831 L·bar/(mol·K). Show your work.",
        points: [
          [
            "Calculation",
            "Earn the point for −10.0 bars (−9.97), with work that uses i = 1, 0.4 M, and 300 K.",
          ],
        ],
        answer:
          "In the isotonic solution, the potato and the solution have the same water potential. The beaker is open, so Ψp = 0. Ψ = Ψs = −(1)(0.4)(0.0831)(300) = −9.97, or about −10.0 bars.",
        review: ["2.7", "solute-potential", "Find the solute potential"],
      },
      {
        id: "d1",
        ask: "Predict the direction of net water movement for a potato piece in 0.5 M sucrose.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that water will leave the potato cells.",
          ],
        ],
        answer: "Water will move out of the potato cells and into the solution.",
        review: ["2.7", "tonicity", "Hyper, hypo, iso"],
      },
      {
        id: "d2",
        ask: "Justify your prediction.",
        points: [
          [
            "Comparison",
            "Earn the point for stating that a 0.5 M solution is hypertonic to the cells, or has a lower water potential than they do.",
          ],
          [
            "Reasoning",
            "Earn the point for linking the comparison to the movement: water moves toward the lower water potential, so it leaves the cells.",
          ],
        ],
        answer:
          "The cells are isotonic to 0.4 M sucrose. A 0.5 M solution has more solute, so its water potential is lower than that of the cells. Water moves from higher to lower water potential, so it leaves the cells. The data agree, because the pieces lost mass at 0.6 M.",
        review: ["2.7", "water-potential", "Water potential"],
      },
    ],
    alternate:
      "In (d2), you can use the numbers. The solute potential of 0.5 M sucrose at 300 K is about −12.5 bars, which is lower than the −10.0 bars of the cells.",
    errors: [
      "Stating that water moves “to where there is more water.” It moves toward the lower water potential.",
      "Using 27 for the temperature. The equation needs kelvins.",
      "Omitting the negative sign, or using i = 2 for sucrose.",
      "Writing “hypertonic” without stating what is compared with what.",
    ],
  }),
  frq(2, 2, {
    title: "A cell that cannot ship",
    headline: "Predict what happens to a cell when one organelle fails.",
    kind: "Short question",
    prompt:
      "Cells in the pancreas make digestive enzymes and release them into the small intestine. Scientists study a mutation that keeps vesicles from leaving the Golgi complex.",
    parts: [
      {
        id: "a",
        ask: "Describe the function of the rough endoplasmic reticulum in these cells.",
        points: [
          [
            "Function",
            "Earn the point for stating that its ribosomes build the enzymes, or that it makes and folds proteins that will be shipped.",
          ],
        ],
        answer:
          "Ribosomes on the rough ER build the digestive enzymes. The enzymes enter the ER, are folded, and are packed into vesicles.",
        review: ["2.1", "shipping", "The shipping line"],
      },
      {
        id: "b",
        ask: "Explain how the mutation would affect the release of enzymes from the cell.",
        points: [
          [
            "Effect",
            "Earn the point for explaining that no vesicles carry enzymes from the Golgi complex to the plasma membrane, so they cannot be released by exocytosis.",
          ],
        ],
        answer:
          "Vesicles normally carry the finished enzymes from the Golgi complex to the plasma membrane, where they are released by exocytosis. Without these vesicles, the enzymes remain in the cell and are not released.",
        review: ["2.5", "bulk", "Moving large cargo"],
      },
      {
        id: "c",
        ask: "Predict the effect of the mutation on the size of the Golgi complex in these cells.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that the Golgi complex would swell or become larger.",
          ],
        ],
        answer: "The Golgi complex would become larger.",
        review: ["2.1", "predict", "If it broke, what would happen?"],
      },
      {
        id: "d",
        ask: "Justify your prediction.",
        points: [
          [
            "Justification",
            "Earn the point for reasoning that vesicles still arrive from the ER and add membrane and proteins, but nothing leaves.",
          ],
        ],
        answer:
          "Vesicles from the ER go on arriving and joining the Golgi complex, which adds membrane and proteins to it. Since no vesicles leave, both build up.",
        review: ["2.1", "predict", "If it broke, what would happen?"],
      },
    ],
    alternate:
      "In (d), you could write about membrane only. Each vesicle that joins the Golgi complex adds membrane, and each one that leaves takes some away. With arrivals and no departures, the amount of membrane increases.",
    errors: [
      "Stating that the enzymes will not be made. The mutation acts after the ribosomes have done their work.",
      "Confusing endocytosis and exocytosis in (b).",
      "Giving a prediction in (c) with no reason in (d) that deals with what comes in and what goes out.",
    ],
  }),
];
