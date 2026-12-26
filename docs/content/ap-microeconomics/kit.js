// AP Microeconomics topic titles and skills, passed to the shared course kit. The
// builders for its graphs are in ../economics-graphs.js.
import { courseKit } from "../course-kit.js";

export { firm, graph, market, sketch } from "../economics-graphs.js";
export { order, question, section, sort, stimulus, table } from "../course-kit.js";

const kit = courseKit({
  courseId: "micro",
  learn: "Understand the economics.",
  topics: {
    1.1: "Scarcity",
    1.2: "Resource Allocation and Economic Systems",
    1.3: "Production Possibilities Curve",
    1.4: "Comparative Advantage and Trade",
    1.5: "Cost-Benefit Analysis",
    1.6: "Marginal Analysis and Consumer Choice",
    2.1: "Demand",
    2.2: "Supply",
    2.3: "Price Elasticity of Demand",
    2.4: "Price Elasticity of Supply",
    2.5: "Other Elasticities",
    2.6: "Market Equilibrium and Consumer and Producer Surplus",
    2.7: "Market Disequilibrium and Changes in Equilibrium",
    2.8: "The Effects of Government Intervention in Markets",
    2.9: "International Trade and Public Policy",
    3.1: "The Production Function",
    3.2: "Short-Run Production Costs",
    3.3: "Long-Run Production Costs",
    3.4: "Types of Profit",
    3.5: "Profit Maximization",
    3.6: "Firms’ Short-Run Decisions to Produce and Long-Run Decisions to Enter or Exit a Market",
    3.7: "Perfect Competition",
    4.1: "Introduction to Imperfectly Competitive Markets",
    4.2: "Monopoly",
    4.3: "Price Discrimination",
    4.4: "Monopolistic Competition",
    4.5: "Oligopoly and Game Theory",
    5.1: "Introduction to Factor Markets",
    5.2: "Changes in Factor Demand and Factor Supply",
    5.3: "Profit-Maximizing Behavior in Perfectly Competitive Factor Markets",
    5.4: "Monopsonistic Markets",
    6.1: "Socially Efficient and Inefficient Market Outcomes",
    6.2: "Externalities",
    6.3: "Public and Private Goods",
    6.4: "The Effects of Government Intervention in Different Market Structures",
    6.5: "Inequality",
  },
  frqStyle: {
    exam: "AP Microeconomics",
    instructions:
      "The exam gives you 60 minutes for three questions, with 10 of them for reading. Allow about 25 minutes for a 10-point question and 12 for a 5-point question. A calculator is allowed. Draw graphs on paper, and describe them here.",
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
        "Decide whether a curve moves or the market moves along it before you write.",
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
