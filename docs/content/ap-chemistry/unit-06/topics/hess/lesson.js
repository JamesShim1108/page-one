import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("6.9", {
  summary:
    "You cannot measure every reaction. But you can add up reactions that you have measured.",
  minutes: 8,
  learningGoals: [
    "6.9.A Represent a chemical or physical process as a sequence of steps.",
    "6.9.B Explain the relationship between the enthalpy of a chemical or physical process and the sum of the enthalpies of the individual steps.",
  ],
  bigIdea: "Add the reactions, and you add the enthalpies.",
  context:
    "Energy is conserved, so the path does not matter. Only the start and the end do.",
  sections: [
    section(
      "path",
      "Any path gives the same total",
      [
        graph(
          "Two ways from C + O₂ to CO₂",
          "An energy diagram with three levels: C + O₂ at 0, CO + half O₂ at −110.5, and CO₂ at −393.5. One arrow goes all the way down. Two shorter arrows go down through the middle level.",
          [0, 10],
          [-440, 60],
          {
            height: 290,
            ticks: { x: [], y: 100 },
            axisLabels: { x: "", y: "kJ/mol" },
            interactive: false,
            segments: [
              { from: [0.5, 0], to: [9.5, 0] },
              { from: [5, -110.5], to: [9.5, -110.5] },
              { from: [0.5, -393.5], to: [9.5, -393.5] },
              { from: [2.5, 0], to: [2.5, -393.5], dashed: true, color: 3 },
              { from: [7, 0], to: [7, -110.5], dashed: true, color: 4 },
              { from: [7, -110.5], to: [7, -393.5], dashed: true, color: 4 },
            ],
            points: [
              { mark: false, at: [4.5, 0], label: "C + O₂", position: "n" },
              { mark: false, at: [9.4, -110.5], label: "CO + ½ O₂", position: "sw" },
              { mark: false, at: [4.7, -393.5], label: "CO₂", position: "s" },
              { mark: false, at: [2.6, -200], label: "−393.5", position: "e" },
              { mark: false, at: [7.1, -60], label: "−110.5", position: "e" },
              { mark: false, at: [7.1, -250], label: "−283.0", position: "e" },
            ],
          },
        ),
        "Burn carbon to CO₂ in one step, and ΔH is −393.5 kJ/mol. Go through CO, and the two steps are −110.5 and −283.0. The sum is the same.",
        "This is Hess’s law. It is useful because some steps are hard to measure. When you burn carbon to CO, you always get some CO₂ as well.",
      ],
      "Same start, same end, same ΔH.",
    ),
    section(
      "rules",
      "Three rules",
      [
        table(
          "What you may do to an equation",
          ["You…", "Then ΔH…"],
          [
            ["reverse it", "changes its sign"],
            ["multiply it by a number", "is multiplied by the same number"],
            ["add it to another", "is added to the other"],
          ],
        ),
        sort(
          "The reaction 2 NO₂ → N₂O₄ has ΔH = −57 kJ/mol. What is ΔH?",
          "Apply the rules.",
          ["+57", "−114", "−28.5", "+114"],
          [
            ["N₂O₄ → 2 NO₂", 0, "It is reversed."],
            ["4 NO₂ → 2 N₂O₄", 1, "It is doubled."],
            ["NO₂ → ½ N₂O₄", 2, "It is cut in half."],
            ["2 N₂O₄ → 4 NO₂", 3, "It is reversed and doubled."],
          ],
        ),
      ],
      "Flip, multiply, add.",
    ),
    section(
      "solve",
      "Build the target",
      [
        order(
          "Find ΔH for C + ½ O₂ → CO from (1) C + O₂ → CO₂, −393.5 and (2) CO + ½ O₂ → CO₂, −283.0",
          "Put the steps in order.",
          [
            "Look at the target. C is on the left, so keep reaction 1.",
            "CO must be on the right, so reverse reaction 2: CO₂ → CO + ½ O₂, +283.0.",
            "Add the two, and cancel CO₂.",
            "Combine O₂: 1 on the left minus ½ on the right leaves ½ on the left.",
            "Add the enthalpies: −393.5 + 283.0 = −110.5 kJ/mol.",
          ],
          "Start with a substance that appears in only one of the given reactions.",
        ),
        [
          "Check the leftovers",
          "Everything that is not in the target has to cancel. If something is left over, one of the reactions still has to be flipped or multiplied.",
        ],
      ],
      "Make the pieces fit the target.",
    ),
  ],
  terms: {
    "Hess’s law":
      "The enthalpy change of an overall reaction is the sum of the enthalpy changes of its steps.",
    "Target equation": "The reaction whose ΔH you want to find.",
  },
  connections: [
    {
      type: "Connection",
      title: "Hess’s law in disguise",
      body: "“Products minus reactants” from Topic 6.8 is Hess’s law.",
      transferQuestion: "Which two steps are hidden in it?",
      feedback:
        "First, take the reactants apart into their elements. This is the reverse of formation, so the signs change. Then build the products from the elements. The sum is ΣΔH°f(products) − ΣΔH°f(reactants).",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
