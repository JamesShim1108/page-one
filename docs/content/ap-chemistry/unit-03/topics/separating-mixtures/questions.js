import { bank as build, question, stimulus, table } from "../../../kit.js";

const dyes = stimulus(
  table(
    "Paper chromatography with a solvent that is less polar than the paper; the solvent moved 10.0 cm",
    ["Dye", "Red", "Yellow", "Blue"],
    [["Distance moved (cm)", "2.5", "8.0", "5.5"]],
  ),
);

export const bank = build("3.9", [
  question(
    "chromatography",
    5,
    "easy",
    "In a paper chromatogram, a spot moves 3.0 cm, and the solvent moves 7.5 cm. What is the Rf value of the spot?",
    [
      ["0.40", null],
      ["2.5", "This divides the wrong way. Rf is never greater than 1."],
      ["4.5", "This subtracts the distances."],
      ["0.29", "This divides by the sum of the distances."],
    ],
    "B",
    "Rf = distance moved by the spot ÷ distance moved by the solvent = 3.0/7.5 = 0.40.",
    "The solvent always goes at least as far as the spot, so Rf is between 0 and 1.",
  ),
  question(
    "distillation",
    4,
    "easy",
    "A mixture of two liquids is distilled. Which liquid is collected first?",
    [
      [
        "The one with the greater density",
        "Density does not decide the order of boiling.",
      ],
      [
        "The one with the stronger intermolecular forces",
        "Stronger forces mean a higher boiling point.",
      ],
      ["The one with the lower boiling point", null],
      ["The one with the larger volume", "The amounts do not decide the order."],
    ],
    "B",
    "The liquid with the lower boiling point turns to vapor first and is cooled and collected.",
    "Weaker forces, not stronger ones, let a substance boil off first.",
  ),
  question(
    "distillation",
    2,
    "easy",
    "Why can filtration not separate the salt from salt water?",
    [
      ["Salt reacts with the filter paper.", "Salt does not react with paper."],
      ["The dissolved ions pass through the filter with the water.", null],
      [
        "Salt water is a heterogeneous mixture.",
        "Salt water is homogeneous. A filter works on heterogeneous mixtures.",
      ],
      [
        "The ions have a lower boiling point than water.",
        "Ionic compounds have very high boiling points, and filtration does not depend on them.",
      ],
    ],
    "C",
    "In a solution, the particles are far too small to be caught by a filter.",
    "A filter catches pieces of solid. Dissolved ions are not pieces of solid.",
  ),
  question(
    "chromatography",
    3,
    "medium",
    "Based on the table, which dye is the most polar?",
    [
      [
        "Yellow, because it moved the farthest",
        "It was attracted most to the less polar solvent, so it is the least polar.",
      ],
      [
        "Blue, because it is in the middle",
        "The most polar dye is held back the most by the polar paper.",
      ],
      [
        "It is impossible to tell from distances",
        "The distances show which phase each dye prefers.",
      ],
      ["Red, because it moved the least", null],
    ],
    "A",
    "The paper is the more polar phase. The dye that is held back most is attracted to it most strongly.",
    "Decide first which phase is polar. Here it is the paper, which does not move.",
    dyes,
  ),
  question(
    "chromatography",
    3,
    "medium",
    "Based on the table, what would happen to the red dye if the solvent were changed to one that is much more polar?",
    [
      ["It would travel farther.", null],
      [
        "It would travel less far.",
        "A more polar solvent attracts the red dye more strongly than before.",
      ],
      [
        "It would react with the paper.",
        "Chromatography does not depend on a chemical reaction.",
      ],
      [
        "It would travel the same distance.",
        "The distance depends on the attraction to the solvent as well as to the paper.",
      ],
    ],
    "B",
    "Red is the most polar of the dyes. A more polar solvent attracts it more, so it carries the dye farther.",
    "Like attracts like, and now the moving phase is polar as well.",
    dyes,
  ),
  question(
    "distillation",
    6,
    "medium",
    "Hexane (C₆H₁₄, boiling point 69°C) and octane (C₈H₁₈, boiling point 126°C) are separated by distillation. Why does hexane boil at a lower temperature?",
    [
      ["Its covalent bonds are weaker.", "Covalent bonds are not broken in boiling."],
      ["It is polar, and octane is not.", "Both are nonpolar."],
      ["It has fewer electrons, so its dispersion forces are weaker.", null],
      [
        "It can form hydrogen bonds, and octane cannot.",
        "Neither one has H bonded to N, O, or F.",
      ],
    ],
    "B",
    "Both have only dispersion forces. The smaller molecule is less polarizable and has less surface in contact.",
    "For two nonpolar molecules, compare size.",
  ),
  question(
    "chromatography",
    2,
    "hard",
    "A student sets up a paper chromatogram, but the starting spot is below the surface of the solvent. What is the most likely result?",
    [
      [
        "The spot moves exactly as far as the solvent does.",
        "The dye leaves the paper before the solvent can carry it up.",
      ],
      ["The dye dissolves into the solvent in the container.", null],
      [
        "The dye becomes less polar and moves faster.",
        "The setup does not change the polarity of the dye.",
      ],
      ["The solvent cannot move up the paper.", "The solvent still climbs the paper."],
    ],
    "A",
    "The spot is washed off into the liquid, so little or none of it is left to climb.",
    "Picture where the dye is when the paper first touches the solvent.",
  ),
  question(
    "chromatography",
    6,
    "hard",
    "A chemist separates a mixture on a column that is packed with a nonpolar solid, using water as the mobile phase. Which substance leaves the column first?",
    [
      [
        "The least polar one, because it is attracted to the solid",
        "This attraction holds it back, so it leaves last.",
      ],
      [
        "The one with the largest molecules, because it is heaviest",
        "The order depends on attractions rather than on weight.",
      ],
      [
        "All of them together, because water carries everything",
        "The substances are attracted to the solid by different amounts.",
      ],
      ["The most polar one, because it is attracted to the water", null],
    ],
    "A",
    "Water is polar and moves. A polar substance prefers the water and is carried along quickly.",
    "The phases are the reverse of polar paper. Now the moving phase is the polar one.",
  ),
]);
