import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.2", {
  summary:
    "How the relative rates of the forward and reverse reactions determine the direction of net change.",
  minutes: 4,
  learningGoals: [
    "7.2.A Explain the relationship between the direction in which a reversible reaction proceeds and the relative rates of the forward and reverse reactions.",
  ],
  bigIdea: "The faster direction wins, until the two are equal.",
  context: "Equilibrium is where a reaction ends up. This topic is about the way there.",
  sections: [
    section(
      "net",
      "The faster one wins",
      [
        "Both reactions run at once. If the forward one is faster, products build up. If the reverse one is faster, reactants build up. The difference between them is the net reaction.",
        sort(
          "What is the net change?",
          "Compare the two rates.",
          ["Toward products", "Toward reactants", "No net change"],
          [
            ["Forward 0.08 M/s, reverse 0.03 M/s", 0, "The forward reaction is faster."],
            ["Forward 0.02 M/s, reverse 0.05 M/s", 1, "The reverse reaction is faster."],
            ["Forward 0.04 M/s, reverse 0.04 M/s", 2, "This is equilibrium."],
            ["Only products are in the flask.", 1, "The forward rate is 0 at first."],
          ],
        ),
      ],
      "Compare the two rates.",
    ),
    section(
      "why",
      "Why the gap always closes",
      [
        order(
          "The forward reaction is faster. What happens next?",
          "Put the events in order.",
          [
            "Reactants are used up faster than they are made.",
            "The concentration of the reactants falls, so the forward rate falls.",
            "The concentration of the products rises, so the reverse rate rises.",
            "The two rates come closer together.",
            "They become equal, and the net change stops.",
          ],
          "Every reversible reaction in a closed system moves toward equilibrium by itself.",
        ),
        [
          "Not a pendulum",
          "The reaction does not swing past equilibrium and come back. As it gets close, the net change becomes slower and slower.",
        ],
      ],
      "The gap between the rates shrinks to zero.",
    ),
  ],
  terms: {
    "Net reaction":
      "The difference between the forward and reverse reactions, which is what you can observe.",
    "Forward rate": "The rate at which reactants turn into products.",
    "Reverse rate": "The rate at which products turn back into reactants.",
  },
  connections: [
    {
      type: "Connection",
      title: "Back to kinetics",
      body: "Rates depend on concentrations, as you saw in Unit 5.",
      transferQuestion:
        "You add more reactant to a mixture at equilibrium. What happens to the two rates at that moment?",
      feedback:
        "The forward rate jumps up, because there are more reactant particles to collide. The reverse rate does not change at first. So the net reaction goes toward the products, until the rates are equal again.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
