import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("3.3", {
  summary:
    "Lift a book, and the energy does not vanish. It is stored in the arrangement of the book and Earth.",
  minutes: 8,
  learningGoals: ["3.3.A Describe the potential energy of a system."],
  bigIdea:
    "Potential energy belongs to a system of objects that pull or push on each other, and it depends on where they are.",
  context:
    "Gravity and springs give back all the work that is done against them. That makes it possible to store energy.",
  sections: [
    section(
      "store",
      "Energy in an arrangement",
      [
        "When you lift a book, you do work, and the book ends at rest. The energy is now stored in the system of the book and Earth. It is called potential energy, U. One object alone has none, because there is nothing for it to interact with.",
        "Only conservative forces, such as gravity and spring forces, have a potential energy. There is no potential energy of friction. You cannot get that energy back by letting go.",
        "You choose where U is zero. Only changes in U matter, so put the zero where it makes the numbers easy, such as the lowest point.",
      ],
      "Potential energy belongs to a system.",
    ),
    section(
      "height",
      "Near Earth’s surface",
      [
        "Close to the ground, gravity is constant, and ΔU_g = mgΔh. Lift a 3 kg book by 2 m, and the system gains 3(10)(2) = 60 J.",
        "The path does not matter, and neither does the sideways distance. Only the change in height counts.",
      ],
      "ΔU_g = mgΔh.",
    ),
    section(
      "spring",
      "In a spring",
      [
        "A spring that is stretched or squeezed by x stores U_s = ½kx². Stretch it twice as far, and it stores four times the energy.",
        graph(
          "Energy in a spring",
          "A parabola of potential energy against x, the change in length, with its lowest point at zero. A slider sets the spring constant from 100 to 400 newtons per meter.",
          [-0.42, 0.42],
          [0, 22],
          {
            height: 290,
            ticks: { x: 0.1, y: 5 },
            axisLabels: { x: "x (m)", y: "U_s (J)" },
            functions: [{ expr: "k*x^2/2", domain: [-0.42, 0.42] }],
            points: [{ at: [0.1, "k*0.005"] }, { at: [0.2, "k*0.02"] }],
            sliders: [
              {
                name: "k",
                min: 100,
                max: 400,
                step: 50,
                value: 200,
                label: "Spring constant k (N/m)",
              },
            ],
          },
        ),
        "The curve is the same on both sides. Stretching and squeezing by the same amount store the same energy.",
        sort(
          "Which energy grows?",
          "Look at the system in each case.",
          ["Gravitational potential energy", "Spring potential energy", "Neither"],
          [
            [
              "A chairlift carries a skier up a mountain.",
              0,
              "The skier and Earth move apart.",
            ],
            ["You press down the spring in a toy.", 1, "The spring is squeezed."],
            [
              "A puck slides at a steady speed across level ice.",
              2,
              "Its height does not change, and there is no spring.",
            ],
            [
              "An archer’s bow bends as the string is pulled back.",
              1,
              "The bow acts like a spring.",
            ],
            [
              "A box slides across a level, rough floor to a stop.",
              2,
              "Friction turns its kinetic energy into thermal energy. Nothing is stored.",
            ],
          ],
        ),
      ],
      "U_s = ½kx².",
    ),
    section(
      "far",
      "Far from the surface",
      [
        "Over large distances gravity gets weaker, so mgh no longer works. For two round masses whose centers are r apart, U_g = −Gm₁m₂/r. The zero is at an infinite distance.",
        "The minus sign says that you would have to add energy to pull the masses apart. As they move apart, U_g rises toward zero.",
        "For three masses, add the energy of every pair: 1 and 2, 1 and 3, 2 and 3.",
      ],
      "Far apart is zero. Closer is negative.",
    ),
  ],
  terms: {
    "Potential energy":
      "Energy that is stored in the positions of objects that exert conservative forces on each other.",
    "Elastic potential energy":
      "The energy stored in a stretched or squeezed spring: ½kx².",
  },
  connections: [
    {
      type: "Real use",
      title: "A battery made of water",
      body: "Some power plants pump water up to a lake at night and let it run down through turbines in the day.",
      transferQuestion:
        "About how much energy is stored when 1,000 kg of water is lifted 300 m?",
      feedback:
        "mgh = 1,000 × 10 × 300 = 3,000,000 J, or about 0.8 kilowatt-hours. A useful plant needs a very large lake.",
    },
  ],
  sourceIds: ["ced", "albert3", "princeton"],
});
