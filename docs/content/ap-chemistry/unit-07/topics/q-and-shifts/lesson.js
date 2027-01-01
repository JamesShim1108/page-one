import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("7.10", {
  summary: "How to use Q and K to explain the response of a system to a disturbance.",
  minutes: 7,
  learningGoals: [
    "7.10.A Explain the relationships between Q, K, and the direction in which a reversible reaction will proceed to reach equilibrium.",
  ],
  bigIdea:
    "A change in concentration changes Q. A change in temperature changes K. Either way, the system moves until Q = K.",
  context:
    "The principle in the last topic is a rule of thumb. This topic is the explanation that earns points.",
  sections: [
    section(
      "q-changes",
      "When Q moves",
      [
        "At equilibrium, Q = K. Add a product, and the top of the fraction becomes larger. Now Q > K, so the reaction goes in reverse until Q has fallen back to K. K itself has not changed.",
        graph(
          "Adding H₂ to H₂ + I₂ ⇌ 2 HI at 4 minutes",
          "Concentration against time. HI is flat at 1.0, and H₂ and I₂ are flat at 0.4 until 4 minutes. Then H₂ jumps to 0.8 and falls to about 0.71. I₂ falls to about 0.31. HI rises to about 1.18.",
          [0, 10],
          [0, 1.6],
          {
            height: 280,
            ticks: { x: 2, y: 0.4 },
            axisLabels: { x: "min", y: "M" },
            interactive: false,
            functions: [
              { expr: "1", domain: [0, 4] },
              {
                expr: "1.177 - 0.177exp(-1.2(x-4))",
                domain: [4, 10],
                label: "HI",
                labelAt: 8.4,
              },
              { expr: "0.4", domain: [0, 4], color: 3 },
              {
                expr: "0.711 + 0.089exp(-1.2(x-4))",
                domain: [4, 10],
                color: 3,
                label: "H₂",
                labelAt: 8.4,
              },
              { expr: "0.4", domain: [0, 4], color: 4, dashed: true },
              {
                expr: "0.311 + 0.089exp(-1.2(x-4))",
                domain: [4, 10],
                color: 4,
                label: "I₂",
                labelAt: 8.4,
              },
            ],
            segments: [{ from: [4, 0.4], to: [4, 0.8], color: 3 }],
          },
        ),
        "On a graph, the substance that you added jumps straight up. The others bend. All of the curves become flat again at new values, but the ratio is still K. Here, 1.0²/((0.40)(0.40)) and 1.18²/((0.71)(0.31)) are both about 6.3.",
      ],
      "Concentration changes Q and not K.",
    ),
    section(
      "k-changes",
      "When K moves",
      [
        "Only temperature changes K. For an exothermic reaction, K becomes smaller when you heat it. For an endothermic reaction, K becomes larger.",
        sort(
          "What changes at the moment of the disturbance?",
          "The system was at equilibrium.",
          ["Q", "K", "Neither"],
          [
            ["More reactant is added.", 0, "Q becomes smaller than K."],
            ["The mixture is heated.", 1, "K has a new value, and Q has to catch up."],
            [
              "The volume of a gas mixture is cut in half.",
              0,
              "All of the partial pressures double. Q changes if the moles of gas differ.",
            ],
            ["A catalyst is added.", 2, "Both rates rise equally."],
          ],
        ),
      ],
      "Only temperature changes K.",
    ),
    section(
      "explain",
      "Write the full explanation",
      [
        order(
          "Why does removing NH₃ make more NH₃ in N₂ + 3 H₂ ⇌ 2 NH₃?",
          "Put the sentences in order.",
          [
            "At equilibrium, Q = K.",
            "Removing NH₃ makes the numerator of Q smaller.",
            "Now Q < K.",
            "There is a net reaction toward the products.",
            "It goes on until Q = K again.",
          ],
          "Say which one changed, compare the two, and give the direction.",
        ),
      ],
      "Q, compare, direction.",
    ),
  ],
  terms: {
    Disturbance: "Any change that makes Q and K unequal.",
    "New equilibrium":
      "The state in which Q = K again after a disturbance, usually with different concentrations.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Halve the volume, step by step",
      body: "For 2 NO₂(g) ⇌ N₂O₄(g), Kp = (P of N₂O₄)/(P of NO₂)².",
      transferQuestion: "Cut the volume in half. What happens to Q at that moment?",
      feedback:
        "Both pressures double. The top is multiplied by 2, and the bottom by 4, so Q becomes K/2. Q < K, and the reaction goes to the right, toward fewer moles of gas.",
    },
  ],
  sourceIds: ["fiveable-7", "albert-7"],
});
