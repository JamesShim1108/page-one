import { lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("9.4", {
  summary:
    "Your diamond is turning into graphite. Do not worry. It will take longer than the age of the Earth.",
  minutes: 4,
  learningGoals: [
    "9.4.A Explain, in terms of kinetics, why a thermodynamically favored reaction might not occur at a measurable rate.",
  ],
  bigIdea: "ΔG° says whether a reaction can go. Activation energy says how soon.",
  context:
    "You know when a process is favored. Why do many favored processes not seem to happen?",
  sections: [
    section(
      "two",
      "Two different questions",
      [
        "At 25°C and 1 atm, C(diamond) → C(graphite) has ΔG° = −2.9 kJ/mol. It is favored. But every carbon atom is held by four strong bonds, and the activation energy is enormous. So nothing happens that you could measure.",
        "A favored reaction that is too slow to see is under kinetic control.",
        sort(
          "Which question does it answer?",
          "Can it go, or how fast?",
          ["Can it go?", "How fast?"],
          [
            ["ΔG° = −120 kJ/mol", 0, "It is favored."],
            ["Eₐ = 250 kJ/mol", 1, "It is probably very slow."],
            ["K = 10²⁰", 0, "Products are favored at equilibrium."],
            ["A catalyst is added.", 1, "It lowers Eₐ and leaves ΔG° alone."],
          ],
        ),
      ],
      "Thermodynamics: whether. Kinetics: when.",
    ),
    section(
      "still",
      "Nothing happens. Is it at equilibrium?",
      [
        "A mixture of H₂ and O₂ at 25°C does not change for years. It is not at equilibrium. If you add a spark or a catalyst, it reacts almost completely.",
        order(
          "How can you tell a slow reaction from one at equilibrium?",
          "Put the steps in order.",
          [
            "You see no change in the mixture.",
            "Calculate Q, and compare it with K.",
            "If Q = K, it is at equilibrium.",
            "If Q < K, the forward reaction is favored but slow.",
            "Add a catalyst. If the mixture changes, it was not at equilibrium.",
          ],
          "A catalyst cannot change a system that is at equilibrium.",
        ),
      ],
      "No change does not prove equilibrium.",
    ),
  ],
  terms: {
    "Kinetic control":
      "The state of a favored reaction that does not go at a measurable rate, usually because its activation energy is high.",
    "Thermodynamic favorability": "Whether ΔG° is negative. It says nothing about speed.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "The two-part answer",
      body: "A question says, “ΔG° = −600 kJ/mol, but no reaction is observed. Explain.”",
      transferQuestion: "What do you write?",
      feedback:
        "“The reaction is thermodynamically favored, but it has a high activation energy, so at this temperature very few collisions have enough energy. The rate is too slow to observe.” Name the activation energy, because it earns the point.",
    },
  ],
  sourceIds: ["fiveable-9", "albert-9"],
});
