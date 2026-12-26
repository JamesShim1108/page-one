import { graph, lesson as build, order, section, sort } from "../../../kit.js";

export const lesson = build("6.3", {
  summary:
    "Drop a hot nail into cold water. Billions of tiny collisions later, both are at the same temperature.",
  minutes: 5,
  learningGoals: [
    "6.3.A Explain the relationship between the transfer of thermal energy and molecular collisions.",
  ],
  bigIdea: "Heat flows from hot to cold until the average kinetic energies are equal.",
  context: "Before you measure heat, picture what it is.",
  sections: [
    section(
      "collisions",
      "Energy passed along by collisions",
      [
        "Temperature is a measure of average kinetic energy. The particles of a hot nail shake hard. The particles of cold water move slowly.",
        "Where they touch, they collide. On average, the faster particle slows down and the slower one speeds up. This transfer of energy is heat. It goes on from particle to particle, all through the water.",
        order(
          "What happens to the hot nail?",
          "Put the events in order.",
          [
            "The nail’s atoms vibrate hard, and the water’s molecules move slowly.",
            "They collide where the metal touches the water.",
            "On average, energy passes to the water.",
            "The nail cools, and the water warms.",
            "The average kinetic energies become equal.",
          ],
          "Collisions never stop. At the end, energy goes both ways equally.",
        ),
      ],
      "Heat is energy on the move.",
    ),
    section(
      "equal",
      "When does it stop?",
      [
        graph(
          "A hot metal and cool water come to the same temperature",
          "The temperature of the metal falls from 90°C quickly and then slowly toward 30°C. The temperature of the water rises from 20°C toward 30°C. The two curves meet at 30°C.",
          [0, 10],
          [0, 100],
          {
            height: 260,
            ticks: { x: 2, y: 20 },
            axisLabels: { x: "min", y: "°C" },
            interactive: false,
            functions: [
              { expr: "30 + 60exp(-0.6x)", color: 3, label: "metal", labelAt: 1.5 },
              {
                expr: "30 - 10exp(-0.6x)",
                color: 4,
                label: "water",
                labelAt: 1.2,
                labelPosition: "se",
              },
            ],
          },
        ),
        "At thermal equilibrium, the two objects have the same temperature, so their particles have the same average kinetic energy. No more heat flows overall.",
        "The final temperature is usually not in the middle. In the graph, the metal cooled by 60°C, and the water warmed by only 10°C. The next topic explains why.",
        sort(
          "At thermal equilibrium, which are the same?",
          "A 10 g nail is in 100 g of water.",
          ["The same", "Not the same"],
          [
            ["The temperature", 0, "This is what thermal equilibrium means."],
            [
              "The average kinetic energy of the particles",
              0,
              "It is set by the temperature.",
            ],
            ["The total energy", 1, "There is much more water than metal."],
            [
              "The average speed of the particles",
              1,
              "Iron atoms are heavier than water molecules, so they move more slowly with the same kinetic energy.",
            ],
          ],
        ),
        [
          "Heat is not temperature",
          "Temperature is an average for each particle. Heat is an amount of energy that is transferred. A spark is very hot but carries little energy.",
        ],
      ],
      "Same temperature, not same energy.",
    ),
  ],
  terms: {
    Heat: "Energy that is transferred because of a difference in temperature.",
    Temperature: "A measure of the average kinetic energy of particles.",
    "Thermal equilibrium":
      "The state in which two objects in contact have the same temperature.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Use the word “collisions”",
      body: "A question may ask you to explain heat transfer “at the particle level.”",
      transferQuestion: "Explain why a cold spoon warms up in hot tea.",
      feedback:
        "Molecules of tea have a higher average kinetic energy than the particles of the spoon. When they collide with the spoon’s particles, energy is transferred to the spoon, until both have the same average kinetic energy.",
    },
  ],
  sourceIds: ["fiveable-6", "albert-6"],
});
