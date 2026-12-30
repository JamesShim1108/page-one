// Free-response practice in the AP Biology format: one long question (9 points) and one
// short one (4 points). Keys are checked in tests/frq.test.mjs.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(1, 1, {
    title: "Oils in cold water",
    headline:
      "Interpret an experiment on fatty acids, perform a calculation, and justify a prediction.",
    kind: "Long question",
    prompt:
      "Scientists grew three groups of the same species of algae for two weeks at different temperatures. They then measured the share of unsaturated fatty acid tails in the phospholipids of the cell membranes. Each group had six samples. (The data are hypothetical.)",
    blocks: [
      table(
        "Unsaturated tails in the membranes of algae",
        ["Temperature (°C)", "Mean unsaturated tails (%)", "±2 SE"],
        [
          ["10", "72", "4"],
          ["20", "58", "3"],
          ["30", "45", "4"],
        ],
      ),
    ],
    parts: [
      {
        id: "a",
        ask: "Describe the difference in structure between a saturated and an unsaturated fatty acid tail.",
        points: [
          [
            "Structure",
            "Earn the point for stating that a saturated tail has only single bonds between carbons and an unsaturated tail has at least one double bond.",
          ],
        ],
        answer:
          "In a saturated tail, every bond between carbons is single, so the tail is straight. An unsaturated tail has at least one double bond, which creates a bend.",
        review: ["1.5", "saturation", "Saturated and unsaturated"],
      },
      {
        id: "b1",
        ask: "Identify the independent variable and the dependent variable.",
        points: [
          [
            "Independent variable",
            "Earn the point for the temperature at which the algae grew.",
          ],
          [
            "Dependent variable",
            "Earn the point for the percent of unsaturated tails in the membranes.",
          ],
        ],
        answer:
          "The independent variable is the temperature. The dependent variable is the percent of unsaturated tails.",
        review: ["1.5", "saturation", "Saturated and unsaturated"],
      },
      {
        id: "b2",
        ask: "Identify one variable that the scientists should have kept constant, and justify why.",
        points: [
          [
            "Control with a reason",
            "Earn the point for a variable, such as light, nutrients, or time, with a reason that it could also change the membranes or the growth of the algae.",
          ],
        ],
        answer:
          "They should have given every group the same amount of light. Light affects how the algae grow and make fatty acids, so a difference in light could cause a difference in the results.",
        review: ["1.5", "saturation", "Saturated and unsaturated"],
      },
      {
        id: "c1",
        ask: "Calculate the percent decrease in the mean share of unsaturated tails from 10°C to 30°C, compared with the value at 10°C. Round to the nearest whole percent.",
        points: [
          ["Percent decrease", "Earn the point for (72 − 45) ÷ 72 × 100 = 38%, rounded."],
        ],
        answer: "72 − 45 = 27, and 27 ÷ 72 = 0.375. The decrease is about 38%.",
        review: ["1.5", "saturation", "Saturated and unsaturated"],
      },
      {
        id: "c2",
        ask: "Determine whether the means at 10°C and 20°C are likely to be statistically different. Justify your answer with the error values.",
        points: [
          [
            "Statistical claim",
            "Earn the point for stating that they are likely different because the ±2 SE ranges, 68 to 76 and 55 to 61, do not overlap.",
          ],
        ],
        answer:
          "They are likely different. At 10°C the range is 68% to 76%, and at 20°C it is 55% to 61%. The ranges do not overlap.",
        review: ["1.5", "saturation", "Saturated and unsaturated"],
      },
      {
        id: "d1",
        ask: "Explain how a higher share of unsaturated tails helps a membrane to work in cold water.",
        points: [
          [
            "Packing",
            "Earn the point for stating that the kinks in unsaturated tails keep them from packing closely.",
          ],
          [
            "Function",
            "Earn the point for stating that the membrane therefore remains fluid when it is cold.",
          ],
        ],
        answer:
          "Unsaturated tails have kinks, so they cannot pack closely together. The membrane therefore remains fluid in the cold and does not become stiff.",
        review: ["1.5", "phospholipids", "Phospholipids"],
      },
      {
        id: "d2",
        ask: "Predict what would happen to the membranes of algae from the 30°C group if they were suddenly moved to 5°C, before they could make new lipids.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that the membranes would become less fluid, or stiffer, than those of the 10°C group.",
          ],
        ],
        answer:
          "Their membranes would become stiff. They have many saturated tails, which would pack closely together in the cold.",
        review: ["1.5", "phospholipids", "Phospholipids"],
      },
    ],
    alternate:
      "In (c) (i), you can also find that 45 ÷ 72 is about 63% of the value at 10°C, so the decrease is about 37% to 38%, depending on when you round.",
    errors: [
      "Dividing by 45 in part (c) (i). A percent decrease uses the starting value.",
      "Comparing only the means in part (c) (ii). The question asks you to use the error values.",
      "Writing that unsaturated tails “are more liquid” in part (d) (i) without the kinks and the packing.",
      "Stating in part (d) (ii) that the algae would adjust. The question says that they have no time to make new lipids.",
    ],
  }),
  frq(1, 2, {
    title: "One change in a long chain",
    headline: "Trace the effect of a changed amino acid from sequence to function.",
    kind: "Short question",
    prompt:
      "Enzyme E is a single polypeptide of 210 amino acids that works in the watery fluid of a cell. In a mutant form, one amino acid with a negatively charged R group is replaced by one with a nonpolar R group. The mutant enzyme has almost no activity. In the normal enzyme, the negatively charged R group sits next to a positively charged R group in the folded chain.",
    parts: [
      {
        id: "a",
        ask: "Describe the type of bond that joins the amino acids in the chain, and state how many of these bonds enzyme E has.",
        points: [
          [
            "Bond and number",
            "Earn the point for a peptide bond, which is covalent, and 209 of them.",
          ],
        ],
        answer:
          "Peptide bonds, which are covalent, join the amino acids. A chain of 210 amino acids has 209 of them.",
        review: ["1.7", "amino-acids", "Amino acids and peptide bonds"],
      },
      {
        id: "b",
        ask: "Explain how the change could affect the tertiary structure of the enzyme.",
        points: [
          [
            "Lost interaction",
            "Earn the point for stating that the ionic bond between the two charged R groups can no longer form, so the chain folds differently.",
          ],
        ],
        answer:
          "In the normal enzyme, the two opposite charges attract and form an ionic bond that helps to hold the fold. The nonpolar R group has no charge, so that bond is lost and the shape changes.",
        review: ["1.7", "four-levels", "Four levels of structure"],
      },
      {
        id: "c",
        ask: "Predict the effect of replacing the same amino acid with a different one that also has a negatively charged R group.",
        points: [
          [
            "Prediction",
            "Earn the point for stating that the enzyme would likely keep most of its activity.",
          ],
        ],
        answer: "The enzyme would probably keep most of its activity.",
        review: ["1.7", "changing-shape", "Change the shape, lose the job"],
      },
      {
        id: "d",
        ask: "Justify your prediction in part (c).",
        points: [
          [
            "Justification",
            "Earn the point for stating that the new R group could still form the ionic bond, so the shape would stay nearly the same.",
          ],
        ],
        answer:
          "The new R group is also negative, so it can still attract the positive R group. The ionic bond that holds the fold would still form, and the shape would stay nearly the same.",
        review: ["1.7", "changing-shape", "Change the shape, lose the job"],
      },
    ],
    alternate:
      "In (b), you can also earn the point by explaining that the nonpolar R group would move away from water, toward the inside of the protein, and pull the chain into a new shape.",
    errors: [
      "Writing 210 bonds. There is one fewer bond than there are amino acids.",
      "Stating that the mutation breaks peptide bonds. The chain is whole, but it folds differently.",
      "Stopping at “the shape changes” without naming the interaction that was lost.",
    ],
  }),
];
