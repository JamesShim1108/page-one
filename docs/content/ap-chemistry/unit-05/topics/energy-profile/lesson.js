import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("5.6", {
  summary:
    "A reaction is a hike over a hill. The height of the hill sets the speed, and the drop on the other side sets the energy released.",
  minutes: 7,
  learningGoals: [
    "5.6.A Represent the activation energy and overall energy change in an elementary reaction using a reaction energy profile.",
  ],
  bigIdea:
    "The climb from the reactants to the top is Eₐ. The difference between the two ends is ΔE.",
  context:
    "The collision model says that there is a minimum energy. An energy profile is a picture of it.",
  sections: [
    section(
      "parts",
      "Read the hill",
      [
        graph(
          "An exothermic elementary reaction",
          "Potential energy against reaction coordinate. The curve starts level at 60, rises to a peak at 140, and falls to a level of 20.",
          [0, 10],
          [0, 170],
          {
            height: 290,
            ticks: { x: [], y: 20 },
            axisLabels: { x: "reaction coordinate", y: "kJ/mol" },
            interactive: false,
            functions: [{ expr: "60 + 97.5exp(-(x-5)^2/1.6) - 40/(1 + exp(-2.5(x-5)))" }],
            segments: [{ from: [0, 60], to: [5, 60], dashed: true, color: 4 }],
            points: [
              { mark: false, at: [1, 60], label: "reactants", position: "n" },
              { mark: false, at: [9, 20], label: "products", position: "n" },
              { at: [4.8, 140], label: "transition state", position: "n" },
            ],
          },
        ),
        "The left end is the energy of the reactants, 60 kJ/mol. The top is the transition state, 140 kJ/mol. The right end is the energy of the products, 20 kJ/mol.",
        "The activation energy of the forward reaction is 140 − 60 = 80 kJ/mol. The overall change is 20 − 60 = −40 kJ/mol. The negative sign means that energy is released.",
        order(
          "Find the activation energy of the reverse reaction",
          "Put the steps in order.",
          [
            "Start at the products, at 20 kJ/mol.",
            "Find the same transition state, at 140 kJ/mol.",
            "Subtract: 140 − 20.",
            "Write the answer: 120 kJ/mol.",
          ],
          "Both directions go over the same hill. One of them starts lower.",
        ),
      ],
      "Top minus start.",
    ),
    section(
      "transition",
      "At the top of the hill",
      [
        "At the transition state, old bonds are partly broken and new ones are partly formed. It lasts for an instant. You cannot put it into a bottle.",
        "Reaching the top does not guarantee products. The particles can roll back the way they came.",
      ],
      "Half broken, half formed.",
    ),
    section(
      "speed",
      "Height sets the speed",
      [
        "A higher hill means that fewer collisions have enough energy, so the reaction is slower. The overall change, ΔE, tells you nothing about the speed. A reaction that releases a great deal of energy can still be very slow.",
        sort(
          "What does it tell you?",
          "Match each measurement.",
          ["How fast", "How much energy is released or absorbed"],
          [
            ["The height from reactants to the top", 0, "This is Eₐ."],
            ["The difference between reactants and products", 1, "This is ΔE."],
            [
              "The fraction of collisions that succeed",
              0,
              "It depends on Eₐ and on temperature.",
            ],
            [
              "Products that lie far below the reactants",
              1,
              "The reaction is very exothermic. It may still be slow.",
            ],
          ],
        ),
        [
          "The Arrhenius equation",
          "This equation links k, Eₐ, and temperature. You should know that a higher Eₐ makes k more sensitive to temperature. The exam does not ask you to calculate with it.",
        ],
      ],
      "Eₐ for speed, ΔE for energy.",
    ),
  ],
  terms: {
    "Reaction energy profile":
      "A graph of potential energy from the reactants, over the transition state, to the products.",
    "Transition state":
      "The arrangement at the top of the energy profile, where bonds are partly broken and partly formed.",
    "Reaction coordinate":
      "The horizontal axis of an energy profile, which shows how far the reaction has gone.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "A quick check",
      body: "For any elementary reaction, Eₐ(forward) − Eₐ(reverse) = ΔE.",
      transferQuestion: "Test it with the graph in this lesson.",
      feedback:
        "80 − 120 = −40 kJ/mol, which is ΔE. If your three numbers do not fit together, one of them is wrong.",
    },
  ],
  sourceIds: ["fiveable-5", "albert-5"],
});
