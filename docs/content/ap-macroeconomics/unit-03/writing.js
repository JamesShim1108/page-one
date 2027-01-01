// Free-response practice in the AP Macroeconomics format: one long question and one short one.
// Countries and numbers are made up.
import { frq, table } from "../kit.js";

export const writingQuizzes = [
  frq(3, 1, {
    title: "A recession in Corvo",
    headline:
      "Graph an output gap, close it with policy, and then explain how it closes without policy.",
    kind: "Long question",
    prompt:
      "The economy of Corvo is in short-run equilibrium. Real GDP is $760 billion, full-employment real GDP is $800 billion, and the marginal propensity to consume is 0.8. (The country and the numbers are made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Draw a correctly labeled graph of AD, SRAS, and LRAS that shows Corvo’s current equilibrium output, Y₁, its price level, PL₁, and full-employment output, Yf. Describe your graph here.",
        points: [
          [
            "Axes and curves",
            "Earn the point for a graph with the price level on the vertical axis and real GDP on the horizontal axis, a downward-sloping AD, and an upward-sloping SRAS.",
          ],
          [
            "Current equilibrium",
            "Earn the point for Y₁ and PL₁ marked where AD crosses SRAS.",
          ],
          ["LRAS", "Earn the point for a vertical LRAS at Yf, to the right of Y₁."],
        ],
        answer:
          "The vertical axis is the price level, and the horizontal axis is real GDP. AD slopes down, SRAS slopes up, and they cross at Y₁ = $760 billion and PL₁. LRAS is a vertical line at Yf = $800 billion, to the right of the crossing.",
        review: ["3.5", "draw", "Draw it for points"],
      },
      {
        id: "b1",
        ask: "Is Corvo’s unemployment rate higher than, lower than, or equal to the natural rate? Explain.",
        points: [
          [
            "Unemployment",
            "Earn the point for higher, because output is below full employment.",
          ],
        ],
        answer:
          "Higher. Output is below full employment, so there is cyclical unemployment as well as the natural rate.",
        review: ["3.5", "gaps", "Two types of gap"],
      },
      {
        id: "c1",
        ask: "Calculate the smallest change in government purchases that could close the gap. Show your work.",
        points: [
          [
            "Calculation",
            "Earn the point for an increase of $8 billion, with the work shown: 40 ÷ 5.",
          ],
        ],
        answer:
          "The gap is 800 − 760 = $40 billion. The multiplier is 1 ÷ (1 − 0.8) = 5. 40 ÷ 5 = $8 billion more in purchases.",
        review: ["3.8", "size", "How much?"],
      },
      {
        id: "c2",
        ask: "If the government cuts taxes in place of raising purchases, does the tax cut have to be larger than, smaller than, or equal to your answer in (c) (i)? Explain.",
        points: [
          [
            "Comparison with a reason",
            "Earn the point for larger, because people save part of a tax cut, or because the tax multiplier is 4 and not 5.",
          ],
        ],
        answer:
          "Larger. People save 20% of a tax cut before the first round of spending, so the tax multiplier is 4. The cut would have to be $10 billion.",
        review: ["3.2", "tax", "Why a tax cut is weaker"],
      },
      {
        id: "d1",
        ask: "Suppose that the government does nothing. What will happen to nominal wages in the long run? Explain.",
        points: [
          [
            "Wages",
            "Earn the point for they fall, because unemployment is above the natural rate.",
          ],
        ],
        answer:
          "They fall. Unemployment is above the natural rate, so many workers compete for few jobs.",
        review: ["3.7", "down", "Out of a recessionary gap"],
      },
      {
        id: "d2",
        ask: "Use your answer in (d) (i) to explain how Corvo returns to full employment.",
        points: [
          [
            "SRAS",
            "Earn the point for stating that lower wages reduce production costs, so SRAS shifts right.",
          ],
          [
            "Result",
            "Earn the point for stating that output rises to $800 billion and the price level falls.",
          ],
        ],
        answer:
          "Lower wages reduce the cost of production, so SRAS shifts right. The economy moves down along AD until output is $800 billion, at a price level below PL₁.",
        review: ["3.7", "down", "Out of a recessionary gap"],
      },
      {
        id: "e1",
        ask: "Compare the final price level in (c) with the final price level in (d).",
        points: [
          [
            "Comparison",
            "Earn the point for it is higher with the policy, because AD shifts right, than without it, where SRAS shifts right.",
          ],
        ],
        answer:
          "The price level is higher with the policy. In (c), AD shifts right and prices rise above PL₁. In (d), SRAS shifts right and prices fall below PL₁.",
        review: ["3.8", "graph", "On the graph"],
      },
    ],
    alternate:
      "In (c) (ii), a calculation is enough: 40 ÷ 4 = $10 billion, which is more than $8 billion.",
    errors: [
      "Labeling the axes “price” and “quantity.”",
      "Drawing LRAS to the left of Y₁. This would be an inflationary gap.",
      "Shifting AD in (d). Without policy, only SRAS moves.",
      "Writing that SRAS shifts right “because output rises.” The cause is lower wages.",
    ],
  }),
  frq(3, 2, {
    title: "A year without rain",
    headline: "Trace the effects of a supply shock on output, employment, and prices.",
    kind: "Short question",
    prompt:
      "The economy of Sorel is in long-run equilibrium. A drought destroys much of its harvest, and the price of food crops, which many firms use as inputs, rises sharply for one year. (The country is made up for practice.)",
    parts: [
      {
        id: "a1",
        ask: "Which curve in the AD–AS model does the drought shift in the short run, and in which direction? Explain.",
        points: [
          [
            "Shift with a reason",
            "Earn the point for SRAS shifts left, because inputs cost more.",
          ],
        ],
        answer:
          "SRAS shifts left. Crops are an input for many firms, so production costs more at every price level.",
        review: ["3.3", "shift", "What shifts SRAS"],
      },
      {
        id: "b1",
        ask: "What happens to the price level and to real GDP in the short run?",
        points: [
          [
            "Both changes",
            "Earn the point for the price level rises, and real GDP falls.",
          ],
        ],
        answer: "The price level rises, and real GDP falls.",
        review: ["3.6", "supply", "When costs change"],
      },
      {
        id: "b2",
        ask: "What happens to unemployment in the short run? Explain.",
        points: [
          [
            "Unemployment",
            "Earn the point for it rises, because firms produce less and need fewer workers.",
          ],
        ],
        answer: "It rises. Firms produce less, so they need fewer workers.",
        review: ["3.6", "supply", "When costs change"],
      },
      {
        id: "c1",
        ask: "Sorel has a progressive income tax and unemployment benefits. Explain how one of them affects AD during this year, with no new law.",
        points: [
          [
            "Stabilizer",
            "Earn the point for stating that taxes fall or benefits rise as incomes fall, so consumption and AD fall by less.",
          ],
        ],
        answer:
          "As people lose income, they pay less tax. Their disposable income falls by less than their pay does, so consumption and AD fall by less.",
        review: ["3.9", "how", "No one has to decide"],
      },
      {
        id: "d1",
        ask: "A minister wants to lower the price level by raising taxes. What would this do to real GDP in the short run? Explain.",
        points: [
          ["Effect", "Earn the point for it would fall further, because AD shifts left."],
        ],
        answer:
          "It would fall further. Higher taxes lower disposable income and consumption, so AD shifts left, and output falls along with prices.",
        review: ["3.6", "supply", "When costs change"],
      },
    ],
    alternate:
      "In (c), unemployment benefits work as well: more people receive them when jobs are lost, so consumption is held up.",
    errors: [
      "Shifting LRAS. The drought lasts one year, so the country’s capacity does not change permanently.",
      "Shifting AD in (a) because “food is a consumer good.” The shock is to costs.",
      "Stating in (b) that inflation always comes with more output. That is true for a shift of AD only.",
    ],
  }),
];
