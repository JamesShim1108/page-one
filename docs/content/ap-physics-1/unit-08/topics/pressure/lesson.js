import { graph, lesson as build, section, sort } from "../../../kit.js";

export const lesson = build("8.2", {
  summary:
    "Dive one meter down, and the water pushes harder. How much water is in the pool does not matter.",
  minutes: 9,
  learningGoals: [
    "8.2.A Describe the pressure that a force exerts on a surface.",
    "8.2.B Describe the pressure that a fluid exerts.",
  ],
  bigIdea:
    "In a fluid at rest, pressure depends on depth and density, not on the shape of the container.",
  context: "A fluid has no edges to push on, so it is easier to speak of force per area.",
  sections: [
    section(
      "define",
      "Force spread over an area",
      [
        "Pressure is the force at a right angle to a surface, divided by the area: P = F/A. The unit is the pascal (Pa), and 1 Pa = 1 N/m². Pressure is a scalar. It has no direction.",
        "A 600 N person on two shoes with a total area of 0.03 m² gives a pressure of 20,000 Pa. On snowshoes with an area of 0.3 m², it is 2,000 Pa. The force is the same, and the snow holds.",
        "The pressure of a fluid comes from its particles. They hit every surface they touch, billions of times each second, and the pushes add up to a steady force.",
      ],
      "P = F/A.",
    ),
    section(
      "depth",
      "Deeper means more",
      [
        "A fluid at rest has to hold up the fluid above it. A column with the height h and the area A has the weight ρ(Ah)g. Divide by A, and you get the pressure that the column adds: ρgh. This is the gauge pressure.",
        "On top of the water there is air, which pushes as well. The absolute pressure is the sum: P = P₀ + ρgh. At sea level, P₀ is about 100,000 Pa (1.0 × 10⁵ Pa).",
        graph(
          "Pressure under water",
          "A straight line of absolute pressure against depth in water. It starts at 100 kilopascals at the surface and rises by 100 for every 10 m. A slider changes the density of the liquid from 800 to 1,600 kg/m³.",
          [0, 32],
          [0, 640],
          {
            height: 300,
            ticks: { x: 5, y: 100 },
            axisLabels: { x: "depth (m)", y: "P (kPa)" },
            functions: [{ expr: "100 + d*x/100", domain: [0, 32] }],
            points: [{ at: [0, 100] }, { at: [20, "100 + d/5"] }],
            sliders: [
              {
                name: "d",
                min: 800,
                max: 1600,
                step: 100,
                value: 1000,
                label: "Density (kg/m³)",
              },
            ],
          },
        ),
        "In water, every 10 m adds about one more atmosphere. The slope of the line is ρg.",
        [
          "Measure from the top",
          "The depth h goes down from the surface of the fluid. It is not the height above the bottom.",
        ],
      ],
      "P = P₀ + ρgh.",
    ),
    section(
      "shape",
      "The shape does not matter",
      [
        "A thin tube and a wide lake have the same pressure at the same depth. A dam has to be just as strong for a narrow, deep lake as for a wide one.",
        sort(
          "Compare the pressures",
          "Each container holds water that is open to the air. Compare the pressure at the first point with that at the second.",
          ["Greater", "Equal", "Smaller"],
          [
            [
              "2 m deep in a bathtub-sized tank, or 2 m deep in a lake",
              1,
              "The depth and the density are the same.",
            ],
            [
              "At the bottom of a 3 m pool, or 1 m below its surface",
              0,
              "The bottom is deeper.",
            ],
            [
              "1 m deep in fresh water, or 1 m deep in sea water",
              2,
              "Sea water is denser.",
            ],
            [
              "Two points at the same depth in one glass",
              1,
              "In a fluid at rest, the same depth means the same pressure.",
            ],
          ],
        ),
        "The volume of an ideal fluid does not change under pressure. At the bottom of the sea, water has almost the same density as at the top.",
      ],
      "Same fluid, same depth, same pressure.",
    ),
  ],
  terms: {
    Pressure:
      "Force at a right angle to a surface, divided by the area. It is a scalar, measured in pascals.",
    "Gauge pressure":
      "The pressure above a reference pressure, such as that of the air. For a column of fluid it is ρgh.",
    "Absolute pressure": "The reference pressure plus the gauge pressure.",
  },
  connections: [
    {
      type: "Everyday physics",
      title: "How a straw works",
      body: "You suck on a straw, and the drink rises.",
      transferQuestion: "What pushes the drink up?",
      feedback:
        "The air outside. You lower the pressure in the straw, and the greater pressure of the air on the drink pushes it up. Even with a perfect vacuum, water would rise only about 10 m.",
    },
  ],
  sourceIds: ["ced", "albert8", "fiveable", "princeton"],
});
