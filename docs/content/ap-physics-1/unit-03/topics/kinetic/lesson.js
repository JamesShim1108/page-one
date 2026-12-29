import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("3.1", {
  summary:
    "Double the speed of a car, and it carries four times the energy into the wall.",
  minutes: 5,
  learningGoals: [
    "3.1.A Describe the translational kinetic energy of an object in terms of its mass and velocity.",
  ],
  bigIdea: "K = ½mv². Speed counts twice, because it is squared.",
  context:
    "Forces and accelerations tell you what happens from moment to moment. Energy lets you compare the start and the end and skip the middle.",
  sections: [
    section(
      "formula",
      "Energy of motion",
      [
        "An object that moves has translational kinetic energy, K = ½mv². The unit is the joule (J), and 1 J = 1 kg·m²/s² = 1 N·m.",
        "A 1,500 kg car at 20 m/s has K = ½(1,500)(20²) = 300,000 J. At 40 m/s it has 1,200,000 J, which is four times as much.",
        graph(
          "Kinetic energy and speed",
          "A curve of kinetic energy against speed that starts at the origin and gets steeper. A slider sets the mass from 1 to 4 kg.",
          [0, 6.4],
          [0, 80],
          {
            height: 290,
            ticks: { x: 1, y: 10 },
            axisLabels: { x: "v (m/s)", y: "K (J)" },
            functions: [{ expr: "m*x^2/2", domain: [0, 6.4] }],
            points: [{ at: [3, "4.5*m"] }, { at: [6, "18*m"] }],
            sliders: [
              { name: "m", min: 1, max: 4, step: 1, value: 2, label: "Mass (kg)" },
            ],
          },
        ),
        "The two dots are at 3 m/s and 6 m/s. For every mass, the second one is four times as high as the first.",
      ],
      "Twice the speed, four times the energy.",
    ),
    section(
      "scalar",
      "A scalar, and never negative",
      [
        "Kinetic energy has no direction. Two equal carts that move toward each other at the same speed have a total kinetic energy of 2K, not zero. A cart at −3 m/s has the same kinetic energy as a cart at +3 m/s, because the square removes the sign.",
        "It does depend on who measures. A bag on your lap in a train has no kinetic energy in the frame of the train, and a lot of it in the frame of the ground.",
        sort(
          "How does the kinetic energy change?",
          "Compare the new kinetic energy with the old one, K.",
          ["2K", "4K", "K"],
          [
            [
              "The mass doubles, and the speed stays the same.",
              0,
              "K is proportional to the mass.",
            ],
            ["The speed doubles, and the mass stays the same.", 1, "2² = 4."],
            [
              "The object turns around at the same speed.",
              2,
              "The direction does not matter.",
            ],
            ["The mass falls to half, and the speed doubles.", 0, "½ × 4 = 2."],
            [
              "The mass becomes four times as large, and the speed falls to half.",
              2,
              "4 × ¼ = 1.",
            ],
          ],
        ),
      ],
      "Add kinetic energies like plain numbers.",
    ),
  ],
  terms: {
    "Kinetic energy":
      "The energy that an object has because it moves: K = ½mv² for motion from place to place.",
    Joule: "The unit of energy and work, equal to 1 newton times 1 meter.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "Braking distance",
      body: "The brakes of a car remove kinetic energy at a steady rate for each meter.",
      transferQuestion:
        "A car goes 1.5 times as fast. How much longer is its braking distance?",
      feedback:
        "1.5² = 2.25 times as long. The kinetic energy grows with the square of the speed, and so does the distance.",
    },
  ],
  sourceIds: ["ced", "albert3", "princeton"],
});
