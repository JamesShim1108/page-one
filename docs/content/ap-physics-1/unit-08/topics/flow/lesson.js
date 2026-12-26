import { graph, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("8.4", {
  summary:
    "Put your thumb over the end of a hose, and the water shoots out. Two conservation laws explain it.",
  minutes: 12,
  learningGoals: [
    "8.4.A Describe the flow of a fluid with the conservation of mass.",
    "8.4.B Describe the flow of a fluid with energy differences between two places.",
  ],
  bigIdea:
    "Mass is conserved, so narrow means fast. Energy is conserved, so fast means low pressure, at the same height.",
  context:
    "This is the last topic of the course, and it brings back the energy of Unit 3 for something that flows.",
  sections: [
    section(
      "continuity",
      "What goes in comes out",
      [
        "Fluid flows because the pressure is different at two places. In a full pipe, the fluid cannot pile up. So the volume that enters each second equals the volume that leaves each second.",
        "The volume that passes a point each second is Av, the area times the speed. So A₁v₁ = A₂v₂. This is the continuity equation.",
        "A hose with an area of 4 cm² carries water at 2 m/s. Its nozzle has an area of 1 cm². The water leaves at 8 m/s.",
        graph(
          "Narrower means faster",
          "A curve of speed against the radius of a pipe that carries the same flow everywhere. At a radius of 2 cm the speed is 1 m/s, and at 1 cm it is 4 m/s.",
          [0, 3.2],
          [0, 9],
          {
            height: 280,
            ticks: { x: 0.5, y: 1 },
            axisLabels: { x: "radius (cm)", y: "v (m/s)" },
            functions: [{ expr: "4/x^2", domain: [0.68, 2.55] }],
            points: [
              { at: [1, 4], label: "1 cm: 4 m/s", position: "ne" },
              { at: [2, 1], label: "2 cm: 1 m/s", position: "ne" },
            ],
            interactive: false,
          },
        ),
        [
          "Radius or area?",
          "The area of a round pipe is πr². Half the radius means one fourth of the area, so the fluid moves 4 times as fast, not 2 times.",
        ],
      ],
      "A₁v₁ = A₂v₂.",
    ),
    section(
      "bernoulli",
      "Energy in a flow",
      [
        "Follow a bit of fluid along a pipe. It gains or loses speed and height, and the pressure of its neighbors does work on it. Conservation of energy for each cubic meter gives Bernoulli’s equation:",
        "P₁ + ρgy₁ + ½ρv₁² = P₂ + ρgy₂ + ½ρv₂².",
        "Look at the last two terms. They are mgy and ½mv² with ρ in place of m. The pressure plays the part of the work.",
        "In a level pipe, the heights cancel. Where the pipe is narrow, the fluid is faster, so its pressure is lower. That surprises many people. But think of a bit of fluid that enters the narrow part: it speeds up, so there must be a greater pressure behind it than in front of it.",
        table(
          "Two special cases",
          ["Case", "What drops out", "What is left"],
          [
            ["Fluid at rest", "½ρv²", "P₁ + ρgy₁ = P₂ + ρgy₂, the pressure with depth"],
            ["Level pipe", "ρgy", "P₁ + ½ρv₁² = P₂ + ½ρv₂²"],
          ],
        ),
        sort(
          "What happens to the pressure?",
          "Water flows through a full pipe. Compare the second place with the first.",
          ["Higher pressure", "Lower pressure", "Same pressure"],
          [
            ["The pipe stays level and gets narrower.", 1, "The water is faster there."],
            ["The pipe stays level and gets wider.", 0, "The water is slower there."],
            [
              "The pipe goes uphill with the same width.",
              1,
              "The speed is the same, and the height is greater.",
            ],
            [
              "The pipe goes downhill with the same width.",
              0,
              "The speed is the same, and the height is smaller.",
            ],
            [
              "The pipe stays level with the same width.",
              2,
              "In an ideal fluid nothing changes.",
            ],
          ],
        ),
      ],
      "Same height: faster means lower pressure.",
    ),
    section(
      "torricelli",
      "Water from a hole",
      [
        "A large open tank has a small hole at a depth h below the surface. At the surface and at the hole, the pressure is that of the air. The water at the surface hardly moves. Bernoulli’s equation leaves ρgh = ½ρv², so v = √(2gh).",
        "This is Torricelli’s theorem. It is the same speed that a stone has after it falls by h. A hole 0.80 m below the surface gives v = √16 = 4.0 m/s.",
        order(
          "Solve a flow problem",
          "Put the steps in order.",
          [
            "Choose two points along the flow",
            "Write down what you know about P, v, and y at each point",
            "Use continuity to link the two speeds",
            "Use Bernoulli’s equation, and cross out terms that are equal or zero",
            "Solve for the unknown",
          ],
          "Continuity comes first, because Bernoulli’s equation needs both speeds.",
        ),
        [
          "What counts as h?",
          "h is the depth of the hole below the surface of the water. The height of the hole above the ground decides only how far the water flies.",
        ],
      ],
      "v = √(2gh).",
    ),
  ],
  terms: {
    "Continuity equation":
      "For an incompressible fluid in a full pipe, the area times the speed is the same everywhere.",
    "Bernoulli’s equation":
      "The conservation of energy for an ideal fluid: P + ρgy + ½ρv² is the same along the flow.",
    "Torricelli’s theorem":
      "The speed of a fluid that leaves an opening at a depth h is √(2gh).",
  },
  connections: [
    {
      type: "Combine two topics",
      title: "How far does the jet go?",
      body: "A tank stands on the ground and is filled to a height of 1.0 m. A small hole is halfway up. The water leaves horizontally.",
      transferQuestion: "How far from the tank does the water land?",
      feedback:
        "v = √(2 · 10 · 0.5) = 3.2 m/s. It falls 0.5 m, which takes √(0.1) = 0.32 s. So it lands 1.0 m away. Unit 1 and Unit 8 in one problem.",
    },
  ],
  sourceIds: ["ced", "albert8", "fiveable", "princeton"],
});
