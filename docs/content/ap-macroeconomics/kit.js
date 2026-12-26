// AP Macroeconomics topic titles and skills, passed to the shared course kit. The
// builders for its graphs are in ../economics-graphs.js.
import { courseKit } from "../course-kit.js";

export { graph, sketch } from "../economics-graphs.js";
export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "macro",
  learn: "Understand the economics.",
  topics: {
    1.1: "Scarcity",
    1.2: "Opportunity Cost and the Production Possibilities Curve (PPC)",
    1.3: "Comparative Advantage and Gains from Trade",
    1.4: "Demand",
    1.5: "Supply",
    1.6: "Market Equilibrium, Disequilibrium, and Changes in Equilibrium",
    2.1: "The Circular Flow and GDP",
    2.2: "Limitations of GDP",
    2.3: "Unemployment",
    2.4: "Price Indices and Inflation",
    2.5: "Costs of Inflation",
    2.6: "Real v. Nominal GDP",
    2.7: "Business Cycles",
    3.1: "Aggregate Demand (AD)",
    3.2: "Multipliers",
    3.3: "Short-Run Aggregate Supply (SRAS)",
    3.4: "Long-Run Aggregate Supply (LRAS)",
    3.5: "Equilibrium in the Aggregate Demand–Aggregate Supply (AD–AS) Model",
    3.6: "Changes in the AD–AS Model in the Short Run",
    3.7: "Long-Run Self-Adjustment",
    3.8: "Fiscal Policy",
    3.9: "Automatic Stabilizers",
    4.1: "Financial Assets",
    4.2: "Nominal v. Real Interest Rates",
    4.3: "Definition, Measurement, and Functions of Money",
    4.4: "Banking and the Expansion of the Money Supply",
    4.5: "The Money Market",
    4.6: "Monetary Policy",
    4.7: "The Loanable Funds Market",
    5.1: "Fiscal and Monetary Policy Actions in the Short Run",
    5.2: "The Phillips Curve",
    5.3: "Money Growth and Inflation",
    5.4: "Government Deficits and the National Debt",
    5.5: "Crowding Out",
    5.6: "Economic Growth",
    5.7: "Public Policy and Economic Growth",
    6.1: "Balance of Payments Accounts",
    6.2: "Exchange Rates",
    6.3: "The Foreign Exchange Market",
    6.4: "Effect of Changes in Policies and Economic Conditions on the Foreign Exchange Market",
    6.5: "Changes in the Foreign Exchange Market and Net Exports",
    6.6: "Real Interest Rates and International Capital Flows",
  },
  frqStyle: {
    exam: "AP Macroeconomics",
    instructions:
      "The exam gives you 60 minutes for three questions, with 10 of them for reading. Allow about 25 minutes for a 10-point question and 12 for a 5-point question. A four-function calculator is allowed. Draw graphs on paper, and describe them here.",
    placeholder: "Answer in a sentence or two. Show the numbers in any calculation.",
    scaffold: [
      [
        "Label everything",
        "A graph earns points for its axes, its curves, and its equilibrium. An unlabeled curve earns nothing.",
      ],
      [
        "Explain every link",
        "If the question says explain, name the cause, each step, and the result.",
      ],
      [
        "Shift or slide?",
        "Decide whether a curve moves or the economy moves along it before you write.",
      ],
    ],
  },
  skills: {
    1: "principles-and-models",
    2: "interpretation",
    3: "manipulation",
    4: "graphing-and-visuals",
  },
});
export const { lesson, bank, mix, frq } = kit;
