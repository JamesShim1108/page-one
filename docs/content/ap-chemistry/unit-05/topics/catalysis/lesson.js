import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.11", {
  summary:
    "How a catalyst increases reaction rate by providing a pathway with a lower activation energy.",
  minutes: 7,
  learningGoals: [
    "5.11.A Explain the relationship between the effect of a catalyst on a reaction and changes in the reaction mechanism.",
  ],
  bigIdea:
    "A catalyst offers a new path with a lower activation energy. It does not change ΔE.",
  context: "You have met catalysts in mechanisms. Now you can explain how they work.",
  sections: [
    section(
      "path",
      "A lower pass",
      [
        graph(
          "The same reaction, with and without a catalyst",
          "Two curves start at 50 and end at 20. The solid curve has a single peak at 140. The dashed curve has two lower peaks, at 95 and 85, with a valley at 65 between them.",
          [0, 10],
          [0, 165],
          {
            height: 290,
            ticks: { x: [], y: 20 },
            axisLabels: { x: "reaction coordinate", y: "kJ/mol" },
            interactive: false,
            curves: [
              {
                through: [
                  [0, 50],
                  [1.5, 50],
                  [5, 140],
                  [8.5, 20],
                  [10, 20],
                ],
                label: "no catalyst",
                labelAt: 6,
                labelPosition: "ne",
              },
              {
                through: [
                  [0, 50],
                  [1.2, 50],
                  [3.2, 95],
                  [5, 65],
                  [6.6, 85],
                  [8.8, 20],
                  [10, 20],
                ],
                dashed: true,
                color: 3,
                label: "catalyst",
                labelAt: 3.1,
                labelPosition: "nw",
              },
            ],
          },
        ),
        "With the catalyst, the reaction goes by a different mechanism. Its highest climb is lower. At the same temperature, a larger fraction of collisions have enough energy, so the reaction is faster.",
        "The two curves begin and end at the same levels. A catalyst does not change the energy of the reactants or products, so ΔE is the same. It also speeds up the reverse reaction.",
      ],
      "New path, same ends.",
    ),
    section(
      "cycle",
      "Used, and then returned",
      [
        "A catalyst takes part in the reaction. It is often used up in the slow step and made again in a later one, so its total amount does not change. That is why it can appear in the rate law and not in the overall equation.",
        order(
          "A catalyst goes around",
          "Put the steps in order.",
          [
            "The catalyst joins with a reactant.",
            "An intermediate forms.",
            "The intermediate reacts to give the product.",
            "The catalyst is released and can start again.",
          ],
          "One particle of catalyst can do this many thousands of times.",
        ),
      ],
      "It comes back at the end.",
    ),
    section(
      "kinds",
      "Three ways to help",
      [
        "An enzyme has a pocket that fits its reactant. It holds the reactant in the right position or makes a bond easier to break. A solid, such as platinum in a car’s exhaust, lets gases stick to its surface, where their bonds become weaker. An acid can give a proton to a reactant and make it ready to react, and then take a proton back.",
        sort(
          "Which kind of catalysis is it?",
          "Look at how the catalyst holds the reactant.",
          ["Enzyme", "Surface", "Acid-base"],
          [
            [
              "Lactase breaks down lactose in milk.",
              0,
              "It is a protein with a pocket for lactose.",
            ],
            [
              "Nitrogen and hydrogen react on iron to make ammonia.",
              1,
              "The gases stick to the metal.",
            ],
            [
              "H⁺ joins an ester and helps water to split it.",
              2,
              "The reactant gains a proton.",
            ],
            [
              "CO turns into CO₂ on platinum in a car.",
              1,
              "The reaction happens on the metal.",
            ],
          ],
        ),
        [
          "What a catalyst cannot do",
          "It cannot make a reaction give more product at equilibrium, and it cannot change ΔE. It only shortens the wait.",
        ],
      ],
      "Pocket, surface, or proton.",
    ),
  ],
  terms: {
    Catalysis: "Speeding up a reaction with a substance that is not used up overall.",
    Enzyme: "A protein that acts as a catalyst.",
    "Surface catalysis": "Catalysis in which reactants stick to the surface of a solid.",
    "Acid-base catalysis": "Catalysis in which a reactant gains or loses a proton.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Catalyst or temperature?",
      body: "Both make a reaction faster, but for different reasons.",
      transferQuestion: "How would you show each one on a Maxwell-Boltzmann curve?",
      feedback:
        "Heating changes the curve: it becomes lower and wider, and more of it lies past Eₐ. A catalyst leaves the curve alone and moves the Eₐ line to the left. Both make the area past the line larger.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
