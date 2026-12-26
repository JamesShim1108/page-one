import { lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("5.9", {
  summary:
    "When the second step is the slow one, an intermediate gets into your rate law. Here is how to get it out.",
  minutes: 8,
  learningGoals: [
    "5.9.A Identify the rate law for a reaction from a mechanism in which the first step is not rate limiting.",
  ],
  bigIdea: "Use the fast equilibrium to replace the intermediate with reactants.",
  context: "In the last topic, the slow step came first. Now it comes second.",
  sections: [
    section(
      "problem",
      "An intermediate in the way",
      [
        table(
          "2 NO + Br₂ → 2 NOBr",
          ["Step", "Equation", "Speed"],
          [
            ["1", "NO + Br₂ ⇌ NOBr₂", "fast, reversible"],
            ["2", "NOBr₂ + NO → 2 NOBr", "slow"],
          ],
        ),
        "The slow step gives rate = k₂[NOBr₂][NO]. But NOBr₂ is an intermediate. You cannot choose its concentration, and you can hardly measure it. A final rate law has to use only substances that you put into the flask.",
      ],
      "No intermediates in the final answer.",
    ),
    section(
      "replace",
      "Let the fast step help",
      [
        "Step 1 is fast in both directions, and step 2 hardly disturbs it. So the forward rate of step 1 is equal to its reverse rate: k₁[NO][Br₂] = k₋₁[NOBr₂].",
        order(
          "Get rid of the intermediate",
          "Put the steps in order.",
          [
            "Write the rate law of the slow step: rate = k₂[NOBr₂][NO].",
            "Set the two rates of the fast step equal: k₁[NO][Br₂] = k₋₁[NOBr₂].",
            "Solve for the intermediate: [NOBr₂] = (k₁/k₋₁)[NO][Br₂].",
            "Put this into the rate law.",
            "Combine the constants: rate = k[NO]²[Br₂].",
          ],
          "The overall order is 3, and yet three particles never have to meet at once.",
        ),
      ],
      "Forward rate equals reverse rate.",
    ),
    section(
      "shortcut",
      "What the result means",
      [
        "The final rate law counts every reactant that is used up to and including the slow step. Two NO and one Br₂ go in before the slow step is over, so the orders are 2 and 1.",
        sort(
          "Fast first, then slow. What is the rate law?",
          "Find what goes in up to the slow step.",
          ["k[A]²[B]", "k[A][B]", "k[A]²"],
          [
            [
              "A + B ⇌ X (fast), X + A → C (slow)",
              0,
              "[X] is proportional to [A][B], and the slow step adds another A.",
            ],
            ["A + B ⇌ X (fast), X → C (slow)", 1, "[X] is proportional to [A][B]."],
            ["2 A ⇌ X (fast), X → C (slow)", 2, "[X] is proportional to [A]²."],
            [
              "2 A ⇌ X (fast), X + B → C (slow)",
              0,
              "[X] is proportional to [A]², and the slow step adds B.",
            ],
          ],
        ),
        [
          "Watch for a product of the fast step",
          "If the fast step also makes a second product, it ends up in the bottom of the rate law, with a negative order. A + B ⇌ X + Y gives [X] = K[A][B]/[Y].",
        ],
      ],
      "Count what goes in up to the slow step.",
    ),
  ],
  terms: {
    "Pre-equilibrium approximation":
      "Treating a fast, reversible first step as if it were at equilibrium, so that its forward and reverse rates are equal.",
    "Fast equilibrium": "A step that goes quickly in both directions.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Show the replacement",
      body: "On the free-response section, the final rate law alone may not earn full credit.",
      transferQuestion: "What work should you show?",
      feedback:
        "The rate law of the slow step, the equation that sets the forward and reverse rates of the fast step equal, the expression for the intermediate, and the final rate law with one constant, k.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
