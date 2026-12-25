import { image, lesson as build, section, sort, table } from "../../../kit.js";

export const lesson = build("3.3", {
  summary: "How particles are spaced and how they move in solids, liquids, and gases.",
  minutes: 7,
  learningGoals: [
    "3.3.A Represent the differences between solid, liquid, and gas phases using a particulate-level model.",
  ],
  bigIdea:
    "In a solid or a liquid, the particles touch. In a gas, they are far apart. Most differences between the phases follow from this.",
  context:
    "Topics 3.1 and 3.2 were about attractions. This topic adds motion, which works against them.",
  sections: [
    section(
      "three-phases",
      "Spacing, order, and motion.",
      [
        image(
          "phases",
          "Three boxes with the same kind of particle. A: particles touch in neat rows. B: particles touch but are in no order and fill the bottom of the box. C: five particles are far apart and fill the whole box.",
          "Three phases of the same substance, drawn by Page One.",
          [
            "Which box shows a gas, and what is between its particles?",
            "Box C. There is nothing between the particles, only empty space. Box A is a crystalline solid, and box B is a liquid.",
          ],
        ),
        table(
          "Compare the phases",
          ["Phase", "Spacing", "Motion", "Shape and volume"],
          [
            ["Solid", "Touching", "Vibrate in place", "Fixed shape, fixed volume"],
            [
              "Liquid",
              "Touching",
              "Slide past each other",
              "Shape of the container, fixed volume",
            ],
            ["Gas", "Far apart", "Move freely and collide", "Fills the container"],
          ],
        ),
        "In a crystalline solid, such as salt, the particles repeat in a regular pattern. In an amorphous solid, such as glass, they do not. In both kinds they only vibrate.",
        sort(
          "Which phase?",
          "Match each description with a phase.",
          ["Solid", "Liquid", "Gas"],
          [
            [
              "Particles touch, and they slide past each other.",
              1,
              "It keeps its volume but not its shape.",
            ],
            [
              "It fills any container, whatever its size.",
              2,
              "Its particles move freely in every direction.",
            ],
            [
              "The volume falls by half when the pressure doubles.",
              2,
              "There is empty space to squeeze out.",
            ],
            ["Particles vibrate around fixed places.", 0, "It keeps its shape."],
          ],
        ),
      ],
      "Solids and liquids: touching. Gases: far apart.",
    ),
    section(
      "molar-volume",
      "Melting changes volume very little.",
      [
        table(
          "Volume of one mole of water",
          ["Phase", "Volume"],
          [
            ["Ice at 0°C", "20 mL"],
            ["Liquid at 25°C", "18 mL"],
            ["Gas at 100°C and 1 atm", "About 30,600 mL"],
          ],
        ),
        "The solid and the liquid have almost the same volume, because the particles touch in both. When water boils, its volume grows about 1,700 times. The molecules do not get bigger. The space between them does.",
        "Water is unusual, because ice takes up more space than the liquid. Hydrogen bonds hold the molecules of ice in an open pattern. For most substances, the solid takes up slightly less space.",
        [
          "Do not draw larger particles for a gas",
          "When a substance melts or boils, the particles stay the same size and the bonds inside them stay whole. Only the spacing and the motion change.",
        ],
      ],
      "The big jump in volume comes with boiling and not with melting.",
    ),
  ],
  terms: {
    "Crystalline solid": "A solid whose particles are in a regular, repeating pattern.",
    "Amorphous solid": "A solid whose particles have no regular pattern, such as glass.",
    "Molar volume": "The volume of one mole of a substance.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Draw what is asked, and keep the count",
      body: "When a question asks you to draw a sample after a change of phase, draw the same number of particles, the same size as before. Change only their spacing and order.",
      transferQuestion:
        "A box holds six molecules of liquid water. What should a drawing of the sample look like after it boils in a closed container?",
      feedback:
        "Six whole H₂O molecules, the same size as before, spread out through the whole container.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
