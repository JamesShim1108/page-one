import { image, lesson as build, order, section, sort, table } from "../../../kit.js";

export const lesson = build("3.9", {
  summary:
    "How chromatography and distillation separate mixtures through differences in intermolecular forces.",
  minutes: 9,
  learningGoals: [
    "3.9.A Explain the results of a separation experiment based on intermolecular interactions.",
  ],
  bigIdea:
    "You can separate a mixture if its parts attract something by different amounts.",
  context:
    "A filter stops solid pieces. It cannot separate a solution, because the dissolved particles pass through it. You need a method that depends on intermolecular forces.",
  sections: [
    section(
      "chromatography",
      "Chromatography: a race between two attractions.",
      [
        "In chromatography, a mobile phase moves past a stationary phase and carries the mixture with it. In paper chromatography, the paper is the stationary phase, and the liquid that climbs it is the mobile phase.",
        "Each part of the mixture is attracted to both. A substance that prefers the mobile phase travels far. A substance that prefers the stationary phase lags behind.",
        image(
          "chromatogram",
          "A strip of paper. A pencil line near the bottom marks the start. A line near the top, 8.0 centimeters higher, marks how far the solvent moved. Spot P is 6.0 centimeters above the start, and spot Q is 2.0 centimeters above it.",
          "A paper chromatogram, drawn by Page One.",
          [
            "The paper is polar, and the solvent is less polar. Which spot is more polar?",
            "Spot Q. It was attracted more strongly to the polar paper, so it did not travel as far.",
          ],
        ),
        "Rf is the distance that the spot moved, divided by the distance that the solvent moved. For spot P, Rf = 6.0/8.0 = 0.75. For spot Q, Rf = 2.0/8.0 = 0.25. Rf is always between 0 and 1.",
        order(
          "Run a paper chromatogram",
          "Put the steps in order.",
          [
            "Draw a pencil line near the bottom of the paper",
            "Put a small spot of the mixture on the line",
            "Stand the paper in the solvent, with the spot above the surface",
            "Take the paper out before the solvent reaches the top, and mark how far it went",
            "Measure the distances and calculate Rf",
          ],
          "If the spot starts below the surface of the liquid, it dissolves into the container and does not climb the paper.",
        ),
        [
          "Read the setup before you answer",
          "The more polar substance does not always travel less. It depends on which phase is polar. If the solvent is polar and the stationary phase is not, polar substances travel farther.",
        ],
      ],
      "Like attracts like. Prefers the mobile phase: travels far, high Rf.",
    ),
    section(
      "distillation",
      "Distillation: boil the weaker one off first.",
      [
        "Distillation separates liquids by boiling point. When the mixture is heated, the substance with weaker intermolecular forces has a higher vapor pressure and boils off first. Its vapor is cooled in a condenser and collected as a liquid.",
        "A mixture of acetone (56°C) and water (100°C) is easy to separate in this way. Acetone cannot form hydrogen bonds with itself, so it boils at a lower temperature.",
        table(
          "Choose a method",
          ["Method", "Separates by", "Example"],
          [
            ["Filtration", "Size of solid pieces", "Sand from water"],
            ["Distillation", "Boiling point", "Acetone from water"],
            ["Chromatography", "Attraction to two phases", "The dyes in black ink"],
          ],
        ),
        sort(
          "Which method?",
          "Choose the best method for each mixture.",
          ["Filtration", "Distillation", "Chromatography"],
          [
            ["Chalk dust in water", 0, "The solid pieces are caught by the filter."],
            [
              "Two liquids that boil at 40°C and 110°C",
              1,
              "The boiling points are far apart.",
            ],
            [
              "Tea leaves in hot tea",
              0,
              "The leaves are solid pieces, and the tea passes through.",
            ],
            [
              "Three food dyes in one drop of solution",
              2,
              "The sample is tiny, and the dyes are attracted to the paper by different amounts.",
            ],
          ],
        ),
      ],
      "Weaker forces, higher vapor pressure, boils off first.",
    ),
  ],
  terms: {
    Chromatography:
      "Separating a mixture by how strongly its parts are attracted to a mobile and a stationary phase.",
    "Mobile phase": "The liquid or gas that carries a mixture along in chromatography.",
    "Stationary phase": "The material that stays in place in chromatography.",
    "Rf value":
      "The distance that a spot moved divided by the distance that the solvent moved.",
    Distillation: "Separating liquids by their different boiling points.",
  },
  connections: [
    {
      type: "Exam skill",
      title: "Explain a spot in terms of forces",
      body: "“It is lighter, so it went higher” does not earn a point. Name the phases, say which one the substance attracts more, and name the force.",
      transferQuestion:
        "On polar paper with a nonpolar solvent, dye 1 has Rf 0.80 and dye 2 has Rf 0.15. What do you know about the dyes?",
      feedback:
        "Dye 1 is less polar. It is attracted more to the nonpolar solvent, so it travels farther. Dye 2 is more polar and is held back by the paper.",
    },
  ],
  sourceIds: ["fiveable-3", "albert-3"],
});
