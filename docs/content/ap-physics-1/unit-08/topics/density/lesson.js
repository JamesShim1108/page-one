import { lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("8.1", {
  summary:
    "Water, honey, and air have something in common: they flow, and they take the shape of whatever holds them.",
  minutes: 5,
  learningGoals: ["8.1.A Describe the properties of a fluid."],
  bigIdea: "For a fluid, density does the job that mass does for a block.",
  context:
    "You have used forces and energy on blocks and wheels. The same laws hold for water and air.",
  sections: [
    section(
      "fluids",
      "What makes a fluid?",
      [
        "In a solid, the atoms are held in place by their neighbors. In a liquid, they stay close together but can slide past each other. In a gas, they are far apart and hardly touch. These different interactions explain why solids keep their shape and why liquids and gases do not.",
        "A fluid is a substance with no fixed shape. Liquids and gases are both fluids.",
        sort(
          "Solid, liquid, or gas?",
          "Match the description of the particles.",
          ["Solid", "Liquid", "Gas"],
          [
            [
              "Close together and held in fixed places",
              0,
              "The material keeps its shape.",
            ],
            [
              "Close together, but free to slide past each other",
              1,
              "The volume stays the same, and the shape does not.",
            ],
            [
              "Far apart, with almost no pull on each other",
              2,
              "The material fills any container.",
            ],
            [
              "Hard to squeeze, and takes the shape of its glass",
              1,
              "It is a fluid with a nearly fixed volume.",
            ],
            [
              "Easy to squeeze into a smaller space",
              2,
              "There is a lot of empty space between the particles.",
            ],
          ],
        ),
      ],
      "Fluids flow. Liquids and gases are fluids.",
    ),
    section(
      "density",
      "Density",
      [
        "Density is mass divided by volume: ρ = m/V, in kg/m³. The symbol is the Greek letter rho. Water has a density of 1,000 kg/m³, so one cubic meter of water has a mass of a metric ton.",
        table(
          "Some densities (rounded)",
          ["Substance", "Density (kg/m³)"],
          [
            ["Air", "1.2"],
            ["Ice", "920"],
            ["Water", "1,000"],
            ["Sea water", "1,025"],
            ["Aluminum", "2,700"],
            ["Iron", "7,900"],
          ],
        ),
        "Cut a block of iron in half. Each half has half the mass and half the volume, so its density is the same. Density belongs to the material, not to the piece.",
        ["Watch the units", "1 g/cm³ = 1,000 kg/m³. One liter is 0.001 m³."],
      ],
      "ρ = m/V.",
    ),
    section(
      "ideal",
      "The ideal fluid",
      [
        "Real fluids are complicated, so this course uses a model. An ideal fluid cannot be compressed, so its density is the same everywhere. It also has no viscosity, which means no internal friction as it flows. Water comes close to this. Honey does not.",
        "Unless a question says otherwise, treat every fluid as ideal, and think of every pipe as completely full.",
      ],
      "Ideal: same density everywhere, no friction.",
    ),
  ],
  terms: {
    Fluid: "A substance with no fixed shape: a liquid or a gas.",
    Density: "Mass divided by volume, in kg/m³.",
    "Ideal fluid": "A model of a fluid that cannot be compressed and has no viscosity.",
    Viscosity: "The internal friction of a fluid as it flows.",
  },
  connections: [
    {
      type: "Try it",
      title: "How heavy is the air in a room?",
      body: "A classroom is 10 m long, 8 m wide, and 3 m high.",
      transferQuestion: "What is the mass of the air in it?",
      feedback:
        "V = 240 m³, and m = 1.2(240) = 290 kg. That is more than most motorcycles.",
    },
  ],
  sourceIds: ["ced", "albert8", "fiveable", "princeton"],
});
